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
import {logReport} from '../products/dd84-desktop/logs.mjs';
import {segmentReport} from '../products/dd84-desktop/segment.mjs';
import {appId,guid,inventory} from '../tools/studio-installer/build.mjs';

const exec=promisify(execFile),hash=b=>createHash('sha256').update(b).digest('hex');
assert.equal(process.platform,'win32');
// Keep earlier project-only upgrade runs reproducible. Use --saved-logs when
// qualifying the clean-close fix introduced in the 0.38.3 candidate.
const savedLogs=process.argv[4]==='--saved-logs';
assert(process.argv.length===(savedLogs?5:4),'Supply baseline and candidate distribution-manifest.json paths [--saved-logs]');
async function verifyArtifact(directory,file){
  const bytes=await fs.readFile(path.join(directory,file.name));
  assert.equal(bytes.length,file.bytes,'Artifact size changed: '+file.name);
  assert.equal(hash(bytes),file.sha256,'Artifact changed: '+file.name);
  assert.equal((await fs.readFile(path.join(directory,file.name+'.sha256'),'utf8')).trim(),file.sha256+'  '+file.name);
}
async function distribution(filename){
  const bytes=await fs.readFile(filename),manifest=JSON.parse(bytes),directory=path.dirname(path.resolve(filename));
  assert.equal(manifest.appId,appId);
  assert.equal(manifest.guid,guid);
  assert.equal(manifest.unsignedPreview,true,'This harness qualifies unsigned previews; signed acceptance must also verify publisher and trust');
  assert.equal(manifest.releaseStatus,'unsigned-preview');
  assert.match(manifest.version,/^\d+\.\d+\.\d+$/);
  assert.equal(manifest.source.version,manifest.version);
  assert.equal(manifest.source.runtime.version,manifest.version);
  assert.equal(manifest.source.sourceMatches,true);
  assert.equal(manifest.source.unexpectedApplicationFilesAbsent,true);
  const base='DD84-Calibration-Studio-'+manifest.version+'-Windows-x64-preview';
  const artifact=manifest.artifacts.find(f=>f.name===base+'-Setup.exe');
  const zip=manifest.artifacts.find(f=>f.name===base+'.zip');
  assert(artifact&&zip&&manifest.artifacts.length===2,'Expected one matching Setup and portable ZIP');
  await verifyArtifact(directory,artifact);
  await verifyArtifact(directory,zip);
  // Derive paths from the local payload before using any manifest file paths.
  const payload=await inventory(path.join(directory,'payload'));
  assert.deepEqual(payload,manifest.files,'Staged payload differs from the distribution manifest');
  assert(payload.some(f=>f.name==='DD84-Calibration-Studio.exe'));
  assert.equal(payload.find(f=>f.name==='resources/app.asar').sha256,manifest.source.asarSha256);
  return {manifest,manifestSha256:hash(bytes),artifact,zip,setup:path.join(directory,artifact.name)};
}
const before=await distribution(process.argv[2]),after=await distribution(process.argv[3]);
const versions=[before,after].map(d=>d.manifest.version.split('.').map(Number));
const firstDifference=versions[0].findIndex((v,i)=>v!==versions[1][i]);
assert(firstDifference>=0&&versions[0][firstDifference]<versions[1][firstDifference],'Candidate version must be newer');
assert.notEqual(before.manifest.source.asarSha256,after.manifest.source.asarSha256,'Use two different real runtimes');

