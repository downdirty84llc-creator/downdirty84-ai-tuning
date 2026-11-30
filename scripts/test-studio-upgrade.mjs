// Real preview-to-preview Windows upgrade. Synthetic data, isolated profile,
// real installers and persistence; save destinations are controlled by the driver.
// Refuses to replace an existing installation. This is not clean-Windows proof.
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {createHash} from 'node:crypto';
import {_electron} from 'playwright';
import {sample,edit,review} from '../products/dd84-desktop/project.mjs';

const exec=promisify(execFile),hash=b=>createHash('sha256').update(b).digest('hex');
assert.equal(process.platform,'win32');
assert(process.argv[2]&&process.argv[3],'Supply baseline and candidate distribution-manifest.json paths');
async function distribution(filename){
  const manifest=JSON.parse(await fs.readFile(filename)),directory=path.dirname(path.resolve(filename));
  assert.equal(manifest.unsignedPreview,true,'This harness qualifies unsigned previews; signed acceptance must also verify publisher and trust');
  assert.match(manifest.version,/^\d+\.\d+\.\d+$/);
  assert.match(manifest.guid,/^[0-9a-f-]{36}$/i);
  for(const file of [...manifest.files,...manifest.artifacts]){
    assert(file.name&&!path.isAbsolute(file.name)&&!file.name.split(/[\\/]/).includes('..'),'Invalid manifest path');
  }
  const artifact=manifest.artifacts.find(f=>f.name.endsWith('-Setup.exe'));assert(artifact);
  const setup=path.join(directory,artifact.name);
  assert.equal(hash(await fs.readFile(setup)),artifact.sha256,'Installer artifact changed');
  return {manifest,artifact,setup};
}
const before=await distribution(process.argv[2]),after=await distribution(process.argv[3]);
assert.equal(before.manifest.guid,after.manifest.guid);
assert.equal(before.manifest.appId,after.manifest.appId);
const versions=[before,after].map(d=>d.manifest.version.split('.').map(Number));
const firstDifference=versions[0].findIndex((v,i)=>v!==versions[1][i]);
assert(firstDifference>=0&&versions[0][firstDifference]<versions[1][firstDifference],'Candidate version must be newer');
assert.notEqual(before.manifest.source.asarSha256,after.manifest.source.asarSha256,'Use two different real runtimes');

