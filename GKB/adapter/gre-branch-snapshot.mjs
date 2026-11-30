/**
 * Build a reproducible, read-only snapshot of GRE Evidence from a checked-out
 * TestAccount ref, plus an index of GRE structural domain exports.
 *
 * Usage:
 * node ../adapter/gre-branch-snapshot.mjs <gre-root> <snapshot-dir> <output-dir> <commit-sha> <branch> <retrieved-at>
 */
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';

const REPOSITORY='gamesloricca-afk/SamanthaTheTower';
const EXPECTED_BRANCH='TestAccount';
const sha1Blob=bytes=>createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
const sha256=bytes=>createHash('sha256').update(bytes).digest('hex');
const validDate=value=>typeof value==='string'&&/^\\d{4}-\\d{2}-\\d{2}$/.test(value)&&
  !Number.isNaN(new Date(value+'T00:00:00.000Z').getTime())&&
  new Date(value+'T00:00:00.000Z').toISOString().slice(0,10)===value;

function listMatching(dir,pattern){
  if(!fs.existsSync(dir))return [];
  return fs.readdirSync(dir,{withFileTypes:true})
    .filter(entry=>entry.isFile()&&pattern.test(entry.name))
    .map(entry=>path.join(dir,entry.name)).sort();
}
function copyAndRecord(files,sourceRoot,snapshotRoot){
  const entries=[];
  for(const file of files){
    const relative=path.relative(sourceRoot,file).split(path.sep).join('/');
    const target=path.join(snapshotRoot,...relative.split('/'));
    fs.mkdirSync(path.dirname(target),{recursive:true});
    const bytes=fs.readFileSync(file);
    fs.writeFileSync(target,bytes);
    entries.push({path:relative.replace(/^EVIDENCE\\//,''),gitBlobSha:sha1Blob(bytes)});
  }
  return entries;
}
function walkFiles(dir,allowedExtensions){
  if(!fs.existsSync(dir))return [];
  const found=[];
  for(const entry of fs.readdirSync(dir,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))){
    const full=path.join(dir,entry.name);
    if(entry.isSymbolicLink())throw new Error('Symlink not permitted in GRE source snapshot: '+full);
    if(entry.isDirectory())found.push(...walkFiles(full,allowedExtensions));
    else if(entry.isFile()&&allowedExtensions.has(path.extname(entry.name).toLowerCase()))found.push(full);
  }
  return found;
}
export function buildGreBranchSnapshot({greRoot,snapshotDir,outputDir,commit,branch,retrievedAt}){
  if(branch!==EXPECTED_BRANCH)throw new Error('Only the TestAccount source branch is accepted');
  if(typeof commit!=='string'||!/^[a-f0-9]{40}$/.test(commit))throw new TypeError('A full 40-character source commit SHA is required');
  if(!validDate(retrievedAt))throw new TypeError('retrievedAt must be a valid YYYY-MM-DD date');
  const evidenceRoot=path.join(greRoot,'EVIDENCE');
  for(const folder of ['claims','sources','conflicts']){
    if(!fs.existsSync(path.join(evidenceRoot,folder)))throw new Error('Missing GRE Evidence folder: '+folder);
  }
  fs.rmSync(snapshotDir,{recursive:true,force:true});
  fs.mkdirSync(snapshotDir,{recursive:true});
  const claimFiles=listMatching(path.join(evidenceRoot,'claims'),/^CLM-.*\\.md$/);
  const sourceFiles=listMatching(path.join(evidenceRoot,'sources'),/^SRC-.*\\.md$/);
  const conflictFiles=listMatching(path.join(evidenceRoot,'conflicts'),/^CNF-.*\\.md$/);
  if(!claimFiles.length||!sourceFiles.length)throw new Error('GRE Evidence snapshot must contain claim and source records');
  const allFiles=[...claimFiles,...sourceFiles,...conflictFiles];
  const files=copyAndRecord(allFiles,evidenceRoot,snapshotDir);
  const manifest={
    format:'SAMANTHA_GKB_GRE_SOURCE_SNAPSHOT',
    formatVersion:1,
    repository:REPOSITORY,
    branch,
    commit,
    retrievedAt,
    files
  };
  fs.writeFileSync(path.join(snapshotDir,'snapshot-manifest.json'),JSON.stringify(manifest,null,2)+'\\n');
  const supportedExtensions=new Set(['.md','.json','.txt','.py']);
  const domainRoots=['1','2','3'].map(folder=>path.join(greRoot,folder));
  const domainFiles=domainRoots.flatMap(dir=>walkFiles(dir,supportedExtensions));
  const auditFiles=walkFiles(path.join(greRoot,'AUDIT'),supportedExtensions);
  const evidenceReportFiles=walkFiles(path.join(evidenceRoot,'reports'),supportedExtensions);
  const rootReadmes=['readme.txt','AUDIT/README.md','EVIDENCE/README.md']
    .map(relative=>path.join(greRoot,relative)).filter(file=>fs.existsSync(file));
  const describeFiles=files=>files.map(file=>{
    const bytes=fs.readFileSync(file);
    return {
      path:path.relative(path.dirname(greRoot),file).split(path.sep).join('/'),
      sizeBytes:bytes.length,
      sha256:sha256(bytes),
      extension:path.extname(file).toLowerCase()
    };
  });
  const domainExports=describeFiles(domainFiles);
  const auditDocuments=describeFiles(auditFiles);
  const evidenceReports=describeFiles(evidenceReportFiles);
  const readmeDocuments=describeFiles(rootReadmes);
  const index={
    format:'SAMANTHA_GKB_GRE_DOMAIN_EXPORT_INDEX',
    formatVersion:1,
    source:{repository:REPOSITORY,branch,commit,retrievedAt},
    counts:{
      evidenceClaims:claimFiles.length,
      evidenceSources:sourceFiles.length,
      evidenceConflicts:conflictFiles.length,
      structuralDomainFiles:domainExports.length,
      auditDocumentFiles:auditDocuments.length,
      evidenceReportFiles:evidenceReports.length,
      readmeDocuments:readmeDocuments.length
    },
    domainExports,
    auditDocuments,
    evidenceReports,
    readmeDocuments,
    policy:{
      sourceFilesAreNotCanonicalClaims:true,
      metadataDeclarationsAreNotRuntimeProof:true,
      rawEvidenceMarkdownPreservedInSnapshot:true,
      structuralFilesAreAddressedByImmutableSourceCommit:true
    }
  };
  fs.mkdirSync(outputDir,{recursive:true});
  fs.writeFileSync(path.join(outputDir,'gre-domain-export-index.json'),JSON.stringify(index,null,2)+'\\n');
  return {snapshotDir,outputDir,manifest,index};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{
    const [greRoot,snapshotDir,outputDir,commit,branch,retrievedAt]=process.argv.slice(2);
    if(!greRoot||!snapshotDir||!outputDir||!commit||!branch||!retrievedAt)
      throw new Error('Usage: node ../adapter/gre-branch-snapshot.mjs <gre-root> <snapshot-dir> <output-dir> <commit-sha> <branch> <retrieved-at>');
    const result=buildGreBranchSnapshot({greRoot,snapshotDir,outputDir,commit,branch,retrievedAt});
    console.log(JSON.stringify({
      status:'SNAPSHOT_READY',
      source:result.index.source,
      counts:result.index.counts,
      manifestFileCount:result.manifest.files.length,
      snapshotDir,
      outputDir
    },null,2));
  }catch(error){
    console.error(JSON.stringify({status:'FAILED',error:error.message},null,2));
    process.exitCode=1;
  }
}