const ps=path.join(process.env.SystemRoot,'System32/WindowsPowerShell/v1.0/powershell.exe');
// Read-only probes. Access denied or a failed registry query must never mean
// "not installed". Check both views before letting NSIS choose an upgrade path.
async function registration(){
  const script=String.raw`
    $ErrorActionPreference='Stop'
    $location='Software\'+$env:DD84_TEST_GUID
    $key='Software\Microsoft\Windows\CurrentVersion\Uninstall\'+$env:DD84_TEST_GUID
    $entries=@()
    foreach($hive in 'CurrentUser','LocalMachine'){
      foreach($view in 'Registry64','Registry32'){
        $root=[Microsoft.Win32.RegistryKey]::OpenBaseKey($hive,$view)
        $dir=$root.OpenSubKey($location)
        $info=$root.OpenSubKey($key)
        if($null -ne $info -or $null -ne $dir){
          $entries+=@{hive=$hive;view=$view;location=$dir.GetValue('InstallLocation')
            version=$info.GetValue('DisplayVersion');remove=$info.GetValue('UninstallString')}
        }
      }
    }
    $file=Join-Path ([Environment]::GetFolderPath('Programs')) 'DD84 Calibration Studio.lnk'
    $link=$null
    if(Test-Path -LiteralPath $file){
      $lnk=(New-Object -ComObject WScript.Shell).CreateShortcut($file)
      $link=@{target=$lnk.TargetPath;icon=$lnk.IconLocation}
    }
    @{entries=$entries;link=$link} | ConvertTo-Json -Compress -Depth 4`;
  return JSON.parse((await exec(ps,['-NoProfile','-NonInteractive','-Command',script],
    {windowsHide:true,env:{...process.env,DD84_TEST_GUID:guid}})).stdout);
}
async function requireUnregistered(){
  assert.deepEqual(await registration(),{entries:[],link:null},'Studio registration or shortcut present. Use an isolated Windows account.');
}
await requireUnregistered();
const output=await fs.mkdtemp(path.join(await fs.realpath(process.env.DD84_INSTALLER_OUTPUT||os.tmpdir()),'dd84-upgrade-'));
const install=path.join(output,'app'),profile=path.join(output,'profile'),exe=path.join(install,'DD84-Calibration-Studio.exe');
const uninstaller='Uninstall DD84-Calibration-Studio.exe';
async function requireOwnedInstallation(version){
  assert.equal(await fs.realpath(install),install,'Installation redirected outside test folder');
  const {entries,link}=await registration();
  assert(entries.some(r=>r.view==='Registry64'),'Missing Studio registration');
  for(const r of entries){
    assert.equal(r.hive,'CurrentUser');
    assert.equal(r.location.toLowerCase(),install.toLowerCase(),'Refusing to modify a different installation');
    assert.equal(r.remove.toLowerCase(),('"'+path.join(install,uninstaller)+'" /currentuser').toLowerCase());
    if(version)assert.equal(r.version,version);
  }
  assert.equal(link.target.toLowerCase(),exe.toLowerCase());
  assert.equal(link.icon.toLowerCase(),(exe+',0').toLowerCase());
}
// NSIS caches Setup in this account even with /D. Never overwrite a cache
// from another release or follow a link outside the updater directory.
const cache=path.join(process.env.LOCALAPPDATA,'dd84-calibration-studio-updater/installer.exe');
async function cacheHash(){
  try{
    assert.equal(await fs.realpath(path.dirname(cache)),path.dirname(cache));
    assert.equal(await fs.realpath(cache),cache);
    const stat=await fs.lstat(cache);
    assert(stat.isFile()&&stat.nlink===1);
    return hash(await fs.readFile(cache));
  }catch(e){if(e.code==='ENOENT')return null;throw e;}
}
const priorCache=await cacheHash();
assert(priorCache===null||priorCache===after.artifact.sha256,'A different cached Setup exists. Use an isolated Windows account.');
async function restoreCacheAfterFailure(){
  // Only restore the known previous candidate if this run cached our baseline
  // and stopped early. Never write over any other bytes.
  if(priorCache&&await cacheHash()===before.artifact.sha256){
    assert.equal(hash(await fs.readFile(after.setup)),priorCache);
    await fs.copyFile(after.setup,cache);
    assert.equal(await cacheHash(),priorCache);
  }
}
const run=async(file,args)=>{try{return {code:0,...await exec(file,args,{windowsHide:true,timeout:120000})};}catch(e){if(typeof e.code==='number')return {code:e.code,stdout:e.stdout,stderr:e.stderr};throw e;}};
async function verifyInstalled(distribution){
  await requireOwnedInstallation(distribution.manifest.version);
  const installedFiles=await inventory(install);
  const program=installedFiles.filter(f=>f.name!==uninstaller&&f.name!=='My saved work/keep.txt');
  assert.deepEqual(program,distribution.manifest.files,'Installed payload is incomplete or contains unexpected files');
  assert(installedFiles.some(f=>f.name===uninstaller));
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
  await requireOwnedInstallation();
  const source=path.join(install,uninstaller),copy=path.join(output,'test-uninstaller.exe');
  assert.equal(await fs.realpath(source),source);
  await fs.copyFile(source,copy,fs.constants.COPYFILE_EXCL);
  try{return await run(copy,['/S','_?='+install]);}
  finally{await fs.unlink(copy);}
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
const csv='HP Tuners CSV Log File\nVersion: 1.0\n[Channel Information]\n0,1,2\nOffset,Engine RPM,Manifold Absolute Pressure\ns,rpm,kPa\n[Channel Data]\n0,800,90\n1,1000,95\n1,,96\n2,NaN,97\n4,2000,100\n';
const source=path.join(output,'synthetic.csv'),log=path.join(output,'before-log.json'),segment=path.join(output,'before-segment.json');
const logNote='Synthetic full log before upgrading.',segmentNote='Synthetic RPM interval before upgrading.';
async function openLogs(){
  await page.locator('#workspace-navigation [data-page=logs]').click();
  await page.locator('#log-open').setInputFiles(source);
  await page.locator('#log-save:enabled').waitFor();
}
async function saveBaselineLogs(){
  await fs.writeFile(source,csv,{flag:'wx'});
  await openLogs();
  await page.locator('#log-association').fill(logNote);
  assert.deepEqual(await save(log,'#log-save'),await logReport(csv,path.basename(source),'',logNote,[]));
  await page.locator('#log-trace-channel').selectOption('1');
  await page.locator('#log-trace-end').fill('1');
  await page.locator('#log-trace-apply').click();
  await page.locator('#log-segment-note').fill(segmentNote);
  assert.deepEqual(await save(segment,'#log-segment-save'),await segmentReport(csv,path.basename(source),'1',{start:0,end:1},segmentNote));
  assert.equal(await fs.readFile(source,'utf8'),csv);
  stages.push('baseline-log-and-segment-saved');
}
async function restoreLogs(){
  await openLogs();
  for(const [selector,file,message] of [['#log-review-open',log,'Saved review restored'],['#log-segment-open',segment,'Segment restored']]){
    page.once('dialog',dialog=>dialog.accept());
    await page.locator(selector).setInputFiles(file);
    await page.locator('#log-status').filter({hasText:message+' after CSV fingerprint verification'}).waitFor();
  }
  for(const [selector,value] of [['association',logNote],['trace-channel','1'],['trace-start','0'],['trace-end','1'],['segment-note',segmentNote]]){
    assert.equal(await page.locator('#log-'+selector).inputValue(),value,selector);
  }
  const dirty=()=>page.evaluate(()=>!window.dispatchEvent(new Event('beforeunload',{cancelable:true})));
  assert.equal(await dirty(),false,'Reopening both verified reports must clear the warning without another save');
  for(const [button,file] of [['#log-save',log],['#log-segment-save',segment]]){
    const resaved=path.join(output,'reopened-'+path.basename(file));
    await save(resaved,button);
    assert.deepEqual(await fs.readFile(resaved),await fs.readFile(file),'Recomputed report bytes must match');
  }
  assert.equal(await dirty(),false,'Resaved reports must stay clean');
  stages.push('matching-csv-log-and-segment-restored-and-recomputed-byte-identically');
}
async function closeNormally(){
  await app.evaluate(({dialog})=>{dialog.showMessageBox=async()=>{throw Error('Unexpected unsaved-work prompt on close');};});
  const closed=app.waitForEvent('close',{timeout:15000});
  await app.evaluate(({BrowserWindow})=>BrowserWindow.getAllWindows()[0].close());
  await closed;
  app=null;
  stages.push('normal-window-close');
}
try{
  assert.equal((await run(before.setup,['/S','/D='+install])).code,0);installed=true;
  await verifyInstalled(before);await launch(before.manifest.version);
  if(savedLogs)await saveBaselineLogs();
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
  if(savedLogs)preserved.push(source,log,segment);
  const baseline=Object.fromEntries(await Promise.all(preserved.map(async f=>[f,hash(await fs.readFile(f))])));
  const verifyPreserved=async()=>{for(const [f,digest] of Object.entries(baseline))assert.equal(hash(await fs.readFile(f)),digest,'Upgrade changed saved bytes: '+f);};
  stages.push('baseline-installed-saved-and-recovery-persisted');
  await requireOwnedInstallation(before.manifest.version);
  assert.equal((await run(after.setup,['/S','/D='+install])).code,0);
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
  stages.push('recovery-restored-and-old-project-reopened');
  if(savedLogs){await restoreLogs();await closeNormally();}
  else await close();
  // The app can legitimately update its opt-in recovery snapshot after use.
  // Freeze its new bytes and prove downgrade refusal and uninstall preserve them.
  baseline[recoveryFile]=hash(await fs.readFile(recoveryFile));
  for(const f of [files.recoveredProject,files.recoveredReview,files.reopened])baseline[f]=hash(await fs.readFile(f));
  await requireOwnedInstallation(after.manifest.version);
  const downgrade=await run(before.setup,['/S','/D='+install]);
  assert.equal(downgrade.code,2,'Real older installer must refuse downgrade');
  await verifyInstalled(after);await verifyPreserved();
  stages.push('real-baseline-downgrade-refused');
  assert.equal((await uninstall()).code,0);installed=false;
  assert.deepEqual((await inventory(install)).map(f=>f.name),['My saved work/keep.txt']);
  await requireUnregistered();
  if(priorCache)assert.equal(await cacheHash(),priorCache,'Existing Setup cache changed');
  await verifyPreserved();assert.deepEqual(errors,[]);stages.push('removed-with-saved-work-and-recovery-preserved');
  const proof={checkedAt:new Date().toISOString(),windows:os.release(),fromVersion:before.manifest.version,toVersion:after.manifest.version,
    baselineManifestSha256:before.manifestSha256,candidateManifestSha256:after.manifestSha256,
    baselineZipSha256:before.zip.sha256,candidateZipSha256:after.zip.sha256,
    baselineInstallerSha256:before.artifact.sha256,candidateInstallerSha256:after.artifact.sha256,
    baselineAsarSha256:before.manifest.source.asarSha256,candidateAsarSha256:after.manifest.source.asarSha256,
    baselineFilesVerified:before.manifest.files.length,candidateFilesVerified:after.manifest.files.length,
    actualCrossVersionUpgradePassed:true,savedProjectAndReviewPreserved:true,unsavedRecoverySurvivedUpgrade:true,
    stagedAndInstalledPayloadsMatched:true,downgradeExitCode:downgrade.code,preexistingSetupCachePreserved:priorCache?true:null,
    savedLogAndSegmentReopenedAndRecomputed:savedLogs,normalWindowCloseChecked:savedLogs,
    recoveryRequiredExplicitRestore:true,completeRecoveredProjectAndReviewVerified:true,baselineProjectResaveByteIdentical:true,
    realOlderInstallerDowngradeRefused:true,startMenuTargetAndIconVerified:true,normalRemovalPreservedSavedWorkAndRecovery:true,
    registrationAndShortcutRemoved:true,profileIsolated:true,systemNodeRemovedFromPath:true,nativeDestinationSelectionControlled:true,
    currentPrimaryDisplay:display,stages,savedFileHashes:Object.fromEntries(Object.entries(baseline).map(([f,h])=>[path.relative(output,f),h])),pageErrors:errors,
    cleanMachineAcceptance:false,manualSystemDialogAcceptance:false,publicSignaturesVerified:false,hardwareAccessed:false,customerFilesAccessed:false};
  await fs.writeFile(path.join(output,'upgrade-proof.json'),JSON.stringify(proof,null,2)+'\n');console.log(JSON.stringify({output,...proof}));
}catch(error){await fs.writeFile(path.join(output,'upgrade-failure.json'),JSON.stringify({checkedAt:new Date().toISOString(),stages,message:error.message,stack:error.stack},null,2)+'\n');throw error;}
finally{
  await close();
  if(installed){
    assert.equal((await uninstall()).code,0,'Test installation cleanup failed: '+output);
    await requireUnregistered();
    await restoreCacheAfterFailure();
  }
}
