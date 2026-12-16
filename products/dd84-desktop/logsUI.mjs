import {saveJson} from './saveFileUI.mjs';
import {segmentReport,reopenSegmentReport,MAX_SEGMENT_BYTES} from './segment.mjs';
import {renderTimeline} from './timelineUI.mjs';
import {measurementChecks,measurementCheckText} from './measurements.mjs';
import {MAX_LOG_BYTES,inspectLog,logReport,reopenLogReport,MAX_LOG_REPORT_BYTES} from './logs.mjs';
const $=id=>document.getElementById(id);let raw=null,name='',request=0,recordingTime=null;
let reviewDirty=false,segmentDirty=false,reviewRevision=0,segmentRevision=0;
function reviewChanged(){reviewRevision++;reviewDirty=true;}
const selections=new Map();let appliedSegment=null;
export function currentLogReviewInput(){
  if(raw===null)throw Error('Open a readable CSV in Recorded logs first.');
  const revision=request;
  return {raw,name,tuneSha256:$('log-tune').value.trim(),associationNote:$('log-association').value,
    selections:[...selections.values()].map(s=>({...s})),isCurrent:()=>revision===request};
}
function clearSegment(){segmentRevision++;segmentDirty=false;appliedSegment=null;$('log-segment-controls').disabled=true;$('log-segment-save').disabled=true;$('log-segment-note').value='';}
function renderSelections(checks,restored=[]){
  selections.clear();$('log-mapping').replaceChildren();
  for(const role of checks.candidates){
    const group=document.createElement('fieldset'),legend=document.createElement('legend'),label=document.createElement('label'),select=document.createElement('select'),noteLabel=document.createElement('label'),note=document.createElement('textarea');
    legend.textContent=role.role.replaceAll('_',' ');label.textContent='Channel for '+legend.textContent;select.id='map-'+role.role;label.htmlFor=select.id;select.add(new Option('Leave unselected',''));
    for(const c of role.candidates){const o=new Option(c.name+' ['+c.unit+'] — '+c.id+(c.flags.length?' — '+c.flags.join(', '):''),c.id);o.disabled=c.numericCount===0;select.add(o);}
    select.disabled=!role.candidates.some(c=>c.numericCount>0);noteLabel.textContent='Selection evidence for '+legend.textContent;note.id='evidence-'+role.role;noteLabel.htmlFor=note.id;note.maxLength=2000;note.rows=2;note.disabled=true;
    select.onchange=()=>{request++;reviewChanged();note.value='';note.disabled=!select.value;if(select.value)selections.set(role.role,{role:role.role,channelId:select.value,evidence:''});else selections.delete(role.role);};
    note.oninput=()=>{request++;reviewChanged();const s=selections.get(role.role);if(s)s.evidence=note.value;};
    const prior=restored.find(s=>s.role===role.role);if(prior){select.value=prior.channelId;note.value=prior.evidence;note.disabled=false;selections.set(prior.role,{role:prior.role,channelId:prior.channelId,evidence:prior.evidence});}
    group.append(legend,label,select,noteLabel,note);$('log-mapping').append(group);
  }
}

const status=t=>$('log-status').textContent=t;
$('log-open').onchange=async e=>{const file=e.target.files[0];e.target.value='';if(!file)return;const id=++request;reviewChanged();clearSegment();raw=null;name='';recordingTime=null;$('log-trace-range').disabled=true;$('log-trace-start').value='';$('log-trace-end').value='';$('log-trace-channel').replaceChildren(new Option('Choose a channel',''));$('log-trace-channel').disabled=true;renderTimeline(null,'');selections.clear();$('log-mapping').replaceChildren();$('log-save').disabled=true;$('log-results').textContent='';$('log-checks').textContent='';$('log-tune').value='';$('log-association').value='';try{if(file.size>MAX_LOG_BYTES)throw Error('Log export exceeds 16 MB.');const text=await file.text();if(id!==request)return;const r=inspectLog(text);raw=text;name=file.name;recordingTime=r.time;$('log-trace-range').disabled=false;$('log-trace-start').value=String(r.time.first);$('log-trace-end').value=String(r.time.last);for(const c of r.channels.slice(1).filter(c=>c.numericCount>0))$('log-trace-channel').add(new Option(c.name+' ['+(c.unit||'unit not supplied')+'] — '+c.id,c.id));$('log-trace-channel').disabled=false;renderSelections(measurementChecks(r));$('log-checks').textContent=measurementCheckText(measurementChecks(r));$('log-results').textContent=r.rowCount+' export rows · '+r.time.span.toFixed(3)+' seconds · '+r.channels.length+' channels\nDuplicate timestamps: '+r.time.duplicateTimes+'\n\n'+r.channels.map(c=>c.name+' ['+(c.unit||'unit not supplied')+'] — numeric: '+c.numericCount+', text: '+c.textCount+', missing: '+c.missingCount+', observed range: '+(c.min===null?'none':c.min+' to '+c.max)).join('\n');$('log-save').disabled=false;status('Imported locally. Blank cells remain missing. Observed ranges are not tuning recommendations; learning remains blocked.');}catch(error){if(id===request)status(error.message);}};
for(const id of ['log-tune','log-association'])$(id).oninput=()=>{request++;reviewChanged();};
$('log-save').onclick=async()=>{const id=++request,revision=reviewRevision;try{const report=await logReport(raw,name,$('log-tune').value.trim(),$('log-association').value,[...selections.values()]);if(id!==request)return;const result=await saveJson(report,'DD84-log-inspection.json',status);if(result.status==='saved'&&revision===reviewRevision)reviewDirty=false;}catch(error){if(id===request)status(error.message);}};
window.addEventListener('beforeunload',e=>{if(reviewDirty||segmentDirty){e.preventDefault();e.returnValue='';}});

