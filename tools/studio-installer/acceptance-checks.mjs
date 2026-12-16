// Shared by Node tests and the generated offline browser checker. No I/O here.
export function acceptanceSpec(manifest, manifestSha256) {
  const fail=()=>{throw new Error('Invalid Studio distribution manifest');};
  if(!manifest || !/^\d+\.\d+\.\d+$/.test(manifest.version) ||
    manifest.appId!=='com.downdirty84llc.calibrationstudio' ||
    !/^[a-f0-9]{64}$/.test(manifestSha256))fail();
  const signed=manifest.releaseStatus==='signed-preview';
  if((!signed && manifest.releaseStatus!=='unsigned-preview') || manifest.unsignedPreview!==!signed)fail();
  const prefix=`DD84-Calibration-Studio-${manifest.version}-Windows-x64-${signed?'signed-':''}preview`;
  const names=[prefix+'.zip',prefix+'-Setup.exe'];
  if(!Array.isArray(manifest.artifacts)||manifest.artifacts.length!==2)fail();
  const artifacts=names.map(name=>{
    const matches=manifest.artifacts.filter(a=>a && a.name===name);
    if(matches.length!==1)fail();
    const a=matches[0];
    if(!Number.isSafeInteger(a.bytes)||a.bytes<1||a.bytes>536870912||!/^[a-f0-9]{64}$/.test(a.sha256))fail();
    return {name,bytes:a.bytes,sha256:a.sha256};
  });
  return {version:manifest.version,releaseStatus:manifest.releaseStatus,manifestSha256,artifacts};
}

export async function checkSelectedArtifacts(spec, selected, digest) {
  const files=Array.from(selected),results=[];
  // Exact names identify the candidate; duplicates and extra files are never ignored.
  for(const expected of spec.artifacts){
    const matches=files.filter(f=>f.name===expected.name);
    const result={name:expected.name,expectedBytes:expected.bytes,expectedSha256:expected.sha256};
    if(matches.length!==1)result.status=matches.length?'duplicate':'missing';
    else {
      const file=matches[0];result.actualBytes=file.size;
      if(file.size!==expected.bytes)result.status='size-mismatch';
      else try {
        const bytes=await file.arrayBuffer();
        if(bytes.byteLength!==expected.bytes)result.status='size-mismatch';
        else {
          result.actualSha256=Array.from(new Uint8Array(await digest(bytes)),b=>b.toString(16).padStart(2,'0')).join('');
          result.status=result.actualSha256===expected.sha256?'matched':'hash-mismatch';
        }
      } catch {result.status='read-or-hash-failed';}
    }
    results.push(result);
  }
  for(const file of files)if(!spec.artifacts.some(a=>a.name===file.name))results.push({name:file.name,status:'unexpected-file'});
  return {
    format:'DD84_RELEASE_FILE_CHECK_V1',version:spec.version,releaseStatus:spec.releaseStatus,
    manifestSha256:spec.manifestSha256,observedAt:new Date().toISOString(),
    scope:'Selected file bytes only; no publisher, Authenticode, installed payload or release acceptance verification.',
    allArtifactsMatched:results.length===spec.artifacts.length&&results.every(r=>r.status==='matched'),results
  };
}
