import fs from 'node:fs';import path from 'node:path';import {createHash,randomUUID} from 'node:crypto';import {createRequire} from 'node:module';import {fileURLToPath} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),require=createRequire(path.join(ROOT,'runtime/package.json')),Ajv=require('ajv/dist/2020.js').default,schema=JSON.parse(fs.readFileSync(path.join(ROOT,'schema/claim.schema.json'),'utf8'));
const date=v=>{if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v))return false;const d=new Date(v+'T00:00:00.000Z');return !Number.isNaN(d.getTime())&&d.toISOString().slice(0,10)===v};
const ajv=new Ajv({allErrors:true,strict:true,validateFormats:true});ajv.addFormat('date',{type:'string',validate:date});const valid=ajv.compile(schema),clone=v=>JSON.parse(JSON.stringify(v)),sha=s=>createHash('sha1').update(Buffer.from('blob '+Buffer.byteLength(s)+'\0'+s,'utf8')).digest('hex');
const patchKeys=new Set(['sourceType','sourceName','sourceReference','sourceVersion','evidence','limitations']);
function scan(root){const m=new Map();function walk(d){if(!fs.existsSync(d))return;for(const e of fs.readdirSync(d,{withFileTypes:true})){const f=path.join(d,e.name);if(e.isSymbolicLink())throw Error('Symlink in canonical storage');if(e.isDirectory())walk(f);else if(e.isFile()&&e.name.endsWith('.json')&&f.split(path.sep).includes('claims')){const raw=fs.readFileSync(f,'utf8'),c=JSON.parse(raw);if(!c.claimId||m.has(c.claimId))throw Error('Invalid/duplicate claimId');m.set(c.claimId,{path:f,raw,claim:c})}}}walk(root);return m}
export function amendCanonicalProvenancePreview({preview,domainsRoot=path.join(ROOT,'domains')}){
 if(preview?.format!=='SAMANTHA_GKB_CANONICAL_PROVENANCE_AMENDMENT_PREVIEW'||preview.formatVersion!==1||preview.domain!=='battle-conditions'||!Array.isArray(preview.amendments)||preview.amendmentCount!==7||preview.amendments.length!==7)throw Error('Invalid Domain 03 amendment preview');
 const existing=scan(domainsRoot),seen=new Set(),prepared=[];
 for(const x of preview.amendments){
  if(!/^CLM-D03-SDK-BC-0(2[4-9]|30)$/.test(x.claimId)||seen.has(x.claimId))throw Error('Only unique D03 SDK claims 024–030 are eligible');seen.add(x.claimId);
  const t=existing.get(x.claimId);if(!t||t.claim.domain!=='battle-conditions')throw Error('Missing target '+x.claimId);
  if(sha(t.raw)!==x.expectedBlobSha)throw Error('Stale canonical blob SHA '+x.claimId);
  const old=t.claim.provenance[x.provenanceIndex],p=x.patch,r=x.reviewDecision;
  if(!old||old.sourceType!=='UNKNOWN'||old.sourceVersion!=null||old.evidence!=null)throw Error('Target no longer has incomplete provenance '+x.claimId+' '+JSON.stringify({sourceType:old?.sourceType,sourceVersion:old?.sourceVersion,evidence:old?.evidence,index:x.provenanceIndex}));
  if(r?.decision!=='APPROVE'||!r.reviewer?.trim?.()||!date(r.reviewedAt))throw Error('Explicit APPROVE/reviewer/date required');
  if(!p||Object.keys(p).some(k=>!patchKeys.has(k))||!['OFFICIAL','COMMUNITY','PLAYER_TESTING','OTHER'].includes(p.sourceType))throw Error('Invalid provenance patch');
  for(const k of ['sourceName','sourceReference','sourceVersion','evidence'])if(typeof p[k]!=='string'||!p[k].trim())throw Error('Missing patch '+k);
  if(!Array.isArray(p.limitations)||p.limitations.some(v=>typeof v!=='string'))throw Error('Invalid patch limitations');
  const c=clone(t.claim),previous=clone(old);c.provenance[x.provenanceIndex]={...old,...clone(p)};c.lastReviewedAt=r.reviewedAt;
  c.sourceRecord=c.sourceRecord&&typeof c.sourceRecord==='object'?c.sourceRecord:{};
  c.sourceRecord.provenanceAmendments=[...(c.sourceRecord.provenanceAmendments??[]),{amendmentId:x.amendmentId,reviewer:r.reviewer,amendedAt:r.reviewedAt,note:r.note??'Provenance completion only.',previousProvenance:previous,appliedPatch:clone(p),reviewDecision:clone(r)}];
  if(c.claim!==t.claim.claim||c.subject!==t.claim.subject||c.verificationStatus!==t.claim.verificationStatus||c.applicableGameVersion!==t.claim.applicableGameVersion)throw Error('Amendment changed semantic claim/status');
  if(!valid(c))throw Error('Amended claim schema invalid: '+JSON.stringify(valid.errors));
  prepared.push({x,t,c,previous});
 }
 const records=[];
 for(const a of prepared){if(sha(fs.readFileSync(a.t.path,'utf8'))!==a.x.expectedBlobSha)throw Error('Target changed during amendment');const tmp=path.join(path.dirname(a.t.path),'.amend-'+randomUUID()+'.tmp');fs.writeFileSync(tmp,JSON.stringify(a.c,null,2)+'\n',{flag:'wx'});fs.renameSync(tmp,a.t.path);records.push({claimId:a.x.claimId,status:'AMENDED',previousSourceType:a.previous.sourceType,newSourceType:a.c.provenance[a.x.provenanceIndex].sourceType})}
 return {format:'SAMANTHA_GKB_CANONICAL_PROVENANCE_AMENDMENT_REPORT',formatVersion:1,amendedAt:new Date().toISOString(),summary:{amended:records.length,rejected:0,claimSemanticsChanged:0,verificationStatusesChanged:0},records};
}