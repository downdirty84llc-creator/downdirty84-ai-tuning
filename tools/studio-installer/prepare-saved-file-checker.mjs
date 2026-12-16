import {writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {validateSavedBaseline, savedFileDigest, checkSavedFiles} from './saved-file-checks.mjs';

export async function prepareSavedFileChecker(outputPath) {
  const script = `'use strict';
const validateSavedBaseline=${validateSavedBaseline.toString()};
const savedFileDigest=${savedFileDigest.toString()};
const checkSavedFiles=${checkSavedFiles.toString()};
const picker=document.getElementById('files'),baselinePicker=document.getElementById('baseline'),run=document.getElementById('run'),save=document.getElementById('save'),status=document.getElementById('status'),results=document.getElementById('results');
let report=null;
function clearResult(){report=null;save.disabled=true;results.textContent='';status.textContent='Ready to check the selected files.';}
picker.addEventListener('change',clearResult);baselinePicker.addEventListener('change',clearResult);
run.addEventListener('click',async()=>{
  clearResult();picker.disabled=true;baselinePicker.disabled=true;run.disabled=true;status.textContent='Reading local file bytes...';
  try{
    if(!globalThis.crypto?.subtle)throw new Error('This browser does not support local SHA-256.');
    const digest=bytes=>crypto.subtle.digest('SHA-256',bytes);
    let baseline=null,baselineSha256=null;
    if(baselinePicker.files.length){
      const file=baselinePicker.files[0];if(file.size<1||file.size>65536)throw new Error('The baseline report must be under 64 KiB.');
      const bytes=await file.arrayBuffer();if(bytes.byteLength!==file.size)throw new Error('Baseline size changed.');
      try{baseline=validateSavedBaseline(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)));}catch{throw new Error('Invalid baseline report. Select a complete baseline saved by this checker.');}
      baselineSha256=await savedFileDigest(bytes,digest);
    }
    report=await checkSavedFiles(picker.files,digest,baseline);
    if(baselineSha256)report.baselineReportSha256=baselineSha256;
    status.textContent=report.phase==='comparison'?(report.allFilesUnchanged?'All selected files are unchanged from the baseline.':'Files did not match the baseline. Read the results below.'):(report.allFilesRead?'Fingerprints recorded. This does not validate the file contents.':'Some files could not be read. This cannot be used as a baseline.');
    results.textContent=JSON.stringify(report,null,2);save.disabled=false;
  }catch(error){report=null;status.textContent=error.message||'Check could not finish.';}
  finally{picker.disabled=false;baselinePicker.disabled=false;run.disabled=false;}
});
save.addEventListener('click',()=>{
  if(!report)return;
  const url=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)+'\\n'],{type:'application/json'}));
  const link=document.createElement('a');link.href=url;link.download='DD84-saved-files-'+report.phase+'.json';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
});`.replace(/\r\n?/g, '\n');
  const cspHash = createHash('sha256').update(script).digest('base64');
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'sha256-${cspHash}'; style-src 'unsafe-inline'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">
<title>DD84 saved-file checker</title><style>
body{margin:0;background:#0b100c;color:#edf5e7;font:18px/1.5 system-ui,sans-serif}main{max-width:900px;margin:auto;padding:28px}h1{color:#b4e600}p,pre{overflow-wrap:anywhere}pre{white-space:pre-wrap;font-size:14px}button,input{font:inherit;padding:12px;max-width:100%;box-sizing:border-box}button{background:#b4e600;color:#132000;border:0;border-radius:8px}button:disabled{opacity:.5}label{display:block;font-weight:bold;margin-top:22px}:focus-visible{outline:3px solid #e5ff8b;outline-offset:4px}#status{font-weight:bold}
</style></head><body><main><h1>DD84 saved-file checker</h1>
<p>Record fingerprints before reinstalling or removing Studio. Afterward, select the saved baseline report and the same files to check that their bytes are unchanged.</p>
<p>Use disposable synthetic acceptance files. Files stay on this computer; network connections are blocked. The report includes filenames, byte counts and SHA-256 hashes, without file contents or full paths. Keep the baseline report separate from the files being tested.</p>
<label for="baseline">Previous baseline report (optional)</label><input id="baseline" type="file" accept=".json">
<label for="files">Saved JSON or CSV files (1–16 files, up to 32 MiB each and 128 MiB total)</label><input id="files" type="file" accept=".json,.csv" multiple>
<p><button id="run" type="button">Check selected files</button></p><p id="status" role="status" aria-live="polite">Select saved files. Leave the baseline empty to record their fingerprints.</p>
<button id="save" type="button" disabled>Save check report</button><pre id="results"></pre>
<p>A matching hash proves byte preservation against the selected baseline, not calibration correctness or final-release readiness. The baseline itself must be kept through a trusted test process. Saved timestamps use this computer's clock.</p>
<noscript>JavaScript is required for local file hashing.</noscript></main><script>${script}</script></body></html>\n`;
  await writeFile(outputPath, html, {flag: 'wx'});
  return {output: resolve(outputPath), checkerSha256: createHash('sha256').update(html).digest('hex')};
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.length !== 3) throw new Error('Usage: node prepare-saved-file-checker.mjs <new-checker.html>');
  console.log(JSON.stringify(await prepareSavedFileChecker(resolve(process.argv[2]))));
}
