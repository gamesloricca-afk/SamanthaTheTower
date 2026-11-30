/**
 * Samantha GKB — GRE evidence staging adapter.
 * Read-only ingestion: no canonical writes, no automatic approvals, no conflict resolution.
 * Node.js >=20. Uses only built-in modules.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import {matchIncomingKnowledge,readCanonicalKnowledge,readStagedKnowledge} from './pre-ingestion-duplicate-guard.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const GKB_ROOT = path.resolve(HERE, '..');
const DEFAULT_SNAPSHOT = path.join(GKB_ROOT, 'staging/gre-source-snapshot/TestAccount-b338cc2b');
const DEFAULT_OUTPUT = path.join(GKB_ROOT, 'staging/gre-import');
const SOURCE_REPOSITORY = 'gamesloricca-afk/SamanthaTheTower';
const SOURCE_BRANCH = 'TestAccount';
const PINNED_SOURCE_COMMIT = 'b338cc2b529be355c34bca3c4c516d6f4b14a312';
const SNAPSHOT_MANIFEST_BLOB_SHA = '9d9f2fb1ce6664dbe743bba9ac0af3081f19ec63';

const DOMAIN_MAP = new Map([
  ['01 Game Fundamentals','game-fundamentals'],['02 Enemies','enemies'],
  ['03 Battle Conditions','battle-conditions'],['04 Combat Mechanics','combat-mechanics'],
  ['05 Ultimate Weapons','ultimate-weapons'],['06 Workshop','workshop'],
  ['07 Workshop Enhancements','workshop-enhancements'],['08 Research','research'],
  ['09 Modules','modules'],['10 Cards and Masteries','cards-and-masteries'],
  ['11 Bots','bots'],['12 Guardians','guardians'],['13 Perks','perks'],
  ['14 Relics','relics'],['15 Vault','vault'],['16 Economy and Progression','economy-and-progression'],
  ['17 Formulas and Calculations','formulas-and-calculations'],
  ['18 Strategy Interactions','strategies-and-build-interactions'],
  ['19 Version History','game-version-history'],
  ['20 Experimental and Community','experimental-and-community-knowledge']
]);

function sha(value) { return createHash('sha256').update(value).digest('hex'); }
function listMarkdown(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(name => name.endsWith('.md')).sort().map(name => path.join(dir,name));
}
function readText(file) { return fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n'); }
function gitBlobSha(file) {
  const raw=fs.readFileSync(file,'utf8');
  return createHash('sha1').update('blob '+Buffer.byteLength(raw)+'\0').update(raw).digest('hex');
}
function validatePinnedSnapshot(snapshotDir,claimFiles,sourceFiles,conflictFiles,{allowDynamicSnapshot=false}={}) {
  const manifestPath=path.join(snapshotDir,'snapshot-manifest.json');
  if(!fs.existsSync(manifestPath)) throw new Error('Pinned GRE snapshot manifest is missing');
  const manifestRaw=fs.readFileSync(manifestPath,'utf8');
  const manifestSha=createHash('sha1').update('blob '+Buffer.byteLength(manifestRaw)+'\0').update(manifestRaw).digest('hex');
  if(!allowDynamicSnapshot && manifestSha!==SNAPSHOT_MANIFEST_BLOB_SHA) throw new Error('Pinned GRE snapshot manifest identity mismatch');
  let manifest;
  try { manifest=JSON.parse(manifestRaw); } catch(error) { throw new Error('Pinned GRE snapshot manifest is invalid JSON: '+error.message); }
  if(manifest.format!=='SAMANTHA_GKB_GRE_SOURCE_SNAPSHOT'||manifest.formatVersion!==1||
     manifest.repository!==SOURCE_REPOSITORY||manifest.branch!==SOURCE_BRANCH||
     !/^[a-f0-9]{40}$/.test(manifest.commit??'')) {
    throw new Error('GRE snapshot identity is invalid or does not match the configured repository/branch');
  }
  if(!allowDynamicSnapshot && manifest.commit!==PINNED_SOURCE_COMMIT) {
    throw new Error('Pinned GRE snapshot commit mismatch');
  }
  if(!Array.isArray(manifest.files)) throw new Error('Pinned GRE snapshot manifest files must be an array');
  const actual=[...claimFiles,...sourceFiles,...conflictFiles]
    .map(file=>path.relative(snapshotDir,file).split(path.sep).join('/')).sort();
  const entries=[...manifest.files].sort((a,b)=>String(a.path).localeCompare(String(b.path)));
  if(entries.length!==actual.length||entries.some((entry,index)=>entry.path!==actual[index])) {
    throw new Error('Pinned GRE snapshot file inventory mismatch');
  }
  const seen=new Set();
  for(const entry of entries) {
    if(seen.has(entry.path)||!/^[a-f0-9]{40}$/.test(entry.gitBlobSha??'')) throw new Error('Pinned GRE snapshot manifest contains a duplicate or invalid file entry: '+entry.path);
    seen.add(entry.path);
    const file=path.join(snapshotDir,...entry.path.split('/'));
    if(gitBlobSha(file)!==entry.gitBlobSha) throw new Error('Pinned GRE snapshot file integrity mismatch: '+entry.path);
  }
  return manifest;
}
export function findUnknownMetadataKeys(markdown,knownKeys) {
  return unknownMetadataKeys(markdown,new Set(knownKeys));
}
function section(markdown, heading) {
  const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const match = markdown.match(new RegExp('^##\\s+'+escaped+'\\s*\\n([\\s\\S]*?)(?=^##\\s+|(?![\\s\\S]))','m'));
  return match ? match[1].trim() : '';
}
function field(markdown, label) {
  const re = new RegExp('^\\s*-\\s*'+label.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+':\\s*(.*)$','mi');
  return markdown.match(re)?.[1]?.trim() ?? null;
}
function metadataKeys(markdown) {
  const header = markdown.split(/^##\s+/m,1)[0];
  return [...header.matchAll(/^\s*-\s+([^:\n]+):/gm)].map(match=>match[1].trim());
}
function unknownMetadataKeys(markdown, known) {
  return metadataKeys(markdown).filter(key=>!known.has(key));
}
const CLAIM_META_KEYS = new Set(['Claim ID','Domain','Subject','Claim type','Verification status','Game version/build','SDK version','Source ID','Source IDs','Source ID(s)','Source ref','Source date','Access date','Source version/ref','Publication/update date','Publication date','Publication date shown','Additional source ID','Related records']);
const SOURCE_META_KEYS = new Set(['Source ID','Title','Title/name','Publisher/platform','Publisher','Author','Author/maintainer','Platform','Source type','URL','Repository','Version','Inspected commit','Commit date','Package license','Node requirement','Game version/build','Game version/build scope','Game version context','Game version stated','Game version/build represented by the inspected damage-reduction routines','Access date','Page publication/update date','Publication date','Publication date shown','Last checked date stated by page','License/attribution','Authority assessment','Recency assessment','Page section','Claim','Claims','Conflict','Report','Section','Post heading','Original question','Replies','Page publication/update date','Source files','Source binary name in manifest','Original binary availability','SHA-256 recorded in manifest','Binary size recorded','GRE metadata format','Source version/ref','Branch/ref inspected','Publication/update date']);
const CONFLICT_META_KEYS = new Set(['Conflict ID','Domain','Subject','State','Game version alignment']);
function inlineId(value) {
  return value?.match(/`([A-Z0-9][A-Z0-9-]+)`/)?.[1] ?? null;
}
function idsFrom(markdown, label) {
  const lines = markdown.split('\n');
  const found = [];
  let active = false;
  for (const line of lines) {
    if (new RegExp('^\\s*-\\s*'+label+'\\s*:', 'i').test(line)) {
      active = true;
      const id = inlineId(line);
      if (id) found.push(id);
      continue;
    }
    if (active && /^\s{2,}-\s+/.test(line)) {
      const id = inlineId(line);
      if (id) found.push(id);
      continue;
    }
    if (active && line.trim() && !/^\s/.test(line)) active = false;
  }
  return [...new Set(found)];
}
function cleanDomain(value) {
  if (!value) return null;
  const normalized = value.replace(/^\d{2}\s*[—-]\s*/,'').trim();
  for (const [label,id] of DOMAIN_MAP) if (label.replace(/^\d{2}\s*/,'') === normalized) return {label,id};
  return null;
}
function cleanInlineCode(value) { return typeof value==='string' ? value.replace(/^`([^`]*)`$/,'$1') : value; }
function parseSource(file, root) {
  const raw = readText(file);
  const sourceField = field(raw,'Source ID');
  const sourceId = inlineId(sourceField) ?? sourceField?.replace(/[`]/g,'') ?? path.basename(file,'.md');
  return {
    sourceId,
    sourceName: field(raw,'Title/name') ?? field(raw,'Title') ?? sourceId,
    sourceTypeLabel: field(raw,'Source type'),
    unknownMetadataFields: unknownMetadataKeys(raw,SOURCE_META_KEYS),
    sourceType: 'UNKNOWN',
    authorOrMaintainer: field(raw,'Author/maintainer'),
    sourceReference: field(raw,'Repository') ?? field(raw,'URL') ?? field(raw,'Source URL'),
    sourceVersion: cleanInlineCode(field(raw,'Version')),
    metadataFormatVersion: field(raw,'GRE metadata format')?.match(/v[0-9.]+/i)?.[0] ?? field(raw,'GRE metadata format'),
    branchRef: field(raw,'Branch/ref inspected'),
    inspectedCommit: field(raw,'Inspected commit'),
    publicationDate: raw.match(/^\s*-\s*(?:Page )?Publication(?:\/update)? date(?: shown)?:\s*(.*)$/mi)?.[1]?.trim() ?? field(raw,'Commit date') ?? field(raw,'Source date'),
    retrievedAt: field(raw,'Access date'),
    gameVersion: field(raw,'Game version/build') ?? field(raw,'Game version/build scope') ?? field(raw,'Game version context') ?? field(raw,'Game version stated') ?? field(raw,'Game version/build represented by the inspected damage-reduction routines') ?? field(raw,'Game version'),
    license: field(raw,'Package license') ?? field(raw,'License'),
    limitations: section(raw,'Limitations').split('\n').filter(x=>x.trim()).map(x=>x.replace(/^[-*]\s*/,'')),
    sourceRecord: { relativePath:path.relative(root,file).split(path.sep).join('/'), rawMarkdown:raw }
  };
}
function parseClaim(file, root) {
  const raw = readText(file);
  const sourceDomain = field(raw,'Domain');
  const domainLabels = (sourceDomain ?? '').split(';').map(x=>x.trim()).filter(Boolean);
  const domains = domainLabels.map(cleanDomain).filter(Boolean);
  const domain = domains.length===1 ? domains[0] : null;
  const claimField = field(raw,'Claim ID');
  const claimId = inlineId(claimField) ?? claimField?.replace(/[`]/g,'') ?? path.basename(file,'.md');
  const sourceRefs = [...new Set((raw.match(/`SRC-[A-Z0-9-]+`/g) ?? []).map(x=>x.slice(1,-1)))];
  const sourceVerificationLabel = field(raw,'Verification status');
  const claimType = field(raw,'Claim type');
  const gameVersion = field(raw,'Game version/build');
  const sdkVersion = cleanInlineCode(field(raw,'SDK version'));
  const sourceVersionRef = field(raw,'Source version/ref');
  const metadataVersion = sourceVersionRef?.match(/GRE metadata format\s+(v[0-9.]+)/i)?.[1] ?? null;
  const publicationDate = field(raw,'Publication/update date') ?? field(raw,'Publication date') ?? field(raw,'Source date');
  const accessDate = field(raw,'Access date');
  const related = [...new Set((raw.match(/`CLM-[A-Z0-9-]+`/g) ?? []).map(x=>x.slice(1,-1)).filter(x=>x!==claimId))];
  const conflicts = [...new Set((raw.match(/`CNF-[A-Z0-9-]+`/g) ?? []).map(x=>x.slice(1,-1)))];
  const evidence = section(raw,'Evidence').split('\n').filter(x=>x.trim()).map(x=>x.replace(/^[-*]\s*/,'')); 
  const limitations = section(raw,'Limitations').split('\n').filter(x=>x.trim()).map(x=>x.replace(/^[-*]\s*/,'')); 
  return {
    recordKind:'GRE_CLAIM',
    sourceClaimId:claimId,
    domainSourceLabel:sourceDomain,
    domainCandidate:domain?.id ?? null,
    domainCandidates:[...new Set(domains.map(x=>x.id))],
    domainLabel:domain?.label ?? null,
    subject:field(raw,'Subject'),
    claimText:section(raw,'Claim content').replace(/^\s*\n|\n\s*$/g,'') || null,
    classificationCandidate:['OBJECTIVE','SENTIMENT'].includes(claimType) ? claimType : null,
    sourceVerificationLabel,
    provisionalVerificationStatus:'EXTERNAL-UNVERIFIED',
    reviewStatus:'PENDING_REVIEW',
    sourceGameVersion:gameVersion,
    sourceSdkVersion:sdkVersion,
    sourceMetadataVersion:metadataVersion,
    sourceVersionRef,
    sourcePublicationDate:publicationDate,
    sourceAccessDate:accessDate,
    sourceReferences:[...new Set(sourceRefs)],
    evidence,
    relatedSourceClaimIds:related,
    sourceConflictIds:conflicts,
    limitations,
    unknownMetadataFields:unknownMetadataKeys(raw,CLAIM_META_KEYS),
    sourceRecord:{relativePath:path.relative(root,file).split(path.sep).join('/'),rawMarkdown:raw,parsedFields:{claimId,sourceDomain,claimType,sourceVerificationLabel,gameVersion,sdkVersion,sourceVersionRef,metadataVersion,publicationDate,accessDate}}
  };
}
function parseConflict(file, root) {
  const raw = readText(file);
  const claimsSection = section(raw,'Claims involved');
  const related = [...new Set((claimsSection.match(/`CLM-[A-Z0-9-]+`/g) ?? []).map(x=>x.slice(1,-1)))];
  return {
    recordKind:'GRE_CONFLICT',
    sourceConflictId:inlineId(field(raw,'Conflict ID')) ?? field(raw,'Conflict ID')?.replace(/[`]/g,'') ?? path.basename(file,'.md'),
    unknownMetadataFields:unknownMetadataKeys(raw,CONFLICT_META_KEYS),
    domainSourceLabel:field(raw,'Domain'),
    domainCandidate:cleanDomain(field(raw,'Domain'))?.id ?? null,
    domainCandidates:cleanDomain(field(raw,'Domain')) ? [cleanDomain(field(raw,'Domain')).id] : [],
    subject:field(raw,'Subject'),
    conflictState:field(raw,'State'),
    gameVersionAlignment:field(raw,'Game version alignment'),
    relatedSourceClaimIds:related,
    reviewStatus:'PENDING_REVIEW',
    provisionalVerificationStatus:'EXTERNAL-UNVERIFIED',
    sourceRecord:{relativePath:path.relative(root,file).split(path.sep).join('/'),rawMarkdown:raw}
  };
}
function deterministicId(kind, sourceId, relativePath, sourceCommit) {
  return 'GRE-'+sha([sourceCommit,kind,sourceId,relativePath].join('|')).slice(0,24);
}

