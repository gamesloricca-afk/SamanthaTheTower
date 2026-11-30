import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {buildSdkSourceIndex} from '../adapter/sdk-source-index.mjs';

const temp=fs.mkdtempSync(path.join(os.tmpdir(),'samantha-sdk-index-'));
try{
  const sdkRoot=path.join(temp,'sdk');
  fs.mkdirSync(path.join(sdkRoot,'src/mechanics'),{recursive:true});
  fs.mkdirSync(path.join(sdkRoot,'src/data'),{recursive:true});
  fs.mkdirSync(path.join(sdkRoot,'src/wiki'),{recursive:true});
  fs.mkdirSync(path.join(sdkRoot,'src/contributions'),{recursive:true});
  fs.mkdirSync(path.join(sdkRoot,'src/charts'),{recursive:true});
  fs.mkdirSync(path.join(sdkRoot,'src/knowledge'),{recursive:true});
  fs.mkdirSync(path.join(sdkRoot,'facts'),{recursive:true});
  fs.mkdirSync(path.join(sdkRoot,'tests'),{recursive:true});
  fs.writeFileSync(path.join(sdkRoot,'package.json'),JSON.stringify({name:'thetowersdk',version:'0.14.1',license:'MIT',engines:{node:'>=20'}}));
  fs.writeFileSync(path.join(sdkRoot,'README.md'),'npm install thetowersdk@0.13.0');
  fs.writeFileSync(path.join(sdkRoot,'NOTICE'),'attribution');
  for(const file of ['src/mechanics/test.ts','src/data/test.ts','src/wiki/test.ts','src/contributions/test.ts','src/charts/test.ts','src/knowledge/test.ts','facts/test.json','tests/test.test.ts']){
    fs.writeFileSync(path.join(sdkRoot,file),'export const value = 1;');
  }
  const report=buildSdkSourceIndex({
    sdkRoot,commit:'9a95672578fa064d71ddd54fad2ce5027a310b3a',
    ref:'9a95672578fa064d71ddd54fad2ce5027a310b3a',retrievedAt:'2026-11-30'
  });
  assert.equal(report.source.sdkVersion,'0.14.1');
  assert.equal(report.source.readmeInstallVersion,'0.13.0');
  assert.equal(report.source.readmePackageVersionMismatch,true);
  assert.equal(report.counts.sourceFileCount,8);
  assert.equal(report.counts.mechanicsFileCount,1);
  assert.equal(report.counts.wikiFileCount,1);
  assert.equal(report.counts.contributionFileCount,1);
  assert.equal(report.counts.chartFileCount,1);
  assert.equal(report.policy.commitPinned,true);
  assert.throws(()=>buildSdkSourceIndex({sdkRoot,commit:'0'.repeat(40),ref:'main',retrievedAt:'2026-11-30'}),/pinned 0.14.1 release commit/);
  console.log(JSON.stringify({test:'SDK source index',status:'PASSED',sourceFiles:report.counts.sourceFileCount,readmeMismatch:report.source.readmePackageVersionMismatch},null,2));
}finally{
  fs.rmSync(temp,{recursive:true,force:true});
}