const reg=path.join(process.env.SystemRoot,'System32/reg.exe');
const key='HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\'+after.manifest.guid;
const locationKey='HKCU\\Software\\'+after.manifest.guid;
async function absentRegistry(k){try{await exec(reg,['query',k,'/reg:64'],{windowsHide:true});return false;}catch(e){if(e.code===1)return true;throw e;}}
for(const hive of ['HKCU','HKLM'])for(const k of [key,locationKey])assert(await absentRegistry(k.replace('HKCU',hive)),'Existing Studio installation: use a disposable Windows environment');
const shortcut=path.join(process.env.APPDATA,'Microsoft/Windows/Start Menu/Programs/DD84 Calibration Studio.lnk');
assert(!(await fs.stat(shortcut).catch(()=>null)),'Existing shortcut must not be replaced');
const output=await fs.mkdtemp(path.join(process.env.DD84_INSTALLER_OUTPUT||os.tmpdir(),'dd84-upgrade-'));
const install=path.join(output,'app'),profile=path.join(output,'profile'),exe=path.join(install,'DD84-Calibration-Studio.exe');
function checkedInstall(){assert(path.resolve(install).startsWith(path.resolve(output)+path.sep));assert.notEqual(path.resolve(install),path.resolve(output));return install;}
const run=async(file,args)=>{try{return {code:0,...await exec(file,args,{windowsHide:true,timeout:120000})};}catch(e){if(typeof e.code==='number')return {code:e.code,stdout:e.stdout,stderr:e.stderr};throw e;}};
async function verifyInstalled(distribution){
  for(const f of distribution.manifest.files)assert.equal(hash(await fs.readFile(path.join(install,f.name))),f.sha256,'Installed file mismatch: '+f.name);
  const version=(await exec(reg,['query',key,'/v','DisplayVersion','/reg:64'],{windowsHide:true})).stdout;
  assert.equal(version.match(/DisplayVersion\s+REG_SZ\s+(\S+)/)?.[1],distribution.manifest.version);
  const link=JSON.parse((await exec('powershell.exe',['-NoProfile','-NonInteractive','-Command',
    '$link=(New-Object -ComObject WScript.Shell).CreateShortcut($env:DD84_ACCEPTANCE_LINK); @{target=$link.TargetPath;icon=$link.IconLocation} | ConvertTo-Json -Compress'],
    {windowsHide:true,env:{...process.env,DD84_ACCEPTANCE_LINK:shortcut}})).stdout);
  assert.equal(path.resolve(link.target).toLowerCase(),exe.toLowerCase());
  assert.equal(link.icon.toLowerCase(),(exe+',0').toLowerCase());
}
const env={...process.env,PATH:path.join(process.env.SystemRoot,'System32')};
delete env.ELECTRON_RUN_AS_NODE;delete env.NODE_OPTIONS;delete env.NODE_PATH;
let app,page,installed=false;const errors=[],stages=[];
async function launch(version){
  app=await _electron.launch({executablePath:exe,args:['--user-data-dir='+profile],env,timeout:30000});
  page=await app.firstWindow();page.on('pageerror',e=>errors.push(e.message));
  assert.equal(await app.evaluate(({app})=>app.getVersion()),version);
  const paths=await app.evaluate(({app,BrowserWindow})=>({userData:app.getPath('userData'),storage:BrowserWindow.getAllWindows()[0].webContents.session.getStoragePath()}));
  assert.equal(path.resolve(paths.userData).toLowerCase(),profile.toLowerCase());
  assert.equal(path.resolve(paths.storage).toLowerCase(),profile.toLowerCase());
  await page.locator('#project-recovery').waitFor();
}
async function close(){
  if(!app)return;
  const child=app.process();
  const exited=child.exitCode!==null?Promise.resolve():new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(Error('Synthetic Studio did not exit')),15000);
    child.once('exit',()=>{clearTimeout(timer);resolve();});
  });
  await app.evaluate(({app})=>app.exit(0)).catch(()=>{});await exited;app=null;
}
async function uninstall(){
  checkedInstall();const copy=path.join(output,'test-uninstaller.exe');
  await fs.copyFile(path.join(install,'Uninstall DD84-Calibration-Studio.exe'),copy);
  return run(copy,['/S','_?='+install]);
}
async function save(filename,selector){
  await app.evaluate(({dialog},filePath)=>{dialog.showSaveDialog=async()=>({canceled:false,filePath});},filename);
  await page.locator(selector).click();
  await page.locator('#message').filter({hasText:`Saved ${path.basename(filename)}.`}).waitFor();
  return JSON.parse(await fs.readFile(filename));
}
async function saveReview(filename,project,note){
  const start=Date.now(),actual=await save(filename,'#export'),expected=await review(project,note);
  assert(Date.parse(actual.createdAt)>=start&&Date.parse(actual.createdAt)<=Date.now());
  expected.createdAt=actual.createdAt;assert.deepEqual(actual,expected);
}
async function waitRecovery(expected){
  const until=Date.now()+10000;
  while(Date.now()<until){
    const state=await page.evaluate(()=>window.dd84Recovery.read());
    if(JSON.stringify(state?.snapshot)===JSON.stringify(expected))return state;
    await page.waitForTimeout(50);
  }
  throw Error('Expected complete recovery snapshot was not persisted');
}
const savedProject=edit(sample(),'Airflow.MAF.Curve',0,12);savedProject.name='Synthetic cross-version upgrade';
const savedNote='Synthetic saved review before upgrade; no vehicle data.';
const recoverySnapshot={project:edit(savedProject,'Airflow.MAF.Curve',0,14),note:'Synthetic unsaved changes awaiting upgrade recovery.'};
const files={project:path.join(output,'before-project.json'),review:path.join(output,'before-review.json'),
  recoveredProject:path.join(output,'recovered-project.json'),recoveredReview:path.join(output,'recovered-review.json'),
  reopened:path.join(output,'before-project-reopened.json'),sentinel:path.join(install,'My saved work','keep.txt')};