export function buildGreStaging({snapshotDir=DEFAULT_SNAPSHOT,retrievedAt=new Date().toISOString().slice(0,10),allowDynamicSnapshot=false}={}) {
  if (typeof retrievedAt!=='string'||! /^\d{4}-\d{2}-\d{2}$/.test(retrievedAt)||Number.isNaN(Date.parse(retrievedAt+'T00:00:00.000Z'))||new Date(retrievedAt+'T00:00:00.000Z').toISOString().slice(0,10)!==retrievedAt) throw new TypeError('retrievedAt must be a real YYYY-MM-DD date');
  const claimsDir=path.join(snapshotDir,'claims'), sourcesDir=path.join(snapshotDir,'sources'), conflictsDir=path.join(snapshotDir,'conflicts');
  const claimFiles=listMarkdown(claimsDir), sourceFiles=listMarkdown(sourcesDir), conflictFiles=listMarkdown(conflictsDir);
  const snapshotManifest=validatePinnedSnapshot(snapshotDir,claimFiles,sourceFiles,conflictFiles,{allowDynamicSnapshot});
  const sourceRepository=snapshotManifest.repository;
  const sourceBranch=snapshotManifest.branch;
  const sourceCommit=snapshotManifest.commit;
  const sources=sourceFiles.map(file=>parseSource(file,snapshotDir));
  const sourceById=new Map();
  const duplicateSourceIds=[];
  for(const source of sources){if(sourceById.has(source.sourceId)) duplicateSourceIds.push(source.sourceId); else sourceById.set(source.sourceId,source);}
  const claimRecords=claimFiles.map(file=>parseClaim(file,snapshotDir));
  const conflictRecords=conflictFiles.map(file=>parseConflict(file,snapshotDir));
  const claimIds=new Set(), duplicateClaimIds=[];
  for(const claim of claimRecords){if(claimIds.has(claim.sourceClaimId)) duplicateClaimIds.push(claim.sourceClaimId); claimIds.add(claim.sourceClaimId);}
  const unresolvedSourceReferences=[];
  const unknownFieldRecords=[];
  for(const source of sources) if(source.unknownMetadataFields.length) unknownFieldRecords.push({recordId:source.sourceId,fields:source.unknownMetadataFields,rawPreserved:true});
  for(const claim of claimRecords){
    claim.unresolvedSourceReferences=claim.sourceReferences.filter(id=>!sourceById.has(id));
    for(const id of claim.unresolvedSourceReferences) unresolvedSourceReferences.push({claimId:claim.sourceClaimId,sourceId:id});
    claim.resolvedSources=claim.sourceReferences.filter(id=>sourceById.has(id)).map(id=>sourceById.get(id));
    claim.sourceSnapshot={repository:sourceRepository,branch:sourceBranch,commit:sourceCommit,relativePath:claim.sourceRecord.relativePath,retrievedAt};
    claim.stagingId=deterministicId('CLAIM',claim.sourceClaimId,claim.sourceRecord.relativePath,sourceCommit);
    claim.stagingStatus='PENDING_REVIEW';
    claim.sourceSnapshot.retrievedAt=retrievedAt;
    if(claim.unknownMetadataFields.length) unknownFieldRecords.push({recordId:claim.sourceClaimId,fields:claim.unknownMetadataFields,rawPreserved:true});
  }
  const conflictById=new Map(conflictRecords.map(conflict=>[conflict.sourceConflictId,conflict]));
  const unresolvedClaimConflictReferences=[];
  for(const claim of claimRecords) {
    claim.resolvedConflicts=[];
    for(const id of claim.sourceConflictIds) {
      const conflict=conflictById.get(id);
      if(!conflict) unresolvedClaimConflictReferences.push({claimId:claim.sourceClaimId,conflictId:id});
      else claim.resolvedConflicts.push({
        sourceConflictId:conflict.sourceConflictId,
        relatedSourceClaimIds:[...conflict.relatedSourceClaimIds],
        conflictState:conflict.conflictState,
        sourceRecord:conflict.sourceRecord
      });
    }
  }
  const unresolvedConflictReferences=[];
  for(const conflict of conflictRecords){
    conflict.unresolvedClaimReferences=conflict.relatedSourceClaimIds.filter(id=>!claimIds.has(id));
    for(const id of conflict.unresolvedClaimReferences) unresolvedConflictReferences.push({conflictId:conflict.sourceConflictId,claimId:id});
    conflict.stagingId=deterministicId('CONFLICT',conflict.sourceConflictId,conflict.sourceRecord.relativePath,sourceCommit);
    conflict.sourceSnapshot={repository:sourceRepository,branch:sourceBranch,commit:sourceCommit,relativePath:conflict.sourceRecord.relativePath,retrievedAt};
    conflict.stagingStatus='PENDING_REVIEW';
    if(conflict.unknownMetadataFields.length) unknownFieldRecords.push({recordId:conflict.sourceConflictId,fields:conflict.unknownMetadataFields,rawPreserved:true});
  }
  const duplicateIds=[...duplicateClaimIds.map(id=>({kind:'CLAIM',id})),...duplicateSourceIds.map(id=>({kind:'SOURCE',id}))];
  const unmappedDomainRecords=[...claimRecords.filter(x=>!x.domainCandidates?.length).map(x=>x.sourceClaimId),...conflictRecords.filter(x=>!x.domainCandidates?.length).map(x=>x.sourceConflictId)];
  const records=[...claimRecords,...conflictRecords];
  const preIngestionMatchReport=matchIncomingKnowledge({
    incomingRecords:claimRecords,
    canonicalRecords:readCanonicalKnowledge(),
    stagingRecords:readStagedKnowledge()
  });
  const matchByIncomingId=new Map(preIngestionMatchReport.results.map(item=>[item.incomingId,item]));
  for(const claim of claimRecords){
    claim.preIngestionMatch=matchByIncomingId.get(claim.sourceClaimId)??null;
  }
  const reviewQueue={
    format:'SAMANTHA_GKB_REVIEW_QUEUE',formatVersion:1,
    records:records.map(record=>({
      stagingRecordId:record.stagingId,
      recordKind:record.recordKind,
      sourceSubject:record.subject??null,
      sourcePredicate:null,
      sourceValue:record.claimText??null,
      sourceVerification:record.sourceVerificationLabel??record.conflictState??null,
      decision:'PENDING',
      canonical:null,
      sourceContext:record
    }))
  };
  const report={
    format:'SAMANTHA_GKB_GRE_IMPORT_REPORT',formatVersion:1,
    sourceSnapshot:{repository:sourceRepository,branch:sourceBranch,commit:sourceCommit,retrievedAt},
    counts:{
      claimsParsed:claimRecords.length,sourcesParsed:sources.length,conflictsParsed:conflictRecords.length,
      recordsStaged:records.length,invalid:duplicateIds.length+unmappedDomainRecords.length+unresolvedSourceReferences.length+unresolvedConflictReferences.length+unresolvedClaimConflictReferences.length,
      unmappedDomain:unmappedDomainRecords.length,missingSource:unresolvedSourceReferences.length,
      unresolvedConflictReference:unresolvedConflictReferences.length,unresolvedClaimConflictReference:unresolvedClaimConflictReferences.length,unknownFields:unknownFieldRecords.reduce((sum,item)=>sum+item.fields.length,0),rawSourceRecordsPreserved:sources.length+records.length,
      pending:records.length,automaticApprovals:0,canonicalWrites:0,
      preIngestionMatchCounts:preIngestionMatchReport.summary.counts,
      preIngestionMatchComparisons:preIngestionMatchReport.summary.candidateComparisons
    },
    duplicateIds,unmappedDomainRecords,unresolvedSourceReferences,unresolvedConflictReferences,unresolvedClaimConflictReferences,
    unknownFieldRecords,unknownFieldDetection:'TOP_LEVEL_METADATA_KEYS_ONLY; complete raw Markdown retained for all source records',
    preIngestionMatchReport,
    limitations:[
      'GRE source verification labels are retained verbatim and are not promoted to Samantha verification status.',
      'All source types remain UNKNOWN until attribution is explicitly reviewed.',
      'Game version, SDK version, metadata version, publication date, and retrieval date remain separate.',
      'Conflicting source statements remain separate; no source is ranked or selected.',
      'This report validates staged Markdown records, not live-game mechanics.'
    ],
    status:duplicateIds.length||unmappedDomainRecords.length||unresolvedSourceReferences.length||unresolvedConflictReferences.length||unresolvedClaimConflictReferences.length?'REVIEW_REQUIRED':'STAGED'
  };
  return {
    format:'SAMANTHA_GKB_GRE_STAGING',formatVersion:1,
    sourceSnapshot:{...report.sourceSnapshot,manifestFormat:snapshotManifest.format,manifestVersion:snapshotManifest.formatVersion},
    sources,
    records,
    reviewQueue,
    preIngestionMatchReport,
    report
  };
}

