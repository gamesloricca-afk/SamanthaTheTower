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
  {
    id: "GKB-RESEARCH-0001",
    subject: "lab.research",
    predicate: "slotCount",
    value: 250,
    verification: "verified_here",
    staging: "sdk-graph-node-000168-assertion-001"
  },
  {
    id: "GKB-RESEARCH-0002",
    subject: "lab.research",
    predicate: "namedLabCount",
    value: 227,
    verification: "verified_here",
    staging: "sdk-graph-node-000168-assertion-002"
  },
  {
    id: "GKB-RESEARCH-0003",
    subject: "lab.research",
    predicate: "unnamedSlotCount",
    value: 23,
    verification: null,
    staging: "sdk-graph-node-000168-assertion-003"
  },
  {
    id: "GKB-RESEARCH-0004",
    subject: "lab.research",
    predicate: "unnamedSlotRunCount",
    value: 6,
    verification: null,
    staging: "sdk-graph-node-000168-assertion-004"
  },
  {
    id: "GKB-RESEARCH-0005",
    subject: "lab.research",
    predicate: "interiorUnnamedSlotCount",
    value: 19,
    verification: null,
    staging: "sdk-graph-node-000168-assertion-005"
  },
  {
    id: "GKB-RESEARCH-0006",
    subject: "lab.research",
    predicate: "trailingPaddingSlotCount",
    value: 4,
    verification: null,
    staging: "sdk-graph-node-000168-assertion-006"
  },
  {
    id: "GKB-RESEARCH-0007",
    subject: "lab.research",
    predicate: "fleetLabCount",
    value: 4,
    verification: null,
    staging: "sdk-graph-node-000168-assertion-007"
  },
  {
    id: "GKB-RESEARCH-0008",
    subject: "lab.research",
    predicate: "categoryCount",
    value: 11,
    verification: null,
    staging: "sdk-graph-node-000168-assertion-008"
  },
  {
    id: "GKB-RESEARCH-0009",
    subject: "lab.research",
    predicate: "tierGatedCount",
    value: 170,
    verification: null,
    staging: "sdk-graph-node-000168-assertion-012"
  },
  {
    id: "GKB-RESEARCH-0010",
    subject: "lab.research",
    predicate: "milestoneGatedCount",
    value: 162,
    verification: null,
    staging: "sdk-graph-node-000168-assertion-013"
  },
  {
    id: "GKB-RESEARCH-0011",
    subject: "lab.research",
    predicate: "ungatedCount",
    value: 57,
    verification: null,
    staging: "sdk-graph-node-000168-assertion-014"
  },
  {
    id: "GKB-RESEARCH-0012",
    subject: "lab.research",
    predicate: "maxTierGate",
    value: 22,
    verification: null,
    staging: "sdk-graph-node-000168-assertion-015"
  },
  {
    id: "GKB-RESEARCH-0013",
    subject: "lab.research",
    predicate: "oneShotLabCount",
    value: 22,
    verification: null,
    staging: "sdk-graph-node-000168-assertion-016"
  },
  {
    id: "GKB-RESEARCH-0014",
    subject: "lab.research",
    predicate: "labCatalogEntryCount",
    value: 225,
    verification: null,
    staging: "sdk-graph-node-000168-assertion-017"
  },
  {
    id: "GKB-RESEARCH-0015",
    subject: "lab.research",
    predicate: "labUnlocksEntryCount",
    value: 204,
    verification: null,
    staging: "sdk-graph-node-000168-assertion-018"
  },
  {
    id: "GKB-RESEARCH-0016",
    subject: "lab.research",
    predicate: "slugMapKeyCount",
    value: 243,
    verification: null,
    staging: "sdk-graph-node-000168-assertion-019"
  },
  {
    id: "GKB-RESEARCH-0017",
    subject: "lab.research",
    predicate: "slugAliasCount",
    value: 16,
    verification: null,
    staging: "sdk-graph-node-000168-assertion-020"
  },
  {
    id: "GKB-RESEARCH-0018",
    subject: "lab.research",
    predicate: "cheapAndSlowLabCount",
    value: 3,
    verification: null,
    staging: "sdk-graph-node-000168-assertion-021"
  },
  {
    id: "GKB-RESEARCH-0019",
    subject: "lab.research",
    predicate: "expensiveAndFastLabCount",
    value: 0,
    verification: null,
    staging: "sdk-graph-node-000168-assertion-022"
  },
  {
    id: "GKB-RESEARCH-0020",
    subject: "lab.research",
    predicate: "stopRefundIsFull",
    value: true,
    verification: null,
    staging: "sdk-graph-node-000168-assertion-023"
  },
  {
    id: "GKB-RESEARCH-0021",
    subject: "lab.research",
    predicate: "stopPreservesProgress",
    value: true,
    verification: null,
    staging: "sdk-graph-node-000168-assertion-024"
  },
  {
    id: "GKB-RESEARCH-0022",
    subject: "lab.research",
    predicate: "realCostOfSwitching",
    value: "slot time, not coins",
    verification: null,
    staging: "sdk-graph-node-000168-assertion-025"
  },
  {
    id: "GKB-RESEARCH-0023",
    subject: "lab.speed",
    predicate: "reducesResearchTime",
    value: true,
    verification: null,
    staging: "sdk-graph-node-000171-assertion-001"
  },
  {
    id: "GKB-RESEARCH-0024",
    subject: "lab.speed",
    predicate: "occupiesALabSlotWhileResearching",
    value: true,
    verification: null,
    staging: "sdk-graph-node-000171-assertion-002"
  },
  {
    id: "GKB-RESEARCH-0025",
    subject: "lab.indexLayout",
    predicate: "reservedRunCount",
    value: 6,
    verification: null,
    staging: "sdk-graph-node-000169-assertion-002"
  },
  {"id":"GKB-RESEARCH-0026","subject":"lab.slot","predicate":"maxConcurrent","value":5,"verification":null,"staging":"sdk-graph-node-000168-assertion-009"},
  {"id":"GKB-RESEARCH-0027","subject":"lab.slot","predicate":"gemCostOfFifth","value":3000,"verification":null,"staging":"sdk-graph-node-000168-assertion-010"},
  {"id":"GKB-RESEARCH-0028","subject":"lab.slot","predicate":"totalGemCostAllSlots","value":4900,"verification":null,"staging":"sdk-graph-node-000168-assertion-011"},
  {"id":"GKB-RESEARCH-0029","subject":"lab.indexLayout","predicate":"namedLabCount","value":227,"verification":null,"staging":"sdk-graph-node-000169-assertion-001"},
  {"id":"GKB-RESEARCH-0030","subject":"lab.indexLayout","predicate":"largestReservedRunLength","value":8,"verification":null,"staging":"sdk-graph-node-000169-assertion-003"},
  {"id":"GKB-RESEARCH-0031","subject":"lab.indexLayout","predicate":"labCatalogEntryCount","value":225,"verification":null,"staging":"sdk-graph-node-000169-assertion-004"},
  {"id":"GKB-RESEARCH-0032","subject":"lab.slot","predicate":"maxSlots","value":5,"verification":null,"staging":"sdk-graph-node-000170-assertion-001"},
  {"id":"GKB-RESEARCH-0033","subject":"lab.slot","predicate":"gemsForEverySlot","value":4900,"verification":"verified_here","staging":"sdk-graph-node-000170-assertion-002"},
  {"id":"GKB-RESEARCH-0034","subject":"lab.slot","predicate":"paidSlotCount","value":4,"verification":"verified_here","staging":"sdk-graph-node-000170-assertion-003"},
  {"id":"GKB-RESEARCH-0035","subject":"lab.slot","predicate":"ladderLengthMatchesMaxSlots","value":true,"verification":"verified_here","staging":"sdk-graph-node-000170-assertion-004"},
  {"id":"GKB-RESEARCH-0036","subject":"lab.slot","predicate":"gamevaultAgreesOnLadder","value":true,"verification":"verified_here","staging":"sdk-graph-node-000170-assertion-005"},
  {"id":"GKB-RESEARCH-0037","subject":"lab.slot","predicate":"gamevaultAgreesOnTotal","value":4900,"verification":null,"staging":"sdk-graph-node-000170-assertion-006"},
  {"id":"GKB-RESEARCH-0038","subject":"lab.rush","predicate":"goldBoxEfficiencyStep","value":0.015,"verification":"verified_here","staging":"sdk-graph-node-000172-assertion-001"},
  {"id":"GKB-RESEARCH-0039","subject":"lab.rush","predicate":"costsGems","value":true,"verification":null,"staging":"sdk-graph-node-000172-assertion-002"},
  {"id":"GKB-RESEARCH-0040","subject":"lab.boost","predicate":"boostTierCount","value":8,"verification":"verified_here","staging":"sdk-graph-node-000173-assertion-001"},
  {"id":"GKB-RESEARCH-0041","subject":"lab.boost","predicate":"costsCells","value":true,"verification":null,"staging":"sdk-graph-node-000173-assertion-002"},
  {"id":"GKB-RESEARCH-0042","subject":"lab.boost","predicate":"costStepPerAlreadyBoostedLab","value":0.2,"verification":"verified_here","staging":"sdk-graph-node-000173-assertion-003"},
  {"id":"GKB-RESEARCH-0043","subject":"lab.boost","predicate":"allFiveLabsCostMultipleOfOne","value":7,"verification":"verified_here","staging":"sdk-graph-node-000173-assertion-004"},
  {"id":"GKB-RESEARCH-0044","subject":"lab.boost","predicate":"gamevaultTopMultiplier","value":5,"verification":null,"staging":"sdk-graph-node-000173-assertion-005"},
  {"id":"GKB-RESEARCH-0045","subject":"lab.boost","predicate":"ourTableDisagreesWithGamevault","value":true,"verification":"verified_here","staging":"sdk-graph-node-000173-assertion-006"},
  {"id":"GKB-RESEARCH-0046","subject":"lab.boost","predicate":"pricesComeFromRemoteConfig","value":true,"verification":"verified_here","staging":"sdk-graph-node-000173-assertion-007"},
  {"id":"GKB-RESEARCH-0047","subject":"lab","predicate":"unlockTier","value":1,"verification":null,"staging":"sdk-graph-node-000213-assertion-010"},
  {"id":"GKB-RESEARCH-0048","subject":"lab","predicate":"unlockWave","value":30,"verification":null,"staging":"sdk-graph-node-000213-assertion-011"},
];
const researchClaims=researchExpected.map(({id})=>byId.get(id));
assert.equal(researchClaims.length,48,'forty-eight source-attributed Research claims must be included');
assert.ok(researchClaims.every(Boolean),'all forty-eight source-attributed Research claims must exist');
for(let index=0;index<researchClaims.length;index++){
  const record=researchClaims[index];
  const expected=researchExpected[index];
  assert.equal(record.claimId,expected.id);
  assert.equal(record.domain,'research');
  assert.equal(record.verificationStatus,'EXTERNAL-UNVERIFIED','SDK source assertions must not be promoted to verified');
  assert.equal(record.applicableGameVersion,null,'unknown game-version applicability must remain unknown');
  assert.equal(record.sourceRecord?.sourceSubject,expected.subject);
  assert.equal(record.sourceRecord?.sourcePredicate,expected.predicate);
  assert.deepEqual(record.sourceRecord?.sourceValue,expected.value);
  assert.equal(record.sourceRecord?.sourceVerification,expected.verification,'raw SDK verification label must be preserved');
  assert.equal(record.sourceRecord?.stagingRecordId,expected.staging,'staging assertion reference must match the source queue');
  assert.equal(record.provenance[0]?.sourceType,'UNKNOWN','SDK source authority must not be inferred');
  assert.equal(record.provenance[0]?.sdkVersion,'0.14.1','pinned SDK version must be preserved');
}

