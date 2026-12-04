import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {searchCanonicalClaims} from '../adapter/canonical-search.mjs';
import {renderSourceComparisons,renderSameSubjectCandidates,renderUnpairedClaims} from '../adapter/source-comparison-view.mjs';

const temporary=fs.mkdtempSync(path.join(os.tmpdir(),'samantha-canonical-search-'));
const domainsRoot=path.join(temporary,'domains');
const stagingRoot=path.join(temporary,'staging');
function write(domain,id,record){
  const directory=path.join(domainsRoot,domain,'claims');
  fs.mkdirSync(directory,{recursive:true});
  fs.writeFileSync(path.join(directory,id+'.json'),JSON.stringify(record,null,2));
}
const base={
  domain:'enemies',classification:'OBJECTIVE',applicableGameVersion:null,
  provenance:[{
    sourceType:'COMMUNITY',sourceName:'Tower Hub — Enemies',
    sourceReference:'https://example.invalid/enemies',sourceVersion:'snapshot-2026-11',
    publicationDate:null,retrievedAt:'2026-11-28',
    evidence:'Example source evidence.',limitations:['Example source limitation.']
  }],
  limitations:[]
};
write('enemies','SEARCH-001',{
  ...base,applicableGameVersion:'v28.3',claimId:'SEARCH-001',subject:'Fleet population cap',
  claim:'Source A reports Fleet does not count toward Normal cap.',
  verificationStatus:'CONFLICTING',
  conflict:{conflictId:'CONFLICT-FLEET-CAP',status:'OPEN',note:'Sources disagree.',relatedClaimIds:['SEARCH-002']},
  relatedClaims:['SEARCH-002'],
  sourceRecord:{rawSourceOnlyMarker:'rawSourceOnlyMarker',nested:{sdkUnknownField:17}},
  sdkCustomField:{preserveMe:true},
  legacyEvidenceStatus:'LEGACY-REVIEW-REQUIRED',
  supersedesClaimIds:['CLAIM-LEGACY-001','CLAIM-LEGACY-002']
});
write('enemies','SEARCH-002',{
  ...base,claimId:'SEARCH-002',subject:'Fleet population cap',
  claim:'Source B reports Fleet counts toward Normal cap.',
  verificationStatus:'CONFLICTING',
  provenance:[{...base.provenance[0],sourceName:'Towerstats'}],
  conflict:{conflictId:'CONFLICT-FLEET-CAP',status:'OPEN',note:'Sources disagree.',relatedClaimIds:['SEARCH-001']},
  relatedClaims:['SEARCH-001']
});
write('workshop','SEARCH-003',{
  ...base,domain:'workshop',claimId:'SEARCH-003',subject:'Attack speed',classification:'SENTIMENT',
  claim:'Attack speed research increases attack speed.',verificationStatus:'EXTERNAL-UNVERIFIED',
  relationships:[{type:'SCALES',targetClaimId:'SEARCH-001',verificationStatus:'HYPOTHESIS'}],
  provenance:[{...base.provenance[0],sourceName:'SDK catalog',sdkPackage:'thetowersdk',sdkVersion:'0.14.1'}]
});
fs.mkdirSync(stagingRoot,{recursive:true});
fs.writeFileSync(path.join(stagingRoot,'not-canonical.json'),JSON.stringify({claimId:'STAGED-001',claim:'Fleet staged data'}));