$('log-review-open').onchange=async e=>{
  const file=e.target.files[0];e.target.value='';if(!file)return;
  if(raw===null){status('Open the original CSV before reopening its saved review.');return;}
  if(!confirm('Restore choices and notes from this saved review? Current choices and notes will be replaced only if its CSV fingerprint matches.'))return;
  const id=++request;try{
    if(file.size>MAX_LOG_REPORT_BYTES)throw Error('Saved log review exceeds 256 KB.');
    const saved=await file.text();if(id!==request)return;
    const result=await reopenLogReport(saved,raw,name);if(id!==request)return;
    renderSelections(result.measurementChecks,result.channelSelection.entries);
    $('log-tune').value=result.calibration.sha256??'';$('log-association').value=result.calibration.note;reviewRevision++;reviewDirty=false;
    status('Saved review restored after CSV fingerprint verification. Measurements and flags were recomputed. Notes remain operator statements; sensors and calibration identity are not authenticated.');
  }catch(error){if(id===request)status(error.message);}
};

function showTimeRange(){
  const start=$('log-trace-start'),end=$('log-trace-end');
  request++;clearSegment();
  const range={start:start.value.trim()?start.valueAsNumber:NaN,end:end.value.trim()?end.valueAsNumber:NaN};
  const result=renderTimeline(raw,$('log-trace-channel').value,range);
  if(result){appliedSegment={channelId:result.channel.id,range};$('log-segment-controls').disabled=false;}
}
$('log-trace-channel').onchange=showTimeRange;
$('log-trace-apply').onclick=showTimeRange;
// Clear the old chart as soon as bounds change, so it never appears to represent stale inputs.
for(const id of ['log-trace-start','log-trace-end'])$(id).oninput=()=>{request++;clearSegment();renderTimeline(null,'');$('log-trace-description').textContent='Select Show time range to update the view.';};
$('log-trace-full').onclick=()=>{if(!recordingTime)return;$('log-trace-start').value=String(recordingTime.first);$('log-trace-end').value=String(recordingTime.last);showTimeRange();};

$('log-segment-note').oninput=()=>{request++;segmentRevision++;segmentDirty=true;$('log-segment-save').disabled=!appliedSegment||!$('log-segment-note').value.trim();};
$('log-segment-save').onclick=async()=>{
  if(!appliedSegment){status('Apply a channel and time range before saving a segment.');return;}
  const id=++request,selection=appliedSegment,revision=segmentRevision;
  try{
    const result=await segmentReport(raw,name,selection.channelId,selection.range,$('log-segment-note').value);
    if(id!==request)return;
    const saved=await saveJson(result,'DD84-log-segment.json',status);
    if(saved.status==='saved'&&revision===segmentRevision)segmentDirty=false;
  }catch(error){if(id===request)status(error.message);}
};

$('log-segment-open').onchange=async e=>{
  const file=e.target.files[0];e.target.value='';if(!file)return;
  if(raw===null){status('Open the original CSV before reopening its saved segment.');return;}
  if(!confirm('Restore this segment channel, time range and note? The current segment view will be replaced only if its CSV fingerprint matches.'))return;
  const id=++request;
  try{
    if(file.size>MAX_SEGMENT_BYTES)throw Error('Saved segment exceeds 256 KB.');
    const saved=await file.text();if(id!==request)return;
    const result=await reopenSegmentReport(saved,raw,name);if(id!==request)return;
    $('log-trace-channel').value=result.timeline.channel.id;
    $('log-trace-start').value=String(result.range.start);$('log-trace-end').value=String(result.range.end);
    showTimeRange();$('log-segment-note').value=result.note;$('log-segment-save').disabled=false;segmentDirty=false;
    status('Segment restored after CSV fingerprint verification. Interval summaries were recomputed. The note remains an operator statement; full-log choices are unchanged.');
  }catch(error){if(id===request)status(error.message);}
};
