// Planning only. No transport, security access, ECU commands or write permission.
export const RESEARCH_DATE = '2026-12-02';
export const FORMAT = 'DD84_VEHICLE_INTAKE_V1';
export const MAX_INTAKE_BYTES = 32 * 1024;
export const controllers = Object.freeze(['UNKNOWN','E90','E93','E99','E01','E41','E42','E46','E66','E68','T87A','T93','T46','OTHER']);
const hpt = 'https://www.hptuners.com/';
const routes = Object.freeze([
  {platform:'GLOBAL_A', controllers:['E90','E93'], module:'ECM', title:'Non-Global B E90/E93 service', url:hpt+'product/gm-e90-e93-ecm-services/'},
  {platform:'GLOBAL_B', controllers:['E90','E93'], module:'ECM', title:'Global B E90/E93 service', url:hpt+'product/gm-e90-e93-ecm-service-global-b/'},
  {platform:'GLOBAL_B', controllers:['E99','E01','E42','E66','E68'], module:'ECM', title:'Global B controller services', url:hpt+'gmglobalb/'},
  {platform:'GLOBAL_B', controllers:['T93','T46'], module:'TCM', title:'Global B transmission services', url:hpt+'gmglobalb/'},
  {platform:'GLOBAL_A', controllers:['E41','E46'], module:'ECM', title:'GM module service requirements', url:'https://support.hptuners.com/support/solutions/articles/153000064251-does-my-vehicle-modules-require-tcm-pcm-service-'},
  {platform:'GLOBAL_A', controllers:['T87A'], module:'TCM', title:'T87A OBD-based provider support', url:hpt+'articles/hp-tuners-updates-support-for-gm-t87a-tcm/', note:'HP Tuners announced OBD-based support instead of a send-in upgrade. Its interface, software and controller licensing are still required.'},
  {platform:'GLOBAL_A', controllers:['T93'], module:'TCM', title:'Non-Global B T93 OBD-based provider upgrade', url:hpt+'product/gm-t93-tcm-services/', note:'HP Tuners documents a free OBD-based upgrade for supported stock non-Global B T93 controllers. Tuning licenses and compatible provider equipment remain separate; purchasing a replacement TCM is optional.'}
]);
export const checkLabels = Object.freeze({
  ownership:'Owner permission for this vehicle',
  identity:'Controller label, part number and software identity captured',
  backup:'Original full calibration backup and recovery instructions available',
  power:'Controller-specific power and connection requirements reviewed',
  licensing:'Provider hardware, software, licenses and total cost confirmed',
  recovery:'Controller-specific interrupted-write recovery demonstrated on a bench'
});
const choices = {module:['UNKNOWN','ECM','TCM'], platform:['UNKNOWN','GLOBAL_A','GLOBAL_B'],
  controller:controllers, service:['UNKNOWN','NOT_DONE','REPORTED_DONE'],
  symptom:['NONE','NO_USB','TIMEOUT','DISCONNECTED','FIRMWARE','VEHICLE_ACCESS']};