const all=searchCanonicalClaims({domainsRoot});
assert.equal(all.totalMatches,3);
assert.equal(all.results.length,3);
assert.ok(all.results.every(item=>!item.claimId.startsWith('STAGED')));
assert.equal(all.results[0].claimId,'SEARCH-001','results are deterministically sorted');
const text=searchCanonicalClaims({domainsRoot,query:'fleet'});
assert.equal(text.totalMatches,2);
assert.equal(searchCanonicalClaims({domainsRoot,query:'population Fleet'}).totalMatches,2,'multi-term search is independent of word order');
assert.equal(searchCanonicalClaims({domainsRoot,query:'Fleet 2026-11-28'}).totalMatches,2,'search includes source publication/retrieval metadata');
assert.equal(searchCanonicalClaims({domainsRoot,classification:'SENTIMENT'}).results[0].claimId,'SEARCH-003');
assert.equal(searchCanonicalClaims({domainsRoot,classification:'OBJECTIVE'}).totalMatches,2);
assert.equal(searchCanonicalClaims({domainsRoot,conflictId:'CONFLICT-FLEET-CAP'}).totalMatches,2);
assert.equal(searchCanonicalClaims({domainsRoot,relationshipType:'SCALES'}).results[0].claimId,'SEARCH-003');
assert.equal(searchCanonicalClaims({domainsRoot,relatedClaimId:'SEARCH-001'}).totalMatches,2,'related-claim filter includes explicit related and relationship targets');
const byDomain=searchCanonicalClaims({domainsRoot,domain:'ENEMIES'});
assert.equal(byDomain.totalMatches,2);
const bySubject=searchCanonicalClaims({domainsRoot,subject:'population CAP'});
assert.equal(bySubject.totalMatches,2);
const bySource=searchCanonicalClaims({domainsRoot,source:'towerstats'});
assert.deepEqual(bySource.results.map(item=>item.claimId),['SEARCH-002']);
const byStatus=searchCanonicalClaims({domainsRoot,status:'CONFLICTING'});
assert.equal(byStatus.totalMatches,2);
const byGameVersion=searchCanonicalClaims({domainsRoot,gameVersion:'v28.3'});
assert.deepEqual(byGameVersion.results.map(item=>item.claimId),['SEARCH-001']);
assert.equal(byGameVersion.filters.gameVersion,'v28.3');
assert.equal(searchCanonicalClaims({domainsRoot,gameVersion:'v29'}).totalMatches,0,'unknown or different game versions are not silently included');
const noResults=searchCanonicalClaims({domainsRoot,query:'does-not-exist'});
assert.equal(noResults.totalMatches,0);
assert.deepEqual(noResults.results,[]);
const limited=searchCanonicalClaims({domainsRoot,limit:1});
assert.equal(limited.totalMatches,3);
assert.equal(limited.returnedCount,1);
assert.equal(limited.truncated,true);
assert.equal(limited.hasMore,true);
assert.equal(limited.nextOffset,1);
const secondPage=searchCanonicalClaims({domainsRoot,limit:1,offset:1});
assert.equal(secondPage.results[0].claimId,'SEARCH-002');
assert.equal(secondPage.offset,1);
assert.equal(secondPage.hasMore,true);
assert.equal(secondPage.conflictGroups.length,1);
assert.equal(secondPage.conflictGroups[0].claims.length,2,'all source conflict context remains visible across pages');
assert.equal(secondPage.conflictGroups[0].claims.find(item=>item.claimId==='SEARCH-001').matched,false);
const finalPage=searchCanonicalClaims({domainsRoot,limit:1,offset:2});
assert.equal(finalPage.results[0].claimId,'SEARCH-003');
assert.equal(finalPage.hasMore,false);
assert.equal(finalPage.nextOffset,null);
assert.throws(()=>searchCanonicalClaims({domainsRoot,offset:-1}),/offset/);
assert.equal(text.results[0].conflict.conflictId,'CONFLICT-FLEET-CAP');
assert.equal(text.results[0].sourceRecord.rawSourceOnlyMarker,'rawSourceOnlyMarker','raw source records survive retrieval');
assert.equal(text.results[0].sourceRecord.nested.sdkUnknownField,17,'nested unknown source fields survive retrieval');
assert.equal(text.results[0].sdkCustomField.preserveMe,true,'unknown top-level canonical fields survive retrieval');
assert.equal(text.results[0].legacyEvidenceStatus,'LEGACY-REVIEW-REQUIRED','legacy evidence status survives canonical search exactly');
assert.deepEqual(text.results[0].supersedesClaimIds,['CLAIM-LEGACY-001','CLAIM-LEGACY-002'],'superseded claim IDs survive canonical search exactly and in order');
assert.equal(searchCanonicalClaims({domainsRoot,query:'rawSourceOnlyMarker'}).totalMatches,1,'query searches preserved sourceRecord fields');
assert.equal(text.results[0].provenance[0].sourceName,'Tower Hub — Enemies');
assert.equal(text.conflictGroups.length,1);
assert.equal(text.conflictGroups[0].conflictId,'CONFLICT-FLEET-CAP');
assert.deepEqual(text.conflictGroups[0].claims.map(item=>item.claimId),['SEARCH-001','SEARCH-002']);
assert.deepEqual(text.conflictGroups[0].matchedClaimIds,['SEARCH-001','SEARCH-002']);
assert.equal(text.conflictGroups[0].missingRelatedClaimIds.length,0);
assert.equal(text.conflictGroups[0].claims[0].claim,'Source A reports Fleet does not count toward Normal cap.');
assert.equal(text.conflictGroups[0].claims[0].sourceRecord.rawSourceOnlyMarker,'rawSourceOnlyMarker','conflict context preserves raw source fields');
assert.equal(text.conflictGroups[0].claims[1].claim,'Source B reports Fleet counts toward Normal cap.');
assert.equal(text.sourceComparisons.length,1);
assert.equal(text.sourceComparisons[0].conflictId,'CONFLICT-FLEET-CAP');
assert.equal(text.sourceComparisons[0].winnerSelected,false);
const comparisonText=renderSourceComparisons(text.sourceComparisons);
assert.ok(comparisonText.includes('=== SOURCE COMPARISON: CONFLICT-FLEET-CAP [OPEN] ==='));
assert.ok(comparisonText.includes('Report 1: Tower Hub — Enemies (COMMUNITY)'));
assert.ok(comparisonText.includes('Report 2: Towerstats (COMMUNITY)'));
assert.ok(comparisonText.includes('Source A reports Fleet does not count toward Normal cap.'));
assert.ok(comparisonText.includes('Source B reports Fleet counts toward Normal cap.'));
assert.ok(comparisonText.includes('Applicable game version: v28.3'));
assert.ok(comparisonText.includes('Applicable game version: Not specified'),
  'unknown game version remains explicitly unknown for the second report');
