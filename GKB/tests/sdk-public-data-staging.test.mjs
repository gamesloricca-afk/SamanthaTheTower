import assert from 'node:assert/strict';
import {buildSdkPublicDataStaging} from '../adapter/sdk-public-data-staging.mjs';
const source={
  LAB_CATALOG:[{slug:'lab-a',levels:[{cost:10}]}],
  WORKSHOP_TABLE:[{key:'damage',cost:25}],
  MODULE_TYPES:['Cannon','Armor'],
  UNKNOWN_ARRAY:[1,2,3]
};
const result=buildSdkPublicDataStaging({dataExports:source,sdkVersion:'0.14.1',gameVersion:'v-test',retrievedAt:'2026-11-30'});
assert.equal(result.counts.arrayExportCount,4);
assert.equal(result.counts.rawRecordCount,7);
assert.deepEqual(result.exports.find(x=>x.exportName==='LAB_CATALOG').rawRecords,source.LAB_CATALOG);
assert.deepEqual(result.exports.find(x=>x.exportName==='LAB_CATALOG').domainCandidates,['research']);
assert.deepEqual(result.exports.find(x=>x.exportName==='WORKSHOP_TABLE').domainCandidates,['workshop','workshop-enhancements']);
assert.deepEqual(result.exports.find(x=>x.exportName==='UNKNOWN_ARRAY').domainCandidates,[]);
assert.equal(result.policy.canonicalClaimsCreated,false);
assert.throws(()=>buildSdkPublicDataStaging({dataExports:source,sdkVersion:'0.13.0',retrievedAt:'2026-11-30'}),/Expected thetowersdk@0.14.1/);
assert.throws(()=>buildSdkPublicDataStaging({dataExports:source,sdkVersion:'0.14.1',retrievedAt:'2026-02-30'}),/valid YYYY-MM-DD/);
console.log(JSON.stringify({test:'SDK public data export staging',status:'PASSED',exports:result.counts.arrayExportCount,records:result.counts.rawRecordCount,canonicalClaimsCreated:false},null,2));
