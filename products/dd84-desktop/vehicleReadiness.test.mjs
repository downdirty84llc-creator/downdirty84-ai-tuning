import {test} from 'node:test';
import assert from 'node:assert/strict';
import {blankIntake,silverado2020Intake,transmissions,assessIntake,intakeReport,readIntake,supportSummary,controllers,checkLabels,MAX_INTAKE_BYTES,boardFailureHelp} from './vehicleReadiness.mjs';
import saving from './saveFile.cjs';

test('year never implies a controller, security platform or unlock',()=>{
  const a=assessIntake({...blankIntake(),year:'2022',model:'Silverado',engine:'5.3L'});
  assert.equal(a.route,null);assert(a.missing.includes('Exact controller'));assert.equal(a.vehicleUnlock,false);
});
test('board failures provide scoped recovery steps without suggesting vehicle access',()=>{
  assert.match(boardFailureHelp('Board disconnected.'),/USB test does not verify/);
  assert.match(boardFailureHelp('DD84 handshake timed out.'),/Close S32/);
  assert.match(boardFailureHelp('Unsupported DD84 board identity or capabilities.'),/matching DD84 Bench/);
  assert.match(boardFailureHelp('No board'),/USB data cable/);
});
test('E90 routes distinguish Global A and B and reject module conflicts',()=>{
  const c={...blankIntake(),controller:'E90',module:'ECM'};
  const a=assessIntake({...c,platform:'GLOBAL_A'}),b=assessIntake({...c,platform:'GLOBAL_B'});
  assert.notEqual(a.route.url,b.route.url);assert.equal(assessIntake(c).route,null);
  assert.equal(assessIntake({...c,platform:'GLOBAL_B',module:'TCM'}).route,null);
});
test('all controller/platform combinations remain unable to read, unlock or write',()=>{
  for(const controller of controllers)for(const platform of ['UNKNOWN','GLOBAL_A','GLOBAL_B'])for(const module of ['UNKNOWN','ECM','TCM'])for(const transmission of transmissions){
    const c={...blankIntake(),year:'2026',model:'Reported model',engine:'Reported engine',partNumber:'123',softwareId:'456',controller,platform,module,transmission,service:'REPORTED_DONE',
      checks:Object.fromEntries(Object.keys(checkLabels).map(k=>[k,'REPORTED']))};
    const a=assessIntake(c);assert.equal(a.vehicleRead,false);assert.equal(a.vehicleWrite,false);assert.equal(a.vehicleUnlock,false);
    assert.equal(a.status,'DD84_VEHICLE_ACCESS_UNAVAILABLE');
  }
});

test('Silverado presets separate modules without inferring installed identities',()=>{
  const engine=silverado2020Intake('ECM'),trans=silverado2020Intake('TCM');
  assert.equal(engine.year,'2020');assert.equal(engine.engine,'5.3L');
  for(const c of [engine,trans]){
    assert.equal(c.controller,'UNKNOWN');assert.equal(c.platform,'UNKNOWN');assert.equal(c.transmission,'UNKNOWN');
    assert.equal(assessIntake(c).route,null);assert(assessIntake(c).vehicleGuidance.some(v=>v.includes('L82 or L84')));
  }
  engine.checks.identity='REPORTED';assert.equal(trans.checks.identity,'UNKNOWN');
  assert.throws(()=>silverado2020Intake('BOTH'));
});

test('old V1 intakes reopen with unknown transmission and reject invented transmissions',()=>{
  const old=blankIntake();delete old.transmission;
  assert.equal(readIntake(JSON.stringify(old)).transmission,'UNKNOWN');
  for(const transmission of [null,'MANUAL_99',{},true])assert.throws(()=>readIntake(JSON.stringify({...old,transmission})));
});

test('T93 six-speed mismatch withholds provider route and matching selections remain unverified',()=>{
  const c={...silverado2020Intake('TCM'),controller:'T93',platform:'GLOBAL_A'};
  const mismatch=assessIntake({...c,transmission:'AUTO_6'});
  assert.equal(mismatch.route,null);assert(mismatch.missing.some(v=>v.includes('6-speed conflicts')));
  for(const transmission of ['AUTO_8','AUTO_10']){
    const a=assessIntake({...c,transmission});assert.match(a.route.note,/free OBD-based/);
    assert.equal(a.vehicleUnlock,false);assert.equal(a.route.status,'PROVIDER_REVIEW_REQUIRED');
    const saved=readIntake(JSON.stringify(intakeReport({...c,transmission})));assert.equal(saved.transmission,transmission);
  }
});

test('T87A and T93 current provider guidance does not imply a required send-in purchase',()=>{
  const c={...blankIntake(),module:'TCM',platform:'GLOBAL_A'};
  const a=assessIntake({...c,controller:'T87A'}),b=assessIntake({...c,controller:'T93'});
  assert.match(a.route.url,/updates-support-for-gm-t87a/);assert.match(a.route.note,/instead of a send-in/);
  assert.match(b.route.url,/gm-t93-tcm-services/);assert.match(b.route.note,/replacement TCM is optional/);
  assert(!assessIntake({...c,controller:'T93',platform:'GLOBAL_B'}).route.note.includes('free OBD-based'));
});
test('imported permissions and external URLs cannot override recomputed decisions',()=>{
  const value={...intakeReport(blankIntake()),vehicleUnlock:true,assessment:{vehicleWrite:true,route:{url:'javascript:alert(1)'}},vin:'private'};
  const c=readIntake(JSON.stringify(value));assert.deepEqual(c,blankIntake());assert.equal(assessIntake(c).route,null);
});
test('support export removes every free text field and extra sensitive data',()=>{
  const c={...blankIntake(),model:'PRIVATE VIN',engine:'PRIVATE NAME',partNumber:'SECRET',softwareId:'SECRET',path:'C:/secret',serial:'SECRET'};
  const s=supportSummary(c);assert(!JSON.stringify(s).match(/PRIVATE|SECRET|secret/));
  assert.equal(s.scope,'MANUAL_INTAKE_NOT_DEVICE_TELEMETRY');
  assert.doesNotThrow(()=>saving.validateRequest({filename:'DD84-device-support-summary.json',text:JSON.stringify(s)}));
  assert.doesNotThrow(()=>saving.validateRequest({filename:'DD84-vehicle-intake.json',text:JSON.stringify(intakeReport(c))}));
});
test('bounded intake import rejects malformed data and forged check states',()=>{
  for(const bad of ['null','{}','[1]',JSON.stringify({...blankIntake(),year:'202X'}),JSON.stringify({...blankIntake(),checks:{ownership:true}}),' '.repeat(MAX_INTAKE_BYTES+1)])assert.throws(()=>readIntake(bad));
  assert.throws(()=>assessIntake({...blankIntake(),model:'x'.repeat(121)}));
  assert.throws(()=>assessIntake({...blankIntake(),controller:'__proto__'}));
  assert.deepEqual(readIntake(JSON.stringify(intakeReport(blankIntake()))),blankIntake());
});