const recoveryFile=path.join(profile,'project-recovery.json');
try{
  assert.equal((await run(before.setup,['/S','/D='+checkedInstall()])).code,0);installed=true;
  await verifyInstalled(before);await launch(before.manifest.version);
  await page.locator('#nav-open').click();await page.locator('#new').click();
  await page.locator('#name').fill(savedProject.name);await page.locator('#name').press('Tab');
  let cell=page.locator('#parameter-table input[type=number]').first();await cell.fill('12');await cell.press('Tab');
  await page.locator('#note').fill(savedNote);
  assert.deepEqual(await save(files.project,'#save'),savedProject);
  await saveReview(files.review,savedProject,savedNote);
  await page.locator('#project-recovery summary').click();
  await page.getByRole('button',{name:'Enable local project recovery',exact:true}).click();
  await cell.fill('14');await cell.press('Tab');await page.locator('#note').fill(recoverySnapshot.note);
  await waitRecovery(recoverySnapshot);await close();
  await fs.mkdir(path.dirname(files.sentinel));await fs.writeFile(files.sentinel,'Synthetic user-owned file; preserve during upgrade and uninstall.\n');
  const preserved=[files.project,files.review,files.sentinel,recoveryFile];
  const baseline=Object.fromEntries(await Promise.all(preserved.map(async f=>[f,hash(await fs.readFile(f))])));
  const verifyPreserved=async()=>{for(const [f,digest] of Object.entries(baseline))assert.equal(hash(await fs.readFile(f)),digest,'Upgrade changed saved bytes: '+f);};
  stages.push('baseline-installed-saved-and-recovery-persisted');
  assert.equal((await run(after.setup,['/S','/D='+checkedInstall()])).code,0);
  await verifyInstalled(after);await verifyPreserved();
  stages.push('candidate-installed-and-data-byte-identical');
  await launch(after.manifest.version);
  cell=page.locator('#parameter-table input[type=number]').first();
  assert.deepEqual((await page.evaluate(()=>window.dd84Recovery.read())).snapshot,recoverySnapshot);
  await page.getByRole('button',{name:'Restore recovered project',exact:true}).waitFor();
  assert(await page.locator('#workspace').isHidden(),'Recovery must not auto-open or overwrite');
  await page.getByRole('button',{name:'Restore recovered project',exact:true}).click();
  await page.locator('#project-recovery [role=status]').filter({hasText:'Project restored as unsaved'}).waitFor();
  assert.equal(await page.locator('#name').inputValue(),savedProject.name);
  assert.equal(await page.locator('#note').inputValue(),recoverySnapshot.note);
  assert.equal(await cell.inputValue(),'14');assert(await page.locator('#undo').isDisabled());
  assert.deepEqual(await save(files.recoveredProject,'#save'),recoverySnapshot.project);
  await saveReview(files.recoveredReview,recoverySnapshot.project,recoverySnapshot.note);
  await page.locator('#identity').filter({hasText:'Project loaded / saved'}).waitFor();
  await page.locator('#open').setInputFiles(files.project);
  await page.waitForFunction(()=>document.querySelector('#note')?.value==='');
  assert.equal(await cell.inputValue(),'12');assert(await page.locator('#undo').isDisabled());
  assert.deepEqual(await save(files.reopened,'#save'),savedProject);
  assert.equal(hash(await fs.readFile(files.reopened)),baseline[files.project]);
  const display=await app.evaluate(({screen})=>{const d=screen.getPrimaryDisplay();return {scaleFactor:d.scaleFactor,bounds:d.bounds};});
  await close();
  stages.push('recovery-restored-and-old-project-reopened');
  // The app can legitimately update its opt-in recovery snapshot after use.
  // Freeze its new bytes and prove downgrade refusal and uninstall preserve them.
  baseline[recoveryFile]=hash(await fs.readFile(recoveryFile));
  for(const f of [files.recoveredProject,files.recoveredReview,files.reopened])baseline[f]=hash(await fs.readFile(f));
  assert.equal((await run(before.setup,['/S','/D='+checkedInstall()])).code,2,'Real older installer must refuse downgrade');
  await verifyInstalled(after);await verifyPreserved();
  stages.push('real-baseline-downgrade-refused');
  assert.equal((await uninstall()).code,0);installed=false;
  for(const f of after.manifest.files)assert(!(await fs.stat(path.join(install,f.name)).catch(()=>null)),'Program survived uninstall: '+f.name);
  assert(!(await fs.stat(shortcut).catch(()=>null)));assert(await absentRegistry(key));assert(await absentRegistry(locationKey));
  await verifyPreserved();assert.deepEqual(errors,[]);stages.push('removed-with-saved-work-and-recovery-preserved');
  const proof={checkedAt:new Date().toISOString(),windows:os.release(),fromVersion:before.manifest.version,toVersion:after.manifest.version,
    baselineInstallerSha256:before.artifact.sha256,candidateInstallerSha256:after.artifact.sha256,
    baselineAsarSha256:before.manifest.source.asarSha256,candidateAsarSha256:after.manifest.source.asarSha256,
    baselineFilesVerified:before.manifest.files.length,candidateFilesVerified:after.manifest.files.length,
    actualCrossVersionUpgradePassed:true,savedProjectAndReviewPreserved:true,unsavedRecoverySurvivedUpgrade:true,
    recoveryRequiredExplicitRestore:true,completeRecoveredProjectAndReviewVerified:true,baselineProjectResaveByteIdentical:true,
    realOlderInstallerDowngradeRefused:true,startMenuTargetAndIconVerified:true,normalRemovalPreservedSavedWorkAndRecovery:true,
    registrationAndShortcutRemoved:true,profileIsolated:true,systemNodeRemovedFromPath:true,nativeDestinationSelectionControlled:true,
    currentPrimaryDisplay:display,stages,savedFileHashes:baseline,pageErrors:errors,
    cleanMachineAcceptance:false,manualSystemDialogAcceptance:false,publicSignaturesVerified:false,hardwareAccessed:false,customerFilesAccessed:false};
  await fs.writeFile(path.join(output,'upgrade-proof.json'),JSON.stringify(proof,null,2)+'\n');console.log(JSON.stringify({output,...proof}));
}catch(error){await fs.writeFile(path.join(output,'upgrade-failure.json'),JSON.stringify({checkedAt:new Date().toISOString(),stages,message:error.message,stack:error.stack},null,2)+'\n');throw error;}
finally{await close();if(installed)assert.equal((await uninstall()).code,0,'Test installation cleanup failed: '+output);}
