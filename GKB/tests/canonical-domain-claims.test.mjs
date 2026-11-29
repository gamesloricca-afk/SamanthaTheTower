import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const require=createRequire(path.join(root,'runtime/package.json'));
const Ajv2020=require('ajv/dist/2020.js').default;
const schema=JSON.parse(fs.readFileSync(path.join(root,'schema/claim.schema.json'),'utf8'));
const registry=JSON.parse(fs.readFileSync(path.join(root,'domains/canonical-domain-registry.json'),'utf8'));
const ajv=new Ajv2020({allErrors:true,strict:true,validateFormats:true});
ajv.addFormat('date',{
  type:'string',
  validate(value){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
    const date=new Date(value+'T00:00:00.000Z');
    return !Number.isNaN(date.getTime())&&date.toISOString().slice(0,10)===value;
  }
});
const validate=ajv.compile(schema);
const domainIds=new Set(registry.domains.map(item=>item.domainId));
const domainsRoot=path.join(root,'domains');
const files=[];
function walk(directory){
  for(const entry of fs.readdirSync(directory,{withFileTypes:true})){
    const full=path.join(directory,entry.name);
    if(entry.isDirectory())walk(full);
    else if(entry.isFile()&&entry.name.endsWith('.json')&&full.includes(path.sep+'claims'+path.sep))files.push(full);
  }
}
walk(domainsRoot);
assert.ok(files.length>0,'at least one canonical claim record must exist');
const ids=new Set();
for(const file of files){
  const record=JSON.parse(fs.readFileSync(file,'utf8'));
  assert.equal(validate(record),true,JSON.stringify({file,errors:validate.errors}));
  assert.ok(domainIds.has(record.domain),'claim domain must exist in canonical domain registry: '+record.domain);
  const relative=path.relative(domainsRoot,file).split(path.sep);
  assert.equal(relative[0],record.domain,'claim must be stored under its registered domain directory');
  assert.equal(relative[1],'claims','canonical records must be stored in a claims directory');
  assert.ok(!ids.has(record.claimId),'duplicate canonical claimId: '+record.claimId);
  ids.add(record.claimId);
}
const enemies=files.filter(file=>path.relative(domainsRoot,file).split(path.sep)[0]==='enemies');
assert.ok(enemies.length>=1,'Enemies example domain must contain at least one canonical record');
const records=files.map(file=>JSON.parse(fs.readFileSync(file,'utf8')));
const byId=new Map(records.map(record=>[record.claimId,record]));
const fleetConflictIds=[
  'GKB-ENEMIES-0003',
  'GKB-ENEMIES-0004',
  'GKB-ENEMIES-0005'
];
const fleetConflict=fleetConflictIds.map(id=>byId.get(id));
assert.ok(fleetConflict.every(Boolean),'all source-specific Fleet population claims must exist');
assert.ok(fleetConflict.every(record=>record.verificationStatus==='CONFLICTING'),'Fleet population reports must remain conflicting');
assert.ok(fleetConflict.every(record=>record.conflict?.conflictId==='GKB-CONFLICT-ENEMIES-FLEET-NORMAL-CAP-001'),'Fleet population reports must share the same conflict ID');
assert.ok(fleetConflict.every(record=>record.conflict?.status==='OPEN'),'Fleet population conflict must remain open');
for(const record of fleetConflict){
  assert.ok(record.provenance.length>0,'each Fleet report must retain source provenance');
  assert.ok(record.relatedClaims?.length===2,'each Fleet report must link the other source claims');
  assert.ok(fleetConflictIds.filter(id=>id!==record.claimId).every(id=>record.relatedClaims.includes(id)),'Fleet report must link every competing claim');
}
const perksConflictIds=['GKB-PERKS-0001','GKB-PERKS-0002'];
const perksConflict=perksConflictIds.map(id=>byId.get(id));
assert.ok(perksConflict.every(Boolean),'both source-specific Perks wave-requirement claims must exist');
assert.ok(perksConflict.every(record=>record.verificationStatus==='CONFLICTING'),'Perks source reports must remain conflicting');
assert.ok(perksConflict.every(record=>record.conflict?.conflictId==='GKB-CONFLICT-PERKS-WAVE-REQUIREMENT-001'),'Perks reports must share one conflict group');
assert.ok(perksConflict.every(record=>record.conflict?.status==='OPEN'),'Perks conflict must remain open');
assert.deepEqual(perksConflict.map(record=>record.sourceClaim?.value).sort(),['add','multiply'],'both conflicting source values must be preserved');
assert.ok(perksConflict.every(record=>record.provenance[0]?.sourceType==='UNKNOWN'),'SDK raw origins must not be auto-mapped to authority classes');
assert.ok(perksConflict.every(record=>record.applicableGameVersion===null),'unknown game-version applicability must remain unknown');
for(const record of perksConflict){
  assert.equal(record.relatedClaims?.length,1,'each Perks report must link only its competing claim');
  assert.ok(perksConflictIds.filter(id=>id!==record.claimId).every(id=>record.relatedClaims.includes(id)),'Perks report must reference its counterpart, not itself');
  assert.ok(record.sourceRecord?.sourceRecord?.graphRecord?.crossSource===true,'raw SDK graph source record must be retained');
}
const researchExpected=[
  ['GKB-RESEARCH-0001','slotCount',250,'verified_here',1],
  ['GKB-RESEARCH-0002','namedLabCount',227,'verified_here',2],
  ['GKB-RESEARCH-0003','unnamedSlotCount',23,null,3],
  ['GKB-RESEARCH-0004','unnamedSlotRunCount',6,null,4],
  ['GKB-RESEARCH-0005','interiorUnnamedSlotCount',19,null,5],
  ['GKB-RESEARCH-0006','trailingPaddingSlotCount',4,null,6],
  ['GKB-RESEARCH-0007','fleetLabCount',4,null,7],
  ['GKB-RESEARCH-0008','categoryCount',11,null,8],
  ['GKB-RESEARCH-0009','tierGatedCount',170,null,12],
  ['GKB-RESEARCH-0010','milestoneGatedCount',162,null,13],
  ['GKB-RESEARCH-0011','ungatedCount',57,null,14],
  ['GKB-RESEARCH-0012','maxTierGate',22,null,15],
  ['GKB-RESEARCH-0013','oneShotLabCount',22,null,16],
  ['GKB-RESEARCH-0014','labCatalogEntryCount',225,null,17],
  ['GKB-RESEARCH-0015','labUnlocksEntryCount',204,null,18]
];
const researchClaims=researchExpected.map(([id])=>byId.get(id));
assert.ok(researchClaims.every(Boolean),'all fifteen source-attributed Research catalog assertions must exist');
for(let index=0;index<researchClaims.length;index++){
  const record=researchClaims[index];
  const [claimId,predicate,value,sourceVerification,assertionNumber]=researchExpected[index];
  const assertion=String(assertionNumber).padStart(3,'0');
  assert.equal(record.claimId,claimId);
  assert.equal(record.domain,'research');
  assert.equal(record.verificationStatus,'EXTERNAL-UNVERIFIED','SDK source assertions must not be promoted to verified');
  assert.equal(record.applicableGameVersion,null,'unknown game-version applicability must remain unknown');
  assert.equal(record.sourceRecord?.sourceSubject,'lab.research');
  assert.equal(record.sourceRecord?.sourcePredicate,predicate);
  assert.equal(record.sourceRecord?.sourceValue,value);
  assert.equal(record.sourceRecord?.sourceVerification,sourceVerification,'raw SDK verification label must be preserved');
  assert.equal(record.sourceRecord?.stagingRecordId,'sdk-graph-node-000168-assertion-'+assertion,'staging assertion reference must match the source queue');
  assert.equal(record.provenance[0]?.sourceType,'UNKNOWN','SDK source authority must not be inferred');
  assert.equal(record.provenance[0]?.sdkVersion,'0.14.1','pinned SDK version must be preserved');
}

console.log(JSON.stringify({
  test:'Canonical Domain Claim Records',
  status:'PASSED',
  recordCount:files.length,
  enemiesRecordCount:enemies.length,
  perksRecordCount:files.filter(file=>path.relative(domainsRoot,file).split(path.sep)[0]==='perks').length,
  fleetConflictSourceClaims:fleetConflict.length,
  fleetConflictPreserved:true,
  perksConflictSourceClaims:perksConflict.length,
  perksConflictPreserved:true,
  uniqueClaimIds:true,
  registeredDomainsOnly:true,
  schemaValidated:true
},null,2));