const cardMasteryExpected=[
  {
    "id": "GKB-CARDS-AND-MASTERIES-0001",
    "subject": "cardMastery.lab",
    "predicate": "daysToMaxOneMastery",
    "value": 562.5,
    "verification": null,
    "staging": "sdk-graph-node-000292-assertion-009"
  },
  {
    "id": "GKB-CARDS-AND-MASTERIES-0002",
    "subject": "cardMastery.lab",
    "predicate": "daysAtLevel9",
    "value": 104.17,
    "verification": null,
    "staging": "sdk-graph-node-000292-assertion-010"
  }
];
for(const expected of cardMasteryExpected){
 const record=byId.get(expected.id);
 assert.ok(record,'Card Mastery lab source claim must exist: '+expected.id);
 assert.equal(record.domain,'cards-and-masteries');
 assert.equal(record.classification,'OBJECTIVE');
 assert.equal(record.verificationStatus,'EXTERNAL-UNVERIFIED');
 assert.equal(record.applicableGameVersion,null);
 assert.equal(record.sourceRecord?.sourceSubject,expected.subject);
 assert.equal(record.sourceRecord?.sourcePredicate,expected.predicate);
 assert.deepEqual(record.sourceRecord?.sourceValue,expected.value);
 assert.equal(record.sourceRecord?.sourceVerification,expected.verification);
 assert.equal(record.sourceRecord?.stagingRecordId,expected.staging);
 assert.equal(record.provenance[0]?.sourceType,'UNKNOWN');
 assert.equal(record.provenance[0]?.sdkVersion,'0.14.1');
 const sourceAssertion=record.sourceRecord?.sourceAssertion;
 assert.equal(record.sourceRecord?.sourceNodeId,'cardMastery','original SDK graph node ID must be preserved');
 assert.equal(record.sourceRecord?.sourceNodeStagingId,expected.staging.split('-assertion-')[0],'Samantha staging node ID must remain distinct from the SDK node ID');
 assert.equal(record.sourceRecord?.sourceNodeClaimType,'objective');
 assert.equal(record.sourceRecord?.sourceNodeVerification,'verified_here','parent-node verification must remain separate from assertion verification');
 assert.deepEqual(record.sourceRecord?.sourceNodeSources,[{origin:'wiki',ref:'Card Masteries',verifiedAt:'2026-08-16',readAgainstVersion:'v28.3.0'}]);
 assert.equal(sourceAssertion?.subject,expected.subject);
 assert.equal(sourceAssertion?.predicate,expected.predicate);
 assert.deepEqual(sourceAssertion?.value,expected.value);
 assert.ok(['code','wiki','game'].includes(sourceAssertion?.provenance?.origin),'raw SDK source origin must be preserved');
 assert.ok(sourceAssertion?.provenance?.ref,'raw assertion reference must be preserved');
 assert.ok(sourceAssertion?.provenance?.verifiedAt,'raw assertion verification date must be preserved');
 assert.ok(sourceAssertion?.provenance?.readAgainstVersion||sourceAssertion?.provenance?.sourceVersion,'raw source game-version context must be preserved');
 assert.equal(sourceAssertion?.verification??null,expected.verification);
 assert.ok(Array.isArray(record.sourceRecord?.sourceNodeSources)&&record.sourceRecord.sourceNodeSources.length>0,'source node source list must be preserved');
}