export const transmissions = Object.freeze(['UNKNOWN','AUTO_6','AUTO_8','AUTO_10','OTHER']);
export function blankIntake() {
  return {format:FORMAT,year:'',model:'',engine:'',module:'UNKNOWN',platform:'UNKNOWN',controller:'UNKNOWN',
    partNumber:'',softwareId:'',transmission:'UNKNOWN',service:'UNKNOWN',symptom:'NONE',
    checks:Object.fromEntries(Object.keys(checkLabels).map(key=>[key,'UNKNOWN']))};
}
export function silverado2020Intake(module) {
  if(!['ECM','TCM'].includes(module))throw Error('Choose engine or transmission intake.');
  return {...blankIntake(),year:'2020',model:'Chevrolet Silverado 1500',engine:'5.3L',module,symptom:'VEHICLE_ACCESS'};
}
function vehicleGuidance(c) {
  if(c.year!=='2020'||!/\bsilverado\s+1500\b/i.test(c.model)||!/(?:^|\s)5\.3\s*l\b/i.test(c.engine))return [];
  return [
    '2020 Silverado 1500 5.3L target: prepare and save separate ECM and TCM intakes. An engine result does not establish transmission support.',
    'Confirm the engine RPO (L82 or L84), transmission RPO/speed count and both controller identities from the vehicle records. Trim and model year are clues, not identification.',
    'For an original L84-equipped truck, HP Tuners lists a non-Global B E90 engine service. Confirm the actual ECM family, service number and OS before selecting that route. Do not apply it automatically to L82.',
    c.transmission==='UNKNOWN'?'Transmission is not identified. Confirm whether it is the 6-, 8- or 10-speed configuration.':c.transmission==='AUTO_6'?'Reported 6-speed: do not apply an 8/10-speed T93 route. Identify the actual TCM first.':c.transmission==='OTHER'?'Reported other transmission: this target needs a separate hardware review.':'Reported 8/10-speed: a non-Global B T93 is a candidate only. Confirm the TCM family before using its provider reference.',
    'The DD84 prototype still has no vehicle read, unlock or write capability. External provider support is not DD84 support.'
  ];
}
export function normalizeIntake(value) {
  if(!value||value.format!==FORMAT)throw Error('Choose a DD84 vehicle intake JSON file.');
  const result=blankIntake();
  for(const [key,max] of Object.entries({year:4,model:120,engine:80,partNumber:80,softwareId:80})) {
    if(typeof value[key]!=='string'||value[key].length>max||/[\u0000-\u001f\u007f]/.test(value[key]))throw Error(`Invalid ${key} in vehicle intake.`);
    result[key]=value[key].trim();
  }
  if(result.year&&!/^(19|20)\d{2}$/.test(result.year))throw Error('Use a four-digit model year.');
  for(const [key,allowed] of Object.entries(choices)) {
    if(!allowed.includes(value[key]))throw Error(`Invalid ${key} selection.`);
    result[key]=value[key];
  }
  // Older V1 intakes omitted transmission. Explicit invalid values are rejected.
  result.transmission=value.transmission===undefined?'UNKNOWN':value.transmission;
  if(!transmissions.includes(result.transmission))throw Error('Invalid transmission selection.');
  if(!value.checks||typeof value.checks!=='object')throw Error('Missing intake checks.');
  for(const key of Object.keys(checkLabels)) {
    if(!['UNKNOWN','NEEDED','REPORTED'].includes(value.checks[key]))throw Error(`Invalid ${key} check.`);
    result.checks[key]=value.checks[key];
  }
  return result; // Deliberate allowlist: imported claims/URLs/capabilities are discarded.
}
export function readIntake(text) {
  if(typeof text!=='string'||new TextEncoder().encode(text).length>MAX_INTAKE_BYTES)throw Error('Vehicle intake must be no larger than 32 KiB.');
  return normalizeIntake(JSON.parse(text));
}
export function connectionHelp(symptom) {
  const help={
    NONE:['Keep this prototype on the USB bench. Start with Find board, then Test DD84 board.'],
    NO_USB:['Use a known USB data cable at the board debug USB connector. A charge-only cable cannot carry data.', 'Check the NXP OpenSDA device in Windows Device Manager. Close other serial tools before retrying.'],
    TIMEOUT:['Close S32 terminal/debug sessions that hold the serial port. Reconnect the USB-only board and find it again.', 'Confirm DD84 Bench firmware is installed. Do not flash an unrelated firmware image.'],
    DISCONNECTED:['Check the cable and connector for looseness or damage. Repeat only the USB bench handshake after reconnecting.', 'A passed USB test does not verify the OBD power input, external CAN wiring or transceiver.'],
    FIRMWARE:['Record the board model and firmware version. Use only the matching DD84 Bench build.', 'Internal CAN loopback requires firmware with the can-loopback capability. It does not test a vehicle.'],
    VEHICLE_ACCESS:['This prototype cannot unlock, read or flash a vehicle. Keep it disconnected from the vehicle.', 'Complete controller intake below. Use the selected provider’s supported system for any separately arranged service.']
  };
  return [...(help[symptom]??help.NONE)];
}
export function boardFailureHelp(message='') {
  const symptom=/disconnect/i.test(message)?'DISCONNECTED':/timed out|busy|access denied|already running/i.test(message)?'TIMEOUT':/identity|capabilit|firmware|Bench 0\.2/i.test(message)?'FIRMWARE':'NO_USB';
  return connectionHelp(symptom).join(' ');
}
export function assessIntake(input) {
  const c=normalizeIntake(input), missing=[];
  for(const [key,label] of Object.entries({year:'Model year',model:'Vehicle model',engine:'Engine',partNumber:'Controller part number',softwareId:'Controller software/OS ID'}))if(!c[key])missing.push(label);
  for(const key of ['module','platform','controller'])if(c[key]==='UNKNOWN'||c[key]==='OTHER')missing.push(`Exact ${key}`);
  const conflict=c.controller!=='UNKNOWN'&&c.controller!=='OTHER'&&c.module!=='UNKNOWN'&&((c.controller.startsWith('T')?'TCM':'ECM')!==c.module);
  if(conflict)missing.push('Controller type conflicts with selected engine/transmission module');
  const transmissionConflict=c.module==='TCM'&&c.controller==='T93'&&c.transmission==='AUTO_6';
  if(transmissionConflict)missing.push('Reported 6-speed conflicts with the curated 8/10-speed T93 provider route');
  const route=!conflict&&!transmissionConflict&&routes.find(r=>r.platform===c.platform&&r.module===c.module&&r.controllers.includes(c.controller));
  return {
    status:'DD84_VEHICLE_ACCESS_UNAVAILABLE', vehicleRead:false, vehicleUnlock:false, vehicleWrite:false,
    researchDate:RESEARCH_DATE,
    message:'DD84 vehicle unlock and flashing are not implemented. This intake prepares a support review only.',
    missing,
    route:route?{title:route.title,url:route.url,note:route.note??'Confirm the exact controller and service conditions with the provider.',provider:'HP Tuners',status:'PROVIDER_REVIEW_REQUIRED'}:null,
    routeNote:route?'Candidate external service only. Confirm the exact vehicle, controller part number, software and current provider requirements before purchase. A provider upgrade or license does not enable DD84.':'No service route identified from these selections. Do not infer support from the year or connector.',
    reportedChecks:Object.keys(checkLabels).filter(key=>c.checks[key]==='REPORTED'),
    pendingChecks:Object.keys(checkLabels).filter(key=>c.checks[key]!=='REPORTED'),
    serviceNote:c.service==='REPORTED_DONE'?'Service completion is operator-reported and has not been verified by DD84.':'Controller service status remains unverified.',
    nextSteps:['Confirm engine and transmission modules separately; their services and licenses can differ.',
      'Obtain a provider quote covering the service, interface, software/licenses, shipping and vehicle downtime.',
      'DD84 engineering still needs a licensed/documented access method, validated definitions, protected hardware, signed packages and controller-specific recovery tests.'],
    connectionSteps:connectionHelp(c.symptom),vehicleGuidance:vehicleGuidance(c)
  };
}
export function intakeReport(input) {
  const c=normalizeIntake(input);
  return {...c,assessment:assessIntake(c)};
}
// Support summary contains only fixed selections. No arbitrary strings, customer
// notes, VIN, serial numbers, file paths, raw logs or calibration bytes can leak.
export function supportSummary(input) {
  const c=normalizeIntake(input);
  return {format:'DD84_DEVICE_SUPPORT_V1',researchDate:RESEARCH_DATE,scope:'MANUAL_INTAKE_NOT_DEVICE_TELEMETRY',
    module:c.module,platform:c.platform,controller:c.controller,transmission:c.transmission,service:c.service,symptom:c.symptom,
    checks:{...c.checks},vehicleRead:false,vehicleUnlock:false,vehicleWrite:false};
}
