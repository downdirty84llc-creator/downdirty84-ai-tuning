import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash,webcrypto} from 'node:crypto';
import {mkdtemp,writeFile,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve,dirname,basename} from 'node:path';
import {Script} from 'node:vm';
import {pathToFileURL} from 'node:url';
import {acceptanceSpec,checkSelectedArtifacts} from './acceptance-checks.mjs';
import {prepareAcceptanceChecker} from './prepare-acceptance-checker.mjs';
const hash=data=>createHash('sha256').update(data).digest('hex');
const prefix='DD84-Calibration-Studio-0.38.2-Windows-x64-preview';
const names=[prefix+'.zip',prefix+'-Setup.exe'];
const manifest={version:'0.38.2',appId:'com.downdirty84llc.calibrationstudio',releaseStatus:'unsigned-preview',unsignedPreview:true,artifacts:names.map(name=>({name,bytes:4,sha256:hash('test')}))};
const spec=acceptanceSpec(manifest,hash(JSON.stringify(manifest)));
const files=()=>names.map(name=>new File(['test'],name));
const check=selected=>checkSelectedArtifacts(spec,selected,bytes=>webcrypto.subtle.digest('SHA-256',bytes));

test('matching files produce a scoped report without file paths',async()=>{
  const result=await check(files());assert.equal(result.allArtifactsMatched,true);
  assert.equal(result.manifestSha256,spec.manifestSha256);assert.match(result.scope,/no publisher/);
  assert(result.results.every(r=>r.actualSha256===hash('test')));
});
test('same-length altered content fails hash verification',async()=>{
  const result=await check([new File(['best'],names[0]),files()[1]]);
  assert.equal(result.allArtifactsMatched,false);assert.equal(result.results[0].status,'hash-mismatch');
});
test('missing, duplicate and unexpected files cannot pass',async()=>{
  for(const selection of [[],[files()[0]],[...files(),files()[0]],[...files(),new File(['test'],'other.zip')]])assert.equal((await check(selection)).allArtifactsMatched,false);
});
test('size mismatch avoids reading the file and failed reads fail closed',async()=>{
  const bad={name:names[0],size:5,arrayBuffer(){throw new Error('must not read');}};
  assert.equal((await check([bad,files()[1]])).results[0].status,'size-mismatch');
  bad.size=4;assert.equal((await check([bad,files()[1]])).results[0].status,'read-or-hash-failed');
  bad.arrayBuffer=async()=>new ArrayBuffer(3);assert.equal((await check([bad,files()[1]])).results[0].status,'size-mismatch');
});
test('digest failure cannot produce a match',async()=>{
  const result=await checkSelectedArtifacts(spec,files(),()=>{throw new Error('unavailable');});
  assert.equal(result.allArtifactsMatched,false);assert(result.results.every(r=>r.status==='read-or-hash-failed'));
});
test('reject ambiguous, oversized, malformed and injected manifest values',()=>{
  for(const change of [{version:'</script>'},{unsignedPreview:false},{releaseStatus:'final'},
    {artifacts:[manifest.artifacts[0],manifest.artifacts[0]]},{artifacts:[...manifest.artifacts,{name:'extra'}]},
    {artifacts:manifest.artifacts.map(a=>({...a,bytes:536870913}))},
    {artifacts:manifest.artifacts.map(a=>({...a,sha256:'invalid'}))},
    {artifacts:manifest.artifacts.map(a=>({...a,name:'../'+a.name}))}])assert.throws(()=>acceptanceSpec({...manifest,...change},hash('manifest')));
});
test('signed manifests retain their label but require separate signature checks',()=>{
  const signed={...manifest,unsignedPreview:false,releaseStatus:'signed-preview',artifacts:manifest.artifacts.map(a=>({...a,name:a.name.replace('-preview','-signed-preview')}))};
  assert.equal(acceptanceSpec(signed,hash('manifest')).releaseStatus,'signed-preview');
});
test('generator verifies real bytes, refuses overwrite and pins an offline script',async()=>{
  const dir=await mkdtemp(join(tmpdir(),'dd84-checker-'));
  try {
    const source=join(dir,'manifest.json'),out=join(dir,'check.html');
    await writeFile(source,JSON.stringify(manifest));for(const name of names)await writeFile(join(dir,name),'test');
    const result=await prepareAcceptanceChecker(source,out),html=await readFile(out,'utf8');
    assert.equal(result.checkerSha256,hash(html));
    const script=html.match(/<script>([\s\S]*)<\/script>/)[1];
    new Script(script); // Check the actual serialized browser script without running UI.
    assert(html.includes("script-src 'sha256-"+createHash('sha256').update(script).digest('base64')+"'"));
    assert(html.includes("connect-src 'none'"));assert(!html.includes('src="http'));
    await assert.rejects(prepareAcceptanceChecker(source,out),{code:'EEXIST'});
    await writeFile(join(dir,names[0]),'best');
    await assert.rejects(prepareAcceptanceChecker(source,join(dir,'tampered.html')),/does not match/);
  } finally {
    assert.equal(dirname(resolve(dir)),resolve(tmpdir()));
    assert(basename(dir).startsWith('dd84-checker-'));
    await rm(dir,{recursive:true,force:true});
  }
});

test('Windows CRLF source checkouts retain browser-valid CSP hashes',async()=>{
  const dir=await mkdtemp(join(tmpdir(),'dd84-checker-'));
  try {
    for(const name of ['acceptance-checks.mjs','prepare-acceptance-checker.mjs']){
      const source=await readFile(new URL(name,import.meta.url),'utf8');
      await writeFile(join(dir,name),source.replace(/\r\n?/g,'\n').replaceAll('\n','\r\n'));
    }
    const windowsModule=await import(pathToFileURL(join(dir,'prepare-acceptance-checker.mjs')).href);
    const source=join(dir,'manifest.json'),out=join(dir,'windows.html');
    await writeFile(source,JSON.stringify(manifest));for(const name of names)await writeFile(join(dir,name),'test');
    await windowsModule.prepareAcceptanceChecker(source,out);
    const html=await readFile(out,'utf8'),script=html.match(/<script>([\s\S]*)<\/script>/)[1];
    assert(!script.includes('\r'));
    const browserHash=createHash('sha256').update(script.replace(/\r\n?/g,'\n')).digest('base64');
    assert(html.includes("script-src 'sha256-"+browserHash+"'"));
  } finally {
    assert.equal(dirname(resolve(dir)),resolve(tmpdir()));
    assert(basename(dir).startsWith('dd84-checker-'));
    await rm(dir,{recursive:true,force:true});
  }
});