assert.ok(comparisonText.includes('Comparison policy: source reports are preserved separately; no winner is selected.'));
assert.equal(renderSourceComparisons([]),'');
assert.equal(text.sourceComparisons[0].reports.length,2,'comparison view includes every source claim');
assert.deepEqual(text.sourceComparisons[0].reports.map(item=>item.claimId),['SEARCH-001','SEARCH-002']);
assert.deepEqual(text.sourceComparisons[0].reports.map(item=>item.sourceName),['Tower Hub — Enemies','Towerstats']);
assert.deepEqual(text.sourceComparisons[0].reports.map(item=>item.claim),[
  'Source A reports Fleet does not count toward Normal cap.',
  'Source B reports Fleet counts toward Normal cap.'
]);
assert.ok(text.sourceComparisons[0].reports.every(item=>item.verificationStatus==='CONFLICTING'));
assert.equal(text.sourceComparisons[0].reports[0].applicableGameVersion,'v28.3');
assert.equal(text.sourceComparisons[0].reports[1].applicableGameVersion,null);
assert.equal(text.sourceComparisons[0].reports[0].sourceReference,'https://example.invalid/enemies');
assert.equal(text.sourceComparisons[0].reports[0].sourceRecord.rawSourceOnlyMarker,'rawSourceOnlyMarker');
assert.equal(bySource.sourceComparisons[0].reports.length,2,'filtered searches still retain every source report');
assert.equal(bySource.sourceComparisons[0].reports.find(item=>item.claimId==='SEARCH-001').matched,false);
const filteredComparisonText=renderSourceComparisons(bySource.sourceComparisons);
assert.ok(filteredComparisonText.includes('[conflict context; not matched by filter]'));
assert.ok(filteredComparisonText.includes('Source A reports Fleet does not count toward Normal cap.'));
const multipleSources=structuredClone(base);
multipleSources.provenance.push({
  sourceType:'OTHER',sourceName:'Independent source record',sourceReference:'https://example.invalid/second',
  sourceVersion:'snapshot-2',publicationDate:'2026-11-20',retrievedAt:'2026-11-28',
  evidence:'Second preserved source record.',limitations:['Second-source limitation.']
});
const multiSourceDomains=path.join(temporary,'multi-source-domains');
const multiSourceDir=path.join(multiSourceDomains,'enemies','claims');
fs.mkdirSync(multiSourceDir,{recursive:true});
fs.writeFileSync(path.join(multiSourceDir,'MULTI-001.json'),JSON.stringify({
  ...multipleSources,claimId:'MULTI-001',subject:'Example conflict',claim:'First source report.',
  verificationStatus:'CONFLICTING',
  conflict:{conflictId:'MULTI-SOURCE-CONFLICT',status:'OPEN',relatedClaimIds:['MULTI-002']}
}));
fs.writeFileSync(path.join(multiSourceDir,'MULTI-002.json'),JSON.stringify({
  ...base,claimId:'MULTI-002',subject:'Example conflict',claim:'Second source report.',
  verificationStatus:'CONFLICTING',
  conflict:{conflictId:'MULTI-SOURCE-CONFLICT',status:'OPEN',relatedClaimIds:['MULTI-001']}
}));
const multiSourceSearch=searchCanonicalClaims({domainsRoot:multiSourceDomains});
assert.equal(multiSourceSearch.sourceComparisons[0].reports.length,3,
  'each provenance entry is a separate comparison row');
