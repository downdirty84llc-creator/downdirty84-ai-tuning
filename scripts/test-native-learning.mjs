// Synthetic packaged-Windows learning workflow. Real parsing, IPC and saved
// bytes; native destination selection is controlled, not manually qualified.
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {_electron} from 'playwright';
import {makeLearningCase,attachLearningMeasurement} from '../products/dd84-desktop/learning.mjs';
import {captureLearningMeasurement} from '../products/dd84-desktop/learningMeasurements.mjs';
import {compareLearningWindows} from '../products/dd84-desktop/learningComparison.mjs';

assert.equal(process.platform,'win32');
assert(process.argv[2],'Supply the packaged Studio executable');
const output=await fs.mkdtemp(path.join(process.env.DD84_NATIVE_OUTPUT||os.tmpdir(),'dd84-learning-'));
const exe=path.resolve(process.argv[2]),hash=b=>createHash('sha256').update(b).digest('hex');
const asar=path.join(path.dirname(exe),'resources/app.asar'),asarSha256=hash(await fs.readFile(asar));
const profile=path.join(output,'profile'),env={...process.env,PATH:path.join(process.env.SystemRoot,'System32')};
delete env.ELECTRON_RUN_AS_NODE;delete env.NODE_OPTIONS;delete env.NODE_PATH;
let app;const errors=[],files=[],dialogs=[];
try{
  app=await _electron.launch({executablePath:exe,args:['--user-data-dir='+profile],env});
  const page=await app.firstWindow();page.on('pageerror',e=>errors.push(e.message));
  page.on('dialog',async dialog=>{dialogs.push(dialog.message());await dialog.dismiss();});
  const goto=async name=>page.locator(`#workspace-navigation [data-page=${name}]`).click();
  const fixture=async(name,value)=>{const file=path.join(output,name);await fs.writeFile(file,value,{flag:'wx'});return file;};
  async function saved(name,button,expected){
    const file=path.join(output,name);
    await app.evaluate(({dialog},file)=>{dialog.showSaveDialog=async()=>({canceled:false,filePath:file});},file);
    await page.locator(button).click();await page.locator('#message').filter({hasText:`Saved ${name}.`}).waitFor();
    const bytes=await fs.readFile(file);assert.deepEqual(JSON.parse(bytes),expected,'Complete saved record: '+name);
    files.push({name,bytes:bytes.length,sha256:hash(bytes)});return file;
  }
  const blank=makeLearningCase({vehicle:'Synthetic saved-case acceptance',displacementLiters:null,camNotes:'',buildNotes:'',files:[],measurements:[]});
  await goto('learning');await page.locator('#learning-vehicle').fill(blank.vehicle);
  const blankFile=await saved('learning-saved-case.json','#learning-save',blank);
  await page.locator('#learning-open').setInputFiles(blankFile);
  // A verified save with no intervening edits must not ask to discard unsaved work.
  await page.locator('#learning-status').filter({hasText:'Case opened'}).waitFor({timeout:3000});
  assert.deepEqual(dialogs,[],'A saved case must reopen without an unsaved-work prompt');

  async function guardedReopen(){
    const count=dialogs.length;
    await page.locator('#learning-open').setInputFiles(blankFile);
    assert.equal(dialogs.length,count+1,'Unsaved work must still prompt before replacement');
    assert.equal(dialogs.at(-1),'Replace this unsaved learning case?');
  }
  await page.locator('#learning-build').fill('Unsaved synthetic edit');
  await app.evaluate(({dialog})=>{dialog.showSaveDialog=async()=>({canceled:true});});
  await page.locator('#learning-save').click();await page.locator('#learning-status').filter({hasText:'Save canceled'}).waitFor();
  await guardedReopen();assert.equal(await page.locator('#learning-build').inputValue(),'Unsaved synthetic edit');
  const failedPath=path.join(output,'missing-folder','failure.json');
  await app.evaluate(({dialog},filePath)=>{dialog.showSaveDialog=async()=>({canceled:false,filePath});},failedPath);
  await page.locator('#learning-save').click();await page.locator('#learning-status').filter({hasText:'Save failed'}).waitFor();
  await guardedReopen();assert.equal(await fs.stat(failedPath).catch(()=>null),null);
  await app.evaluate(({dialog})=>{dialog.showSaveDialog=()=>new Promise(resolve=>{globalThis.releaseLearningSave=resolve;});});
  await page.locator('#learning-save').click();await page.locator('#learning-status').filter({hasText:'Saving…'}).waitFor();
  await page.locator('#learning-build').fill('Newer synthetic edit during saving');
  const delayedFile=path.join(output,'learning-delayed-save.json');
  await app.evaluate((_,filePath)=>globalThis.releaseLearningSave({canceled:false,filePath}),delayedFile);
  await page.locator('#learning-status').filter({hasText:'Saved learning-delayed-save.json.'}).waitFor();
  assert.deepEqual(JSON.parse(await fs.readFile(delayedFile)),makeLearningCase({...blank,buildNotes:'Unsaved synthetic edit'}));
  await guardedReopen();assert.equal(await page.locator('#learning-build').inputValue(),'Newer synthetic edit during saving');
  await page.locator('#learning-build').fill('');await page.locator('#learning-measurement-note').fill('Unattached synthetic note');
  await saved('learning-with-pending-note.json','#learning-save',blank);await guardedReopen();
  assert.equal(await page.locator('#learning-measurement-note').inputValue(),'Unattached synthetic note');
  await page.locator('#learning-measurement-note').fill('');await saved('learning-clean-again.json','#learning-save',blank);
  await page.locator('#learning-open').setInputFiles(blankFile);await page.locator('#learning-status').filter({hasText:'Case opened'}).waitFor();
  assert.equal(dialogs.length,4);dialogs.length=0;

  const hpt=async(role,name,text)=>{const file=await fixture(name,text);return {file,identity:{role,name,bytes:Buffer.byteLength(text),sha256:hash(text),tuneSha256:null}};};
  const original=await hpt('ORIGINAL','learning-original.hpt','HPT SYNTHETIC ORIGINAL'),final=await hpt('FINAL','learning-final.hpt','HPT SYNTHETIC FINAL');
  for(const f of [original,final]){await page.locator('#learning-role').selectOption(f.identity.role);await page.locator('#learning-file').setInputFiles(f.file);await page.locator('#learning-files').filter({hasText:f.identity.sha256}).waitFor();}
  let expected=makeLearningCase({...blank,files:[original.identity,final.identity]});
  const csv=rows=>'HP Tuners CSV Log File\nVersion: 1.0\n[Channel Information]\n0,1,2\nOffset,Engine RPM,Manifold Absolute Pressure\ns,rpm,kPa\n[Channel Data]\n'+rows;
  const sources=[
    {role:'BEFORE_FINAL_LOG',name:'learning-before.csv',raw:csv('0,0,90\n1,1000,95\n1,,96\n2,NaN,97\n4,2000,100\n'),tune:original.identity.sha256},
    {role:'AFTER_FINAL_LOG',name:'learning-after.csv',raw:csv('10,1100,92\n11,1300,94\n12,,96\n14,2200,100\n'),tune:final.identity.sha256}
  ];
  const selections=[{role:'RPM',channelId:'1',evidence:'Synthetic RPM definition'},{role:'MAP',channelId:'2',evidence:'Synthetic absolute-pressure definition'}],receipts=[];
  for(const source of sources){
    source.file=await fixture(source.name,source.raw);source.associationNote='Synthetic association for '+source.role;source.note='Synthetic timeline for '+source.role;
    await goto('logs');await page.locator('#log-open').setInputFiles(source.file);await page.locator('#log-save:enabled').waitFor();
    if(!(await page.locator('#map-RPM').isVisible()))await page.getByText('Choose channels for review',{exact:true}).click();
    await page.locator('#log-tune').fill(source.tune);await page.locator('#log-association').fill(source.associationNote);
    for(const s of selections){await page.locator('#map-'+s.role).selectOption(s.channelId);await page.locator('#evidence-'+s.role).fill(s.evidence);}
    await goto('learning');await page.locator('#learning-measurement-role').selectOption(source.role);await page.locator('#learning-measurement-note').fill(source.note);await page.locator('#learning-measurement-add').click();
    await page.locator('#learning-status').filter({hasText:'Reviewed CSV attached'}).waitFor();
    const receipt=await captureLearningMeasurement({raw:source.raw,name:source.name,tuneSha256:source.tune,associationNote:source.associationNote,selections},source.role,source.note);
    receipts.push(receipt);expected=attachLearningMeasurement(expected,receipt);
  }
  const caseFile=await saved('learning-measured-case.json','#learning-save',expected);
  const options={beforeRole:'BEFORE_FINAL_LOG',afterRole:'AFTER_FINAL_LOG',channelRole:'RPM',beforeRange:{start:0,end:2},afterRange:{start:10,end:12},note:'Synthetic windows; no vehicle improvement claimed.',
    operatingBand:{rpm:{min:0,max:1400,unit:'rpm'},map:{min:90,max:100,unit:'kPa'}},
    runSetup:{before:{fuel:'Synthetic fuel A',evidenceNote:'Synthetic earlier setup note'},after:{fuel:'Synthetic fuel B',evidenceNote:'Synthetic later setup note'}},
    sensorChecks:{before:{method:'Synthetic partial method',outcome:'INCONCLUSIVE_REPORTED'},after:{observed:'Synthetic recorded value',outcome:'FAIL_REPORTED'}}};
  await page.locator('#learning-compare-before').selectOption(options.beforeRole);await page.locator('#learning-compare-after').selectOption(options.afterRole);await page.locator('#learning-compare-channel').selectOption(options.channelRole);
  for(const side of ['before','after'])for(const bound of ['start','end'])await page.locator('#learning-compare-'+side+'-'+bound).fill(String(options[side+'Range'][bound]));
  await page.locator('#learning-compare-band-enable').check();
  for(const kind of ['rpm','map'])for(const bound of ['min','max'])await page.locator('#learning-compare-'+kind+'-'+bound).fill(String(options.operatingBand[kind][bound]));
  for(const [side,label] of [['before','Earlier'],['after','Later']]){
    await page.getByText(label+' run setup',{exact:true}).click();
    await page.getByLabel(label+' run: Fuel type and measured ethanol content',{exact:true}).fill(options.runSetup[side].fuel);
    await page.getByLabel(label+' run: Source and sensor-check evidence',{exact:true}).fill(options.runSetup[side].evidenceNote);
    await page.getByText(label+' channel check',{exact:true}).click();
    if(side==='before')await page.getByLabel('Earlier check: Check method and conditions',{exact:true}).fill(options.sensorChecks.before.method);
    else await page.getByLabel('Later check: Observed reading and units',{exact:true}).fill(options.sensorChecks.after.observed);
    await page.getByLabel(label+' check: Reported outcome').selectOption(options.sensorChecks[side].outcome);
  }
  await page.locator('#learning-compare-note').fill(options.note);await page.locator('#learning-compare-build').click();await page.locator('#learning-compare-save:enabled').waitFor();
  const comparison=await compareLearningWindows(expected,receipts,options);
  assert.deepEqual([comparison.before.timeline.selectedRowCount,comparison.before.timeline.numericCount,comparison.before.timeline.missingCount,comparison.before.timeline.textCount],[4,2,1,1]);
  assert.equal(comparison.before.timeline.time.duplicateTimes,1);assert.equal(comparison.before.timeline.min,0);assert.equal(comparison.after.timeline.min,1100);
  assert.equal(comparison.learningReady,false);assert.equal(comparison.automaticApplication,false);
  const comparisonFile=await saved('learning-window-comparison.json','#learning-compare-save',comparison);
  await page.locator('#learning-compare-note').fill('Unsaved comparison note');
  await saved('learning-case-with-unsaved-comparison.json','#learning-save',expected);
  await page.locator('#learning-open').setInputFiles(caseFile);
  assert.deepEqual(dialogs,['Replace this learning case and its unsaved comparison work?']);
  assert.equal(await page.locator('#learning-compare-note').inputValue(),'Unsaved comparison note');
  await page.locator('#learning-compare-note').fill(options.note);await page.locator('#learning-compare-build').click();
  await page.locator('#learning-compare-save:enabled').waitFor();
  await saved('learning-window-comparison-again.json','#learning-compare-save',comparison);dialogs.length=0;
  for(const [name,label,value] of [
    ['setup','Later run: Fuel type and measured ethanol content',options.runSetup.after.fuel],
    ['sensor','Earlier check: Check method and conditions',options.sensorChecks.before.method]
  ]){
    const field=page.getByLabel(label,{exact:true});await field.fill('Unsaved '+name+' evidence');
    await page.locator('#learning-open').setInputFiles(caseFile);
    assert.deepEqual(dialogs,['Replace this learning case and its unsaved comparison work?']);
    assert.equal(await field.inputValue(),'Unsaved '+name+' evidence');
    await field.fill(value);await page.locator('#learning-compare-note').fill(options.note);
    await page.locator('#learning-compare-build').click();await page.locator('#learning-compare-save:enabled').waitFor();
    await saved('learning-window-'+name+'-restored.json','#learning-compare-save',comparison);dialogs.length=0;
  }
  await page.locator('#learning-open').setInputFiles(caseFile);await page.locator('#learning-status').filter({hasText:'Case opened'}).waitFor();
  assert.deepEqual(dialogs,[]);assert.match(await page.locator('#learning-measurements').innerText(),/Source recheck required/);
  await page.locator('#learning-compare-open').setInputFiles(comparisonFile);await page.locator('#learning-compare-status').filter({hasText:'Recheck both source CSVs'}).waitFor();assert(await page.locator('#learning-compare-save').isDisabled());
  const wrong=await fixture('learning-wrong.csv',sources[0].raw.replace('1000','1001'));
  await page.getByLabel('Recheck CSV for BEFORE FINAL LOG',{exact:true}).setInputFiles(wrong);await page.locator('#learning-status').filter({hasText:'do not match'}).waitFor();assert(await page.locator('#learning-compare-save').isDisabled());
  for(const source of sources){await page.getByLabel('Recheck CSV for '+source.role.replaceAll('_',' '),{exact:true}).setInputFiles(source.file);await page.locator('#learning-status').filter({hasText:'CSV fingerprint matched'}).waitFor();}
  await page.locator('#learning-compare-open').setInputFiles(comparisonFile);await page.locator('#learning-compare-status').filter({hasText:'Comparison reopened'}).waitFor();
  await saved('learning-window-reopened.json','#learning-compare-save',comparison);
  assert.equal(await page.getByLabel('Later run: Fuel type and measured ethanol content',{exact:true}).inputValue(),'Synthetic fuel B');
  assert.equal(await page.getByLabel('Earlier check: Reported outcome').inputValue(),'INCONCLUSIVE_REPORTED');
  await page.locator('#learning-compare-before-end').fill('1');assert(await page.locator('#learning-compare-save').isDisabled());assert.equal(await page.locator('#learning-compare-note').inputValue(),'');
  assert.deepEqual(errors,[]);assert.equal(hash(await fs.readFile(asar)),asarSha256);
  for(const source of sources)assert.equal(await fs.readFile(source.file,'utf8'),source.raw);
  const proof={checkedAt:new Date().toISOString(),version:await app.evaluate(({app})=>app.getVersion()),windows:os.release(),asarSha256,
    savedCaseReopenedWithoutDiscardPrompt:true,canceledAndFailedSaveRetainDirty:true,editsDuringSaveRetainDirty:true,unattachedNoteRetainsDirty:true,
    comparisonNotesProtectedFromCaseReplacement:true,setupAndSensorEditsProtected:true,completeMeasuredCaseSaved:true,sourceRechecksRequired:true,wrongCsvRejected:true,
    comparisonReopenByteEquivalent:true,runSetupAndSensorNotesRestored:true,changedRangeInvalidatesComparison:true,
    missingTextZeroAndDuplicateReadingsPreserved:true,originalSourcesUnchanged:true,learningDisabled:true,
    nativeDestinationSelectionControlled:true,manualSystemDialogAcceptance:false,cleanMachineAcceptance:false,hardwareAccessed:false,customerFilesAccessed:false,pageErrors:errors,files};
  await fs.writeFile(path.join(output,'learning-proof.json'),JSON.stringify(proof,null,2)+'\n');console.log(JSON.stringify({output,...proof}));
}catch(error){
  const failure={output,asarSha256,error:error.message,dialogs,pageErrors:errors};
  await fs.writeFile(path.join(output,'learning-failure.json'),JSON.stringify(failure,null,2)+'\n');
  console.error(JSON.stringify(failure));throw error;
}finally{if(app)await app.evaluate(({app})=>app.exit(0)).catch(()=>{});}
