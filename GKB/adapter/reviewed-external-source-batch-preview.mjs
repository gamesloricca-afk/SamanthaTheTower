import fs from 'node:fs';
import {buildCanonicalClaimFromReviewedSourceEvidence} from './reviewed-source-claim-normalizer.mjs';
const input=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
if(input.format!=='SAMANTHA_GKB_REVIEWED_EXTERNAL_SOURCE_BATCH'||input.targetBranch!=='GKB'||!Array.isArray(input.records)||input.records.length!==7)throw Error('Unexpected Domain 02 Fleet source batch');
const claims=input.records.map(({envelope,review})=>buildCanonicalClaimFromReviewedSourceEvidence(envelope,review));
const ids=claims.map(x=>x.claimId);if(new Set(ids).size!==7)throw Error('Duplicate claim IDs');
fs.writeFileSync(process.argv[3],JSON.stringify({format:'SAMANTHA_GKB_REVIEWED_SOURCE_EVIDENCE_PREVIEW',formatVersion:1,sourceApprovedCount:claims.length,claims},null,2)+'\\n',{flag:'wx'});
console.log(JSON.stringify({status:'PREVIEW_READY',approved:claims.length,claimIds:ids}));