assert.deepEqual(multiSourceSearch.sourceComparisons[0].reports.map(item=>item.sourceName),[
  'Tower Hub — Enemies','Independent source record','Tower Hub — Enemies'
]);
assert.equal(multiSourceSearch.sourceComparisons[0].reports[1].sourceReference,'https://example.invalid/second');
assert.equal(multiSourceSearch.sourceComparisons[0].reports[1].sourceVersion,'snapshot-2');
assert.equal(multiSourceSearch.sourceComparisons[0].reports[1].publicationDate,'2026-11-20');
assert.equal(multiSourceSearch.sourceComparisons[0].reports[1].evidence,'Second preserved source record.');
assert.deepEqual(multiSourceSearch.sourceComparisons[0].reports[1].sourceLimitations,['Second-source limitation.']);
const multiSourceText=renderSourceComparisons(multiSourceSearch.sourceComparisons);
assert.ok(multiSourceText.includes('Report 2: Independent source record (OTHER)'));
assert.ok(multiSourceText.includes('Source version: snapshot-2'));
assert.ok(multiSourceText.includes('Source limitation: Second-source limitation.'));


assert.equal(bySource.conflictGroups[0].claims.length,2,'source filter still displays the other source report as conflict context');
assert.deepEqual(bySource.conflictGroups[0].matchedClaimIds,['SEARCH-002']);
assert.equal(bySource.conflictGroups[0].claims.find(item=>item.claimId==='SEARCH-001').matched,false);

