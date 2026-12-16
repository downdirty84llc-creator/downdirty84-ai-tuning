import {readFile,writeFile,lstat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve,dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {acceptanceSpec,checkSelectedArtifacts} from './acceptance-checks.mjs';

const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
export async function prepareAcceptanceChecker(manifestPath, outputPath) {
  const raw=await readFile(manifestPath),spec=acceptanceSpec(JSON.parse(raw),sha(raw));
  // Do not produce a checker for stale/tampered host artifacts. Never overwrite.
  for(const artifact of spec.artifacts){
    const file=join(dirname(manifestPath),artifact.name),stat=await lstat(file);
    if(!stat.isFile()||stat.isSymbolicLink()||stat.size!==artifact.bytes||sha(await readFile(file))!==artifact.sha256)
      throw new Error('Artifact does not match manifest: '+artifact.name);
  }
  const script=`'use strict';
const spec=${JSON.stringify(spec)};
const checkSelectedArtifacts=${checkSelectedArtifacts.toString()};
const picker=document.getElementById('files'),status=document.getElementById('status'),output=document.getElementById('results'),save=document.getElementById('save');
let report=null;
document.getElementById('candidate').textContent='Studio '+spec.version+' / '+spec.releaseStatus;
document.getElementById('manifest').textContent='Expected manifest SHA-256: '+spec.manifestSha256;
document.getElementById('expected').textContent=spec.artifacts.map(a=>a.name).join('\\n');
picker.addEventListener('change',async()=>{
  report=null;save.disabled=true;output.textContent='';
  if(!picker.files.length){status.textContent='Select both release files to begin.';return;}
  picker.disabled=true;status.textContent='Checking local file bytes...';
  try {
    if(!globalThis.crypto?.subtle)throw new Error('Web Crypto unavailable');
    report=await checkSelectedArtifacts(spec,picker.files,bytes=>crypto.subtle.digest('SHA-256',bytes));
    status.textContent=report.allArtifactsMatched?'Both release files match the expected manifest.':'Files did not match. Read the results below.';
    for(const row of report.results){const item=document.createElement('li');item.textContent=row.name+': '+row.status;const detail=document.createElement('pre');detail.textContent=JSON.stringify(row,null,2);item.append(detail);output.append(item);}
    save.disabled=false;
  }catch{status.textContent='Check could not finish. Use a browser with local Web Crypto support and select the files again.';}
  finally{picker.disabled=false;}
});
save.addEventListener('click',()=>{
  if(!report)return;
  const url=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)+'\\n'],{type:'application/json'}));
  const link=document.createElement('a');link.href=url;link.download='DD84-release-file-check-'+spec.version+'.json';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
});`.replace(/\r\n?/g,'\n'); // HTML parsing normalizes CRLF before CSP hashes scripts.
  const scriptHash=createHash('sha256').update(script).digest('base64');
  const html=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'sha256-${scriptHash}'; style-src 'unsafe-inline'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">
<title>DD84 release file checker</title><style>
body{margin:0;background:#0b100c;color:#edf5e7;font:18px/1.5 system-ui,sans-serif}main{max-width:960px;margin:auto;padding:28px}h1{color:#b4e600}p,pre{overflow-wrap:anywhere}pre{white-space:pre-wrap;font-size:14px}button,input{font:inherit;padding:12px;max-width:100%;box-sizing:border-box}button{background:#b4e600;color:#132000;border:0;border-radius:8px}button:disabled{opacity:.5}label{display:block;font-weight:bold;margin-top:28px}li{padding:12px 0;border-bottom:1px solid #394332}:focus-visible{outline:3px solid #e5ff8b;outline-offset:4px}#status{font-weight:bold}
</style></head><body><main>
<h1>DD84 release file checker</h1><p id="candidate"></p>
<p>Select the Setup installer and portable ZIP together. This page reads them locally and sends nothing over the network.</p>
<p>A match checks file integrity against the manifest embedded here. It does not authenticate the publisher, verify a Windows signature, or approve a final release. Obtain this checker through the trusted release-test channel.</p>
<pre id="expected"></pre><pre id="manifest"></pre>
<label for="files">Choose both release files</label><input id="files" type="file" multiple aria-describedby="status">
<p id="status" role="status" aria-live="polite">Select both release files to begin.</p>
<ul id="results"></ul><button id="save" type="button" disabled>Save verification report</button>
<noscript>JavaScript is required for local file hashing.</noscript>
</main><script>${script}</script></body></html>\n`;
  await writeFile(outputPath,html,{flag:'wx'});
  return {output:resolve(outputPath),version:spec.version,manifestSha256:spec.manifestSha256,checkerSha256:sha(html)};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  if(process.argv.length!==4)throw new Error('Usage: node prepare-acceptance-checker.mjs <distribution-manifest.json> <new-checker.html>');
  console.log(JSON.stringify(await prepareAcceptanceChecker(resolve(process.argv[2]),resolve(process.argv[3]))));
}