export function writeGreStaging({snapshotDir=DEFAULT_SNAPSHOT,outputDir=DEFAULT_OUTPUT,retrievedAt=new Date().toISOString().slice(0,10),allowDynamicSnapshot=false}={}) {
  const result=buildGreStaging({snapshotDir,retrievedAt,allowDynamicSnapshot});
  fs.mkdirSync(outputDir,{recursive:true});
  fs.writeFileSync(path.join(outputDir,'gre-staging.json'),JSON.stringify({format:result.format,formatVersion:result.formatVersion,sourceSnapshot:result.sourceSnapshot,sources:result.sources,records:result.records,preIngestionMatchReport:result.preIngestionMatchReport},null,2)+'\n');
  fs.writeFileSync(path.join(outputDir,'gre-review-queue.json'),JSON.stringify(result.reviewQueue,null,2)+'\n');
  fs.writeFileSync(path.join(outputDir,'gre-import-report.json'),JSON.stringify(result.report,null,2)+'\n');
  return result.report;
}

if(process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const [snapshotDir,outputDir,retrievedAt,...flags]=process.argv.slice(2);
  const allowDynamicSnapshot=flags.includes('--allow-dynamic-snapshot');
  const allowReviewRequired=flags.includes('--allow-review-required');
  const report=writeGreStaging({snapshotDir:snapshotDir??DEFAULT_SNAPSHOT,outputDir:outputDir??DEFAULT_OUTPUT,retrievedAt:retrievedAt??new Date().toISOString().slice(0,10),allowDynamicSnapshot});
  console.log(JSON.stringify(report,null,2));
  if(report.status!=='STAGED'&&!allowReviewRequired) process.exitCode=1;
}
