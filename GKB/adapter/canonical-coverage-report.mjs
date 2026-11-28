import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {searchCanonicalClaims} from './canonical-search.mjs';

const HERE=path.dirname(fileURLToPath(import.meta.url));
const ROOT=path.resolve(HERE,'..');
const DEFAULT_REGISTRY=path.join(ROOT,'domains/canonical-domain-registry.json');
const DEFAULT_DOMAINS=path.join(ROOT,'domains');

export function buildCanonicalCoverageReport({registryPath=DEFAULT_REGISTRY,domainsRoot=DEFAULT_DOMAINS,limit=1000}={}){
  const registry=JSON.parse(fs.readFileSync(registryPath,'utf8'));
  if(!Array.isArray(registry.domains))throw new TypeError('Canonical domain registry must contain a domains array');
  const canonical=searchCanonicalClaims({domainsRoot,limit});
  const claims=canonical.results;
  const byDomain=new Map(registry.domains.map(domain=>[domain.domainId,[]]));
  const unregistered=[];
  for(const claim of claims){
    if(byDomain.has(claim.domain))byDomain.get(claim.domain).push(claim);
    else unregistered.push(claim);
  }
  const domains=registry.domains.map(domain=>{
    const records=byDomain.get(domain.domainId);
    const verificationStatuses={};
    let provenanceEntries=0,missingEvidence=0,missingSourceReference=0,unknownSourceType=0,relationshipCount=0,conflictClaimCount=0;
    const subjects=new Set();
    for(const claim of records){
      verificationStatuses[claim.verificationStatus]=(verificationStatuses[claim.verificationStatus]??0)+1;
      subjects.add(claim.subject);
      if(claim.conflict?.conflictId)conflictClaimCount++;
      relationshipCount+=(claim.relationships??[]).length;
      for(const source of claim.provenance??[]){
        provenanceEntries++;
        if(!source.evidence)missingEvidence++;
        if(!source.sourceReference)missingSourceReference++;
        if(!source.sourceType||source.sourceType==='UNKNOWN')unknownSourceType++;
      }
    }
    return {
      domainId:domain.domainId,
      label:domain.label,
      canonicalClaimCount:records.length,
      distinctSubjectCount:subjects.size,
      verificationStatuses,
      provenanceEntries,
      provenanceWithoutEvidence:missingEvidence,
      provenanceWithoutSourceReference:missingSourceReference,
      unknownSourceTypeEntries:unknownSourceType,
      relationshipCount,
      conflictClaimCount,
      coverageState:records.length?'HAS_CANONICAL_RECORDS':'NO_CANONICAL_RECORDS'
    };
  });
  const totals=domains.reduce((out,item)=>{
    out.domains+=1;
    out.domainsWithClaims+=item.canonicalClaimCount>0?1:0;
    out.domainsWithoutClaims+=item.canonicalClaimCount===0?1:0;
    out.claims+=item.canonicalClaimCount;
    out.subjects+=item.distinctSubjectCount;
    out.provenanceEntries+=item.provenanceEntries;
    out.provenanceWithoutEvidence+=item.provenanceWithoutEvidence;
    out.provenanceWithoutSourceReference+=item.provenanceWithoutSourceReference;
    out.unknownSourceTypeEntries+=item.unknownSourceTypeEntries;
    out.relationships+=item.relationshipCount;
    out.conflictClaims+=item.conflictClaimCount;
    return out;
  },{domains:0,domainsWithClaims:0,domainsWithoutClaims:0,claims:0,subjects:0,provenanceEntries:0,provenanceWithoutEvidence:0,provenanceWithoutSourceReference:0,unknownSourceTypeEntries:0,relationships:0,conflictClaims:0});
  const verificationStatuses={};
  for(const claim of claims)verificationStatuses[claim.verificationStatus]=(verificationStatuses[claim.verificationStatus]??0)+1;
  return {
    format:'SAMANTHA_GKB_CANONICAL_COVERAGE_REPORT',
    formatVersion:1,
    scope:{registryPath:path.relative(ROOT,registryPath).split(path.sep).join('/'),domainsRoot:path.relative(ROOT,domainsRoot).split(path.sep).join('/'),canonicalOnly:true,limit,truncated:canonical.truncated},
    totals:{...totals,verificationStatuses},
    domains,
    unregisteredDomainClaims:unregistered.map(claim=>({claimId:claim.claimId,domain:claim.domain,file:claim.file})),
    limitations:[
      'This is a storage coverage inventory, not a measure of game-knowledge completeness.',
      'A domain with zero canonical records is not evidence that the game has no mechanics in that domain.',
      'Staged, pending, rejected, deferred, and preview claims are excluded from canonical coverage.',
      'Source counts and verification labels do not rank source authority or establish factual correctness.',
      ...(canonical.truncated?['The canonical search result reached the configured result limit; counts may be incomplete.']:[])
    ]
  };
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{
    const report=buildCanonicalCoverageReport();
    console.log(JSON.stringify(report,null,2));
  }catch(error){console.error(error.message);process.exitCode=1;}
}
