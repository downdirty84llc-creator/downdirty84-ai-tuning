import {blankIntake,silverado2020Intake,controllers,checkLabels,assessIntake,intakeReport,supportSummary,readIntake,MAX_INTAKE_BYTES} from './vehicleReadiness.mjs';
import {saveJson} from './saveFileUI.mjs';

const section=document.createElement('section');
section.id='vehicle-readiness';
section.setAttribute('aria-labelledby','vehicle-title');
section.innerHTML=`<p class="eyebrow">CUSTOMER SETUP</p><h2 id="vehicle-title" tabindex="-1">Plan your GM vehicle support</h2>
  <p>Start here before buying hardware or a controller service. A model year alone does not establish compatibility. Prepare one intake per engine or transmission controller.</p>
  <p class="notice"><strong>Current DD84 board: USB bench only.</strong> Vehicle reading, unlocking and flashing are unavailable. This form does not connect to a vehicle or authorize writing.</p>
  <details><summary>Start a 2020 Silverado 1500 5.3L intake</summary><p>Prepare both modules separately. These shortcuts fill only the vehicle description and selected module; controller, transmission and platform stay unconfirmed.</p><button id="vehicle-silverado-ecm">Start engine intake</button><button id="vehicle-silverado-tcm">Start transmission intake</button></details>
  <fieldset><legend>1. Identify the vehicle and controller</legend>
    <p>Use the controller label and an existing diagnostic report. Leave unknown information blank. Do not enter a VIN, customer name or address.</p>
    <label>Model year <input id="vehicle-year" inputmode="numeric" maxlength="4" placeholder="2020"></label>
    <label>GM model <input id="vehicle-model" maxlength="120" placeholder="Example: Chevrolet Silverado 1500"></label>
    <label>Engine / RPO <input id="vehicle-engine" maxlength="80" placeholder="Example: 5.3L L84"></label>
    <label>Reported transmission <select id="vehicle-transmission"><option value="UNKNOWN">Not identified</option><option value="AUTO_6">6-speed automatic</option><option value="AUTO_8">8-speed automatic</option><option value="AUTO_10">10-speed automatic</option><option value="OTHER">Other / not listed</option></select></label>
    <label>Module <select id="vehicle-module"><option value="UNKNOWN">Not identified</option><option value="ECM">Engine controller (ECM)</option><option value="TCM">Transmission controller (TCM)</option></select></label>
    <label>Security platform <select id="vehicle-platform"><option value="UNKNOWN">Not identified</option><option value="GLOBAL_A">Global A / non-Global B</option><option value="GLOBAL_B">Global B</option></select></label>
    <label>Controller family <select id="vehicle-controller"></select></label>
    <label>Controller part number <input id="vehicle-partNumber" maxlength="80"></label>
    <label>Controller software / OS ID <input id="vehicle-softwareId" maxlength="80"></label>
  </fieldset>
  <fieldset><legend>2. Record what is known</legend>
    <p>These are your reports, not verified permissions. They never enable DD84 vehicle access.</p>
    <label>External controller service <select id="vehicle-service"><option value="UNKNOWN">Not known</option><option value="NOT_DONE">Not performed</option><option value="REPORTED_DONE">Reported completed — verification needed</option></select></label>
    <div id="vehicle-checks"></div>
  </fieldset>
  <fieldset><legend>3. Get a clear next step</legend>
    <label>What do you need help with? <select id="vehicle-symptom"><option value="NONE">Getting started on the USB bench</option><option value="NO_USB">Board not found over USB</option><option value="TIMEOUT">Connection test times out</option><option value="DISCONNECTED">Board disconnects</option><option value="FIRMWARE">Firmware or self-test compatibility</option><option value="VEHICLE_ACCESS">Unlocking or flashing a vehicle</option></select></label>
    <div id="vehicle-assessment" aria-live="polite"></div>
  </fieldset>
  <div class="vehicle-actions"><button id="vehicle-save">Save vehicle intake</button><button id="vehicle-support">Save privacy-limited support summary</button></div>
  <p>Intake includes the text you entered above. Support summary includes only the selected categories and check statuses; it excludes all typed text, identifiers, paths and tune/log files. Neither action sends anything to DD84.</p>
  <label>Reopen vehicle intake <input id="vehicle-open" type="file" accept=".json"></label>
  <div id="vehicle-replace" hidden role="group" aria-label="Replace intake confirmation"><p>Replace the unsaved vehicle intake?</p><button id="vehicle-keep">Keep current intake</button><button id="vehicle-replace-confirm">Replace intake</button></div>
  <p id="vehicle-status" role="status"></p>`;
