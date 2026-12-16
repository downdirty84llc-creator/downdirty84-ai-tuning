// Real renderer handlers, native IPC and verified disk writes, with synthetic
// inputs and controlled destination dialogs. This is not clean-VM acceptance.
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {_electron} from 'playwright';
import {makeCase} from '../products/dd84-desktop/filePair.mjs';
import {differenceReport} from '../products/dd84-desktop/differences.mjs';
import {logReport} from '../products/dd84-desktop/logs.mjs';
import {segmentReport} from '../products/dd84-desktop/segment.mjs';

assert.equal(process.platform,'win32');
assert(process.argv[2],'Supply the Studio executable; optionally the source app directory');
const exe=path.resolve(process.argv[2]);
const output=await fs.mkdtemp(path.join(process.env.DD84_NATIVE_OUTPUT||os.tmpdir(),'dd84-save-state-'));
const hash=b=>createHash('sha256').update(b).digest('hex');
const asar=path.join(path.dirname(exe),'resources/app.asar');
const asarSha256=process.argv[3]?null:hash(await fs.readFile(asar));
const profile=path.join(output,'profile');
const env={...process.env,PATH:path.join(process.env.SystemRoot,'System32')};
delete env.ELECTRON_RUN_AS_NODE;delete env.NODE_OPTIONS;delete env.NODE_PATH;
const files=[],checks=[],errors=[];let app;
try{
  app=await _electron.launch({executablePath:exe,args:[...(process.argv[3]?[path.resolve(process.argv[3])]:[]),'--user-data-dir='+profile],env});
  const page=await app.firstWindow();page.on('pageerror',e=>errors.push(e.message));
  await page.locator('#project-recovery').waitFor();
  const goto=async name=>page.locator(`#workspace-navigation [data-page=${name}]`).click();
  const fixture=async(name,text)=>{const p=path.join(output,name);await fs.writeFile(p,text,{flag:'wx'});return p;};
  const dirty=()=>page.evaluate(()=>!window.dispatchEvent(new Event('beforeunload',{cancelable:true})));
  const expectDirty=async(expected,label)=>{assert.equal(await dirty(),expected,label);checks.push(label);};
  async function save(name,button,expected){
    const file=path.join(output,name);
    await app.evaluate(({dialog},filePath)=>{dialog.showSaveDialog=async()=>({canceled:false,filePath});},file);
    await page.locator(button).click();await page.locator('#message').filter({hasText:`Saved ${name}.`}).waitFor();
    const bytes=await fs.readFile(file);assert.deepEqual(JSON.parse(bytes),expected,name);
    files.push({name,bytes:bytes.length,sha256:hash(bytes)});return file;
  }
  async function failureAndRace({name,button,status,edit,expected}){
    await edit('unsaved');await expectDirty(true,name+': edits require saving');
    await app.evaluate(({dialog})=>{dialog.showSaveDialog=async()=>({canceled:true});});
    await page.locator(button).click();await page.locator(status).filter({hasText:'Save canceled'}).waitFor();
    await expectDirty(true,name+': cancellation retains unsaved work');
    const missing=path.join(output,'absent-'+name,'failed.json');
    await app.evaluate(({dialog},filePath)=>{dialog.showSaveDialog=async()=>({canceled:false,filePath});},missing);
    await page.locator(button).click();await page.locator(status).filter({hasText:'Save failed'}).waitFor();
    assert.equal(await fs.stat(missing).catch(()=>null),null);
    await expectDirty(true,name+': failed write retains unsaved work');
    const captured=await expected();
    await app.evaluate(({dialog})=>{dialog.showSaveDialog=()=>new Promise(resolve=>{globalThis.finishSaveStateTest=resolve;});});
    await page.locator(button).click();await page.locator(status).filter({hasText:'Saving…'}).waitFor();
    await page.locator(button).click();await page.locator(status).filter({hasText:'already in progress'}).waitFor();
    await expectDirty(true,name+': busy save cannot clear changes');
    await edit('newer');
    const delayed=path.join(output,name+'-delayed.json');
    await app.evaluate((_,filePath)=>globalThis.finishSaveStateTest({canceled:false,filePath}),delayed);
    await page.locator(status).filter({hasText:`Saved ${path.basename(delayed)}.`}).waitFor();
    assert.deepEqual(JSON.parse(await fs.readFile(delayed)),captured);
    await expectDirty(true,name+': edits during save remain unsaved');
    const saved=await save(name+'-current.json',button,await expected());
    await expectDirty(false,name+': confirmed current save clears the warning');
    return saved;
  }
  await expectDirty(false,'fresh session has no unsaved work');
  const identity=(name,text)=>({name,bytes:Buffer.byteLength(text),sha256:hash(text)});
  const a='HPT SYNTHETIC ORIGINAL',b='HPT SYNTHETIC FINAL';
  const af=await fixture('original.hpt',a),bf=await fixture('final.hpt',b);
  const pair=()=>makeCase('Synthetic save-state test',pairNote,identity('original.hpt',a),identity('final.hpt',b));
  let pairNote='';await goto('comparisons');await page.locator('#pair-vehicle').fill('Synthetic save-state test');
  await page.locator('#original-file').setInputFiles(af);await page.locator('#final-file').setInputFiles(bf);await page.locator('#pair-save:enabled').waitFor();
  const pairFile=await failureAndRace({name:'pair',button:'#pair-save',status:'#pair-status',edit:async value=>{pairNote=value;await page.locator('#pair-build').fill(value);},expected:pair});
  // A saved pair can reopen without a discard prompt.
  const unexpected=[];const reject=async d=>{unexpected.push(d.message());await d.dismiss();};page.on('dialog',reject);
  await page.locator('#pair-open').setInputFiles(pairFile);await page.locator('#pair-status').filter({hasText:'Case opened'}).waitFor();
  assert.deepEqual(unexpected,[]);await expectDirty(false,'saved pair reopening stays clean');page.off('dialog',reject);
  const differences='"Synthetic table","Synthetic description"\n"deg","0","0","rpm"\n"0","2","0"\n"0","-3","1"\n"load"\n';
  const df=await fixture('differences.csv',differences);let diffNote='';
  await page.locator('#diff-pair').setInputFiles(pairFile);await page.locator('#diff-open').setInputFiles(df);await page.locator('#diff-save:enabled').waitFor();await page.locator('#diff-direction').selectOption('BEFORE_MINUS_AFTER');
  await failureAndRace({name:'difference',button:'#diff-save',status:'#diff-status',edit:async value=>{diffNote=value;await page.locator('#diff-evidence').fill(value);},expected:()=>differenceReport(differences,'differences.csv',pair(),'BEFORE_MINUS_AFTER',diffNote)});
  const csv='HP Tuners CSV Log File\nVersion: 1.0\n[Channel Information]\n0,1,2\nOffset,Engine RPM,Manifold Absolute Pressure\ns,rpm,kPa\n[Channel Data]\n0,0,90\n1,1000,95\n1,,96\n2,NaN,97\n4,2000,100\n';
  const cf=await fixture('source.csv',csv);let reviewNote='';
  await goto('logs');await page.locator('#log-open').setInputFiles(cf);await page.locator('#log-save:enabled').waitFor();
  const report=()=>logReport(csv,'source.csv','',reviewNote,[]);
  const reviewFile=await failureAndRace({name:'review',button:'#log-save',status:'#log-status',edit:async value=>{reviewNote=value;await page.locator('#log-association').fill(value);},expected:report});
  const accept=()=>page.once('dialog',d=>d.accept());
  accept();await page.locator('#log-review-open').setInputFiles(reviewFile);await page.locator('#log-status').filter({hasText:'Saved review restored'}).waitFor();await expectDirty(false,'verified saved review reopening stays clean');
  await page.locator('#log-trace-channel').selectOption('1');await page.locator('#log-trace-end').fill('1');await page.locator('#log-trace-apply').click();let segmentNote='';
  const segment=()=>segmentReport(csv,'source.csv','1',{start:0,end:1},segmentNote);
  const segmentFile=await failureAndRace({name:'segment',button:'#log-segment-save',status:'#log-status',edit:async value=>{segmentNote=value;await page.locator('#log-segment-note').fill(value);},expected:segment});
  await page.locator('#log-trace-full').click();accept();await page.locator('#log-segment-open').setInputFiles(segmentFile);await page.locator('#log-status').filter({hasText:'Segment restored'}).waitFor();
  assert.equal(await page.locator('#log-trace-end').inputValue(),'1');assert.equal(await page.locator('#log-segment-note').inputValue(),segmentNote);await expectDirty(false,'verified segment reopening stays clean');
  segmentNote='unsaved separate segment';await page.locator('#log-segment-note').fill(segmentNote);await save('review-with-segment.json','#log-save',await report());await expectDirty(true,'full review save does not clear segment edits');
  accept();await page.locator('#log-review-open').setInputFiles(reviewFile);await page.locator('#log-status').filter({hasText:'Saved review restored'}).waitFor();await expectDirty(true,'full review reopen does not clear segment edits');
  await save('segment-clean.json','#log-segment-save',await segment());await expectDirty(false,'both outputs saved are clean');
  reviewNote='unsaved separate review';await page.locator('#log-association').fill(reviewNote);await save('segment-with-review.json','#log-segment-save',await segment());await expectDirty(true,'segment save does not clear review edits');
  accept();await page.locator('#log-segment-open').setInputFiles(segmentFile);await page.locator('#log-status').filter({hasText:'Segment restored'}).waitFor();await expectDirty(true,'segment reopen does not clear review edits');
  await save('review-final.json','#log-save',await report());await expectDirty(false,'final separate review save clears remaining edits');
  assert.deepEqual(errors,[]);assert.equal(await fs.readFile(cf,'utf8'),csv);assert.equal(await fs.readFile(af,'utf8'),a);assert.equal(await fs.readFile(bf,'utf8'),b);
  const version=await app.evaluate(({app})=>app.getVersion());
  // Closing the real window must not invoke the unsaved-work dialog now.
  await app.evaluate(({dialog})=>{dialog.showMessageBox=async()=>{throw Error('Unexpected unsaved-work dialog after all current reports were saved');};});
  const closed=app.waitForEvent('close',{timeout:10000});await app.evaluate(({BrowserWindow})=>BrowserWindow.getAllWindows()[0].close());await closed;app=null;
  if(asarSha256)assert.equal(hash(await fs.readFile(asar)),asarSha256);
  const proof={version,asarSha256,sourceMode:Boolean(process.argv[3]),checks,normalWindowClosePassed:true,pageErrors:errors,files,syntheticOnly:true,manualDialogAcceptance:false,cleanMachineAcceptance:false};
  await fs.writeFile(path.join(output,'save-state-proof.json'),JSON.stringify(proof,null,2)+'\n');console.log(JSON.stringify({output,...proof}));
}catch(error){await fs.writeFile(path.join(output,'save-state-failure.json'),JSON.stringify({error:error.message,checks,errors},null,2));throw error;}
finally{if(app)await app.evaluate(({app})=>app.exit(0)).catch(()=>{});}