const sameSubjectDomains=path.join(temporary,'same-subject-domains');
const sameSubjectDir=path.join(sameSubjectDomains,'enemies','claims');
fs.mkdirSync(sameSubjectDir,{recursive:true});
fs.writeFileSync(path.join(sameSubjectDir,'SUBJECT-001.json'),JSON.stringify({
  ...base,claimId:'SUBJECT-001',subject:'Fleet   spawn timing',claim:'Source A reports one spawn interval.',
  verificationStatus:'EXTERNAL-UNVERIFIED'
}));
fs.writeFileSync(path.join(sameSubjectDir,'SUBJECT-002.json'),JSON.stringify({
  ...base,claimId:'SUBJECT-002',subject:'fleet spawn timing',claim:'Source B reports a different spawn interval.',
  verificationStatus:'USER-PROVIDED',provenance:[{...base.provenance[0],sourceName:'Player notes'}]
}));
const sameSubjectSearch=searchCanonicalClaims({domainsRoot:sameSubjectDomains});
assert.equal(sameSubjectSearch.sameSubjectGroups.length,1,'same-subject claims without a shared conflict ID become candidates');
assert.equal(sameSubjectSearch.sameSubjectGroups[0].candidateType,'SAME_SUBJECT_UNLINKED');
assert.deepEqual(sameSubjectSearch.sameSubjectGroups[0].claims.map(item=>item.claimId),['SUBJECT-001','SUBJECT-002']);
assert.deepEqual(sameSubjectSearch.sameSubjectGroups[0].declaredConflictIds,[]);
const sameSubjectText=renderSameSubjectCandidates(sameSubjectSearch.sameSubjectGroups);
assert.ok(sameSubjectText.includes('NOT CONFIRMED CONFLICTS'));
assert.ok(sameSubjectText.includes('Source A reports one spawn interval.'));
assert.ok(sameSubjectText.includes('Source B reports a different spawn interval.'));
assert.ok(sameSubjectText.includes('Player notes'));
const filteredSubjectSearch=searchCanonicalClaims({domainsRoot:sameSubjectDomains,source:'Player notes'});
assert.equal(filteredSubjectSearch.sameSubjectGroups.length,1,'candidate context is preserved when only one claim matches the filter');
assert.equal(filteredSubjectSearch.sameSubjectGroups[0].claims.find(item=>item.claimId==='SUBJECT-001').matched,false);
assert.ok(renderSameSubjectCandidates(filteredSubjectSearch.sameSubjectGroups).includes('[context; not matched by filter]'));
assert.equal(renderSameSubjectCandidates([]),'');
const unpairedSearch=searchCanonicalClaims({domainsRoot});
assert.deepEqual(unpairedSearch.unpairedClaims.map(item=>item.claimId),['SEARCH-003'],
  'a claim without a conflict ID or same-subject peer is reported as unpaired');
assert.equal(unpairedSearch.unpairedClaims[0].comparisonStatus,'NO_SAME_SUBJECT_MATCH');
const unpairedText=renderUnpairedClaims(unpairedSearch.unpairedClaims);
assert.ok(unpairedText.includes('CLAIMS WITHOUT A SAME-SUBJECT MATCH'));
assert.ok(unpairedText.includes('SEARCH-003'));
assert.ok(unpairedText.includes('Attack speed research increases attack speed.'));
assert.equal(renderUnpairedClaims([]),'');

assert.equal(searchCanonicalClaims({domainsRoot,query:'Attack speed'}).conflictGroups.length,0);
assert.throws(()=>searchCanonicalClaims({domainsRoot,limit:0}),/limit/);
assert.throws(()=>searchCanonicalClaims({domainsRoot,query:null}),/must be a string/);

fs.rmSync(temporary,{recursive:true,force:true});
console.log(JSON.stringify({
  test:'Samantha GKB Canonical Search',
  status:'PASSED',
  canonicalOnly:true,
  querySearch:true,
  multiTermOrderIndependent:true,
  fullSourceMetadataSearch:true,
  classificationFilter:true,
  conflictIdFilter:true,
  relationshipTypeFilter:true,
  relatedClaimFilter:true,
  offsetPagination:true,
  conflictContextAcrossPages:true,
  domainFilter:true,
  subjectFilter:true,
  sourceFilter:true,
  statusFilter:true,
  exactGameVersionFilter:true,
  noResult:true,
  conflictAndProvenanceReturned:true,
  groupedConflictPresentation:true,
  sameSubjectCandidateDiscovery:true,
  sameSubjectCandidateContextPreserved:true,
  noAutomaticConflictInference:true,
  unpairedClaimReporting:true,
  filteredConflictContextPreserved:true,
  noSourceRanking:true,
  deterministicOrder:true,
  limitHandling:true
},null,2));