document.getElementById('device-panels').prepend(section);
const $=id=>section.querySelector('#vehicle-'+id);
for(const value of controllers){const o=document.createElement('option');o.value=value;o.textContent=value==='UNKNOWN'?'Not identified':value==='OTHER'?'Other / not listed':value;$('controller').append(o);}
for(const [key,label] of Object.entries(checkLabels)){
  const l=document.createElement('label');l.textContent=label;
  const s=document.createElement('select');s.id='vehicle-check-'+key;
  for(const [value,text] of [['UNKNOWN','Not known'],['NEEDED','Still needed'],['REPORTED','Reported complete — not verified']]){const o=document.createElement('option');o.value=value;o.textContent=text;s.append(o);}
  l.append(s);$('checks').append(l);
}
let dirty=false,generation=0,pending=null;
const fields=['year','model','engine','module','platform','controller','partNumber','softwareId','transmission','service','symptom'];
const input=()=>({...blankIntake(),...Object.fromEntries(fields.map(k=>[k,$(k).value])),checks:Object.fromEntries(Object.keys(checkLabels).map(k=>[k,$('check-'+k).value]))});
const status=text=>$('status').textContent=text;
function paragraph(root,text,tag='p'){const node=document.createElement(tag);node.textContent=text;root.append(node);return node;}
function list(root,title,items){paragraph(root,title,'h3');const ul=document.createElement('ul');for(const text of items)paragraph(ul,text,'li');root.append(ul);}
function render(){
  const root=$('assessment');root.replaceChildren();
  try{
    const a=assessIntake(input());paragraph(root,a.message);
    if(a.vehicleGuidance.length)list(root,'2020 Silverado development target',a.vehicleGuidance);
    list(root,'Connection help',a.connectionSteps);
    list(root,'Information still needed',a.missing.length?a.missing:['Identity details entered; DD84 has not verified them against a vehicle.']);
    paragraph(root,a.route?`Candidate external route: ${a.route.provider} — ${a.route.title}`:'External service route: not identified','h3');
    paragraph(root,a.routeNote);paragraph(root,`Sources reviewed ${a.researchDate}. Requirements may change. This is not a live vehicle support lookup.`);
    if(a.route){paragraph(root,a.route.note);const label=document.createElement('label');label.textContent='Provider reference — copy into your browser';const url=document.createElement('input');url.readOnly=true;url.value=a.route.url;label.append(url);root.append(label);}
    paragraph(root,a.serviceNote);paragraph(root,`${a.reportedChecks.length} of ${Object.keys(checkLabels).length} preparation checks reported complete. None are machine-verified.`);
    list(root,'Before any vehicle-writing release',a.nextSteps);
  }catch(e){paragraph(root,e.message);}
}
function adopt(value,changed=false){for(const key of fields)$(key).value=value[key];for(const key of Object.keys(checkLabels))$('check-'+key).value=value.checks[key];dirty=changed;generation++;render();}
function clearPending(){pending=null;$('replace').hidden=true;}
for(const module of ['ECM','TCM'])$('silverado-'+module.toLowerCase()).onclick=()=>{
  const value=silverado2020Intake(module);generation++;clearPending();
  if(dirty){pending={value,changed:true};$('replace').hidden=false;$('keep').focus();return;}
  adopt(value,true);status('New Silverado intake. Save this module separately before starting the other module.');
};
for(const el of section.querySelectorAll('fieldset input,fieldset select'))el.addEventListener('input',()=>{dirty=true;generation++;clearPending();render();status('Intake changed. Save to keep these details.');});
$('save').onclick=async()=>{try{const revision=generation;const report=intakeReport(input());const suffix=report.module==='UNKNOWN'?'':'-'+report.module;const result=await saveJson(report,'DD84-vehicle-intake'+suffix+'.json',status);if(result.status==='saved'&&revision===generation)dirty=false;}catch(e){status(e.message);}};
$('support').onclick=async()=>{try{await saveJson(supportSummary(input()),'DD84-device-support-summary.json',status);}catch(e){status(e.message);}};
$('open').onchange=async e=>{
  const file=e.target.files[0];e.target.value='';if(!file)return;
  const revision=++generation;clearPending();
  try{
    if(file.size>MAX_INTAKE_BYTES)throw Error('Vehicle intake must be no larger than 32 KiB.');
    const value=readIntake(await file.text());if(revision!==generation)return;
    if(dirty){pending={value,changed:false};$('replace').hidden=false;$('keep').focus();return;}
    adopt(value);status('Intake opened. Routes recalculated; all entries remain operator reports.');
  }catch(error){if(revision===generation)status('Could not open intake. '+error.message+' Current details kept.');}
};
$('keep').onclick=()=>{clearPending();status('Current intake kept.');$('open').focus();};
$('replace-confirm').onclick=()=>{if(!pending)return;const {value,changed}=pending;clearPending();adopt(value,changed);status(changed?'New Silverado intake. Save this module separately.':'Intake opened. Routes recalculated; no vehicle permissions granted.');$('open').focus();};
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue='';}});
render();