const vaultExpected=[
  {
    "id": "GKB-VAULT-0001",
    "subject": "vault",
    "predicate": "powerTierCount",
    "value": 3,
    "verification": "verified_here",
    "staging": "sdk-graph-node-000230-assertion-001"
  },
  {
    "id": "GKB-VAULT-0002",
    "subject": "vault",
    "predicate": "keysForEveryPowerTier",
    "value": 4560,
    "verification": null,
    "staging": "sdk-graph-node-000230-assertion-002"
  },
  {
    "id": "GKB-VAULT-0003",
    "subject": "vault.power.tier1",
    "predicate": "keyCostMultiple",
    "value": 1,
    "verification": "verified_here",
    "staging": "sdk-graph-node-000230-assertion-003"
  },
  {
    "id": "GKB-VAULT-0004",
    "subject": "vault.power.tier2",
    "predicate": "keyCostMultiple",
    "value": 2,
    "verification": "verified_here",
    "staging": "sdk-graph-node-000230-assertion-004"
  },
  {
    "id": "GKB-VAULT-0005",
    "subject": "vault.power.tier3",
    "predicate": "keyCostMultiple",
    "value": 4,
    "verification": "verified_here",
    "staging": "sdk-graph-node-000230-assertion-005"
  },
  {
    "id": "GKB-VAULT-0006",
    "subject": "vault.powerTree",
    "predicate": "singleLevelUpgradeCount",
    "value": 5,
    "verification": null,
    "staging": "sdk-graph-node-000231-assertion-001"
  },
  {
    "id": "GKB-VAULT-0007",
    "subject": "vault.powerTree",
    "predicate": "tierKeyMultiples",
    "value": "1/2/4",
    "verification": null,
    "staging": "sdk-graph-node-000231-assertion-002"
  },
  {
    "id": "GKB-VAULT-0008",
    "subject": "vault.harmonyTree",
    "predicate": "upgradesBranchUpward",
    "value": true,
    "verification": null,
    "staging": "sdk-graph-node-000232-assertion-001"
  },
  {
    "id": "GKB-VAULT-0009",
    "subject": "vault.harmonyTree",
    "predicate": "singleLevelNodeCount",
    "value": 5,
    "verification": "verified_here",
    "staging": "sdk-graph-node-000232-assertion-002"
  },
  {
    "id": "GKB-VAULT-0010",
    "subject": "vault.powerTree",
    "predicate": "nodeCount",
    "value": 46,
    "verification": null,
    "staging": "sdk-graph-node-000233-assertion-001"
  },
  {
    "id": "GKB-VAULT-0011",
    "subject": "vault.powerTree",
    "predicate": "nodeCountMatchesGameConstant",
    "value": true,
    "verification": "verified_here",
    "staging": "sdk-graph-node-000233-assertion-002"
  },
  {
    "id": "GKB-VAULT-0012",
    "subject": "vault.powerTree",
    "predicate": "tieredNodeCount",
    "value": 33,
    "verification": null,
    "staging": "sdk-graph-node-000233-assertion-003"
  },
  {
    "id": "GKB-VAULT-0013",
    "subject": "vault.powerTree",
    "predicate": "singleLevelNodeCount",
    "value": 11,
    "verification": null,
    "staging": "sdk-graph-node-000233-assertion-004"
  },
  {
    "id": "GKB-VAULT-0014",
    "subject": "vault.powerTree",
    "predicate": "tierGateNodeCount",
    "value": 2,
    "verification": null,
    "staging": "sdk-graph-node-000233-assertion-005"
  },
  {
    "id": "GKB-VAULT-0015",
    "subject": "vault.powerTree",
    "predicate": "allTiersKeyCost",
    "value": 4560,
    "verification": null,
    "staging": "sdk-graph-node-000233-assertion-006"
  },
  {
    "id": "GKB-VAULT-0016",
    "subject": "vault.powerTree",
    "predicate": "tier1OnlyKeyCost",
    "value": 960,
    "verification": null,
    "staging": "sdk-graph-node-000233-assertion-007"
  },
  {
    "id": "GKB-VAULT-0017",
    "subject": "vault.harmonyTree",
    "predicate": "nodeCount",
    "value": 48,
    "verification": null,
    "staging": "sdk-graph-node-000233-assertion-008"
  },
  {
    "id": "GKB-VAULT-0018",
    "subject": "vault.harmonyTree",
    "predicate": "nodeCountMatchesGameConstant",
    "value": true,
    "verification": "verified_here",
    "staging": "sdk-graph-node-000233-assertion-009"
  },
  {
    "id": "GKB-VAULT-0019",
    "subject": "vault.harmonyTree",
    "predicate": "distinctUpgradeCount",
    "value": 24,
    "verification": null,
    "staging": "sdk-graph-node-000233-assertion-010"
  },
  {
    "id": "GKB-VAULT-0020",
    "subject": "vault.harmonyTree",
    "predicate": "tieredNodeCount",
    "value": 0,
    "verification": null,
    "staging": "sdk-graph-node-000233-assertion-011"
  },
  {
    "id": "GKB-VAULT-0021",
    "subject": "vault.harmonyTree",
    "predicate": "totalKeyCost",
    "value": 745,
    "verification": null,
    "staging": "sdk-graph-node-000233-assertion-012"
  },
  {
    "id": "GKB-VAULT-0022",
    "subject": "vault.powerTree",
    "predicate": "allTiersKeyCostMatchesTree",
    "value": true,
    "verification": null,
    "staging": "sdk-graph-node-000233-assertion-013"
  }
];
for(const expected of vaultExpected){
 const record=byId.get(expected.id);
 assert.ok(record,'Vault source claim must exist: '+expected.id);
 assert.equal(record.domain,'vault');
 assert.equal(record.classification,'OBJECTIVE');
 assert.equal(record.verificationStatus,'EXTERNAL-UNVERIFIED');
 assert.equal(record.applicableGameVersion,null);
 assert.equal(record.sourceRecord?.sourceSubject,expected.subject);
 assert.equal(record.sourceRecord?.sourcePredicate,expected.predicate);
 assert.deepEqual(record.sourceRecord?.sourceValue,expected.value);
 assert.equal(record.sourceRecord?.sourceVerification,expected.verification);
 assert.equal(record.sourceRecord?.stagingRecordId,expected.staging);
 assert.equal(record.sourceRecord?.decision,'PENDING');
 assert.equal(record.sourceRecord?.canonical,null);
 assert.equal(record.provenance[0]?.sourceType,'UNKNOWN');
 assert.equal(record.provenance[0]?.sdkVersion,'0.14.1');

 // Preserve and validate the original SDK node and assertion provenance.
 const sourceRecord=record.sourceRecord;
 const sourceAssertion=sourceRecord?.sourceAssertion;
 assert.equal(sourceRecord?.sourceNodeId,expected.staging.split('-assertion-')[0]);
 assert.ok(sourceRecord?.sourceNodeSubject,'original SDK node subject must be preserved');
 assert.ok(sourceRecord?.sourceNodeClaim,'original SDK node claim must be preserved');
 assert.ok(Array.isArray(sourceRecord?.sourceNodeSources)&&sourceRecord.sourceNodeSources.length>0,
   'original SDK node source list must be preserved');
 assert.equal(sourceAssertion?.subject,expected.subject);
 assert.equal(sourceAssertion?.predicate,expected.predicate);
 assert.deepEqual(sourceAssertion?.value,expected.value);
 assert.ok(['code','wiki','game'].includes(sourceAssertion?.provenance?.origin),
   'raw SDK assertion origin must be preserved');
 assert.ok(sourceAssertion?.provenance?.ref,'raw SDK assertion reference must be preserved');
 assert.ok(sourceAssertion?.provenance?.verifiedAt,'raw SDK assertion verification date must be preserved');
 assert.ok(sourceAssertion?.provenance?.readAgainstVersion||sourceAssertion?.provenance?.sourceVersion,
   'raw SDK assertion game-version context must be preserved');
 assert.equal(sourceAssertion?.verification??null,expected.verification,
   'raw SDK assertion verification label must be preserved');

 for(const source of sourceRecord.sourceNodeSources){
   assert.ok(['code','wiki','game'].includes(source.origin),'raw SDK node source origin must be preserved');
   assert.ok(source.ref,'raw SDK node source reference must be preserved');
   assert.ok(source.verifiedAt,'raw SDK node source verification date must be preserved');
   assert.ok(source.readAgainstVersion||source.sourceVersion,
     'raw SDK node source game-version context must be preserved');
 }
}
assert.equal(records.filter(record=>record.domain==='vault'&&/^GKB-VAULT-\\d{4}$/.test(record.claimId)).length,22,'all 22 legacy Vault source records must remain present');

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
