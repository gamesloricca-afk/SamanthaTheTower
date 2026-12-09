import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';import {fileURLToPath} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),require=createRequire(path.join(ROOT,'runtime/package.json')),Ajv=require('ajv/dist/2020.js').default,schema=JSON.parse(fs.readFileSync(path.join(ROOT,'schema/claim.schema.json'),'utf8')),valid=new Ajv({allErrors:true,strict:true,validateFormats:false}).compile(schema),clone=v=>JSON.parse(JSON.stringify(v));
const date=v=>{if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v))return false;const d=new Date(v+'T00:00:00.000Z');return !Number.isNaN(d.getTime())&&d.toISOString().slice(0,10)===v};
export function buildCanonicalClaimFromReviewedSourceEvidence(e,r){
 if(e?.recordKind!=='REVIEWED_EXTERNAL_SOURCE_ENVELOPE'||e.formatVersion!==1||r?.decision!=='APPROVE'||!r.reviewer?.trim?.()||!date(r.reviewedAt))throw Error('Reviewed source envelope and explicit APPROVE required');
 const s=e.source,c=r.canonical;const registry=JSON.parse(fs.readFileSync(path.join(ROOT,'domains/canonical-domain-registry.json'),'utf8'));const allowedDomains=new Set(registry.domains.flatMap(x=>[x.domainId,x.label]));
 if(!s||!['OFFICIAL','COMMUNITY','PLAYER_TESTING','OTHER'].includes(s.sourceType)||!c||!allowedDomains.has(c.domain)||c.classification!=='OBJECTIVE')throw Error('Invalid source type or canonical domain/classification');
 for(const k of ['sourceName','sourceReference','evidence'])if(typeof s[k]!=='string'||!s[k].trim())throw Error('Source '+k+' required');
 if(s.sourceVersion!==null&&s.sourceVersion!==undefined&&typeof s.sourceVersion!=='string')throw Error('Invalid sourceVersion');
 if(s.publicationDate!==null&&!date(s.publicationDate))throw Error('Invalid publicationDate');
 if(!date(s.retrievedAt)||!Array.isArray(s.limitations))throw Error('Invalid source dates/limitations');
 for(const k of ['claimId','subject','claim'])if(typeof c[k]!=='string'||!c[k].trim())throw Error('canonical.'+k+' required');
 const status=c.verificationStatus??'EXTERNAL-UNVERIFIED';if(!['VERIFIED','USER-PROVIDED','EXTERNAL-UNVERIFIED','HYPOTHESIS','CONFLICTING','SUPERSEDED'].includes(status))throw Error('Invalid status');
 if(status==='VERIFIED'&&!(typeof c.evidence==='string'&&c.evidence.trim()))throw Error('VERIFIED requires evidence');
 if(status==='CONFLICTING'&&!c.conflict)throw Error('CONFLICTING requires conflict metadata');
 const claim={claimId:c.claimId,domain:c.domain,subject:c.subject,claim:c.claim,classification:c.classification,verificationStatus:status,applicableGameVersion:c.applicableGameVersion??null,lastReviewedAt:r.reviewedAt,
 provenance:[{sourceType:s.sourceType,...(typeof s.sourceId==='string'&&s.sourceId.trim()?{sourceId:s.sourceId}:{}),sourceName:s.sourceName,sourceReference:s.sourceReference,sourceVersion:s.sourceVersion??null,sdkPackage:null,sdkVersion:null,publicationDate:s.publicationDate??null,retrievedAt:s.retrievedAt,evidence:s.evidence,limitations:clone(s.limitations)}],
 relatedClaims:Array.isArray(c.relatedClaims)?clone(c.relatedClaims):[],relationships:Array.isArray(c.relationships)?clone(c.relationships):[],
 limitations:['Created from an explicitly reviewed external source evidence envelope.','Verification is scoped to the source and applicable version recorded here; later versions are not inferred.',...(c.limitations??[])],sourceRecord:{sourceEvidenceEnvelope:clone(e),reviewDecision:clone(r)}};
 if(c.conflict)claim.conflict=clone(c.conflict);if(Array.isArray(c.supersedesClaimIds))claim.supersedesClaimIds=clone(c.supersedesClaimIds);
 if(!valid(claim))throw Error('Canonical schema invalid: '+JSON.stringify(valid.errors));return claim;
}