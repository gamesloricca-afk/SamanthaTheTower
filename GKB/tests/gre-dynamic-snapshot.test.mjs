import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {buildGreStaging} from '../adapter/gre-staging.mjs';

const here=path.dirname(fileURLToPath(import.meta.url));
const pinned=path.resolve(here,'../staging/gre-source-snapshot/TestAccount-b338cc2b');
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'samantha-gre-dynamic-'));
try{
  const dynamic=path.join(temp,'dynamic');
  fs.cpSync(pinned,dynamic,{recursive:true});
  const manifestPath=path.join(dynamic,'snapshot-manifest.json');
  const manifest=JSON.parse(fs.readFileSync(manifestPath,'utf8'));
  manifest.commit='d1918c66c4a2d88656800515ef648124816680ec';
  fs.writeFileSync(manifestPath,JSON.stringify(manifest,null,2)+'\\n');

  assert.throws(
    ()=>buildGreStaging({snapshotDir:dynamic,retrievedAt:'2026-11-30'}),
    /manifest identity mismatch/,
    'legacy pinned mode must reject a dynamic snapshot'
  );

  const result=buildGreStaging({
    snapshotDir:dynamic,
    retrievedAt:'2026-11-30',
    allowDynamicSnapshot:true
  });
  assert.equal(result.report.status,'STAGED');
  assert.equal(result.sourceSnapshot.commit,manifest.commit);
  assert.equal(result.sourceSnapshot.branch,'TestAccount');
  assert.ok(result.records.every(record=>record.sourceSnapshot.commit===manifest.commit));
  assert.ok(result.records.every(record=>record.stagingId.startsWith('GRE-')));
  assert.equal(result.report.counts.canonicalWrites,0);
  assert.equal(result.report.counts.automaticApprovals,0);

  const wrongBranch=path.join(temp,'wrong-branch');
  fs.cpSync(dynamic,wrongBranch,{recursive:true});
  const wrongPath=path.join(wrongBranch,'snapshot-manifest.json');
  const wrong=JSON.parse(fs.readFileSync(wrongPath,'utf8'));
  wrong.branch='main';
  fs.writeFileSync(wrongPath,JSON.stringify(wrong,null,2)+'\\n');
  assert.throws(
    ()=>buildGreStaging({snapshotDir:wrongBranch,retrievedAt:'2026-11-30',allowDynamicSnapshot:true}),
    /identity is invalid/
  );

  const tampered=path.join(temp,'tampered');
  fs.cpSync(dynamic,tampered,{recursive:true});
  const claim=fs.readdirSync(path.join(tampered,'claims')).filter(name=>name.endsWith('.md')).sort()[0];
  fs.appendFileSync(path.join(tampered,'claims',claim),'\\nTampered\\n');
  assert.throws(
    ()=>buildGreStaging({snapshotDir:tampered,retrievedAt:'2026-11-30',allowDynamicSnapshot:true}),
    /snapshot file integrity mismatch/
  );

  console.log(JSON.stringify({test:'GRE dynamic source snapshot',status:'PASSED',commit:manifest.commit,staged:result.report.counts.recordsStaged,canonicalWrites:0,automaticApprovals:0},null,2));
}finally{
  fs.rmSync(temp,{recursive:true,force:true});
}
