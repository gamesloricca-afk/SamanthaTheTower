import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {validateGreCandidateEnvelope} from './gre-candidate-review.mjs';
import {checkGreEvidenceLinks} from './gre-evidence-link-check.mjs';

function walk(directory){
  if(!fs.existsSync(directory))return [];
  const found=[];
  for(const entry of fs.readdirSync(directory,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))){
    const full=path.join(directory,entry.name);
    if(entry.isDirectory())found.push(...walk(full));
    else if(entry.isFile()&&entry.name.endsWith('.json'))found.push(full);
  }
  return found;
}

export function reviewCandidateDirectory(stagingRoot){
  const files=walk(stagingRoot).filter(file=>file.split(path.sep).includes('candidate-claims'));
  const results=files.map(file=>{
    try{
      const envelope=JSON.parse(fs.readFileSync(file,'utf8'));
      const structural=validateGreCandidateEnvelope(envelope);
      const evidenceLinks=checkGreEvidenceLinks(envelope);
      return {file:path.relative(stagingRoot,file).split(path.sep).join('/'),...structural,evidenceLinks};
    }catch(error){
      return {file:path.relative(stagingRoot,file).split(path.sep).join('/'),format:'SAMANTHA_GKB_CANDIDATE_REVIEW_REPORT',formatVersion:1,status:'NEEDS_ATTENTION',issues:[{severity:'ERROR',code:'FILE_READ_OR_PARSE_FAILED',path:'$',message:error.message}],decisionsCreated:0,automaticApprovals:0,automaticRejections:0,canonicalWrites:0};
    }
  });
  const counts={files:results.length,ready:0,readyWithNotes:0,needsAttention:0,claims:0,sources:0,evidence:0,evidenceLinked:0,evidencePartial:0,evidenceUnresolved:0,decisionsCreated:0,automaticApprovals:0,automaticRejections:0,canonicalWrites:0};
  for(const result of results){
    if(result.status==='READY_FOR_HUMAN_REVIEW')counts.ready++;
    else if(result.status==='READY_FOR_HUMAN_REVIEW_WITH_NOTES')counts.readyWithNotes++;
    else counts.needsAttention++;
    counts.claims+=result.metrics?.claims??0;
    counts.sources+=result.metrics?.sources??0;
    counts.evidence+=result.evidenceLinks?.counts.evidence??0;
    counts.evidenceLinked+=result.evidenceLinks?.counts.linked??0;
    counts.evidencePartial+=result.evidenceLinks?.counts.partial??0;
    counts.evidenceUnresolved+=result.evidenceLinks?.counts.unresolved??0;
  }
  return {format:'SAMANTHA_GKB_BATCH_CANDIDATE_REVIEW_REPORT',formatVersion:1,counts,results,note:'Batch structural and evidence-link triage only. LINKED means traceability markers were found, not semantic proof. No factual adjudication, source ranking, conflict resolution, review decisions, verification changes, or canonical writes.'};
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{
    const root=process.argv[2]??'../staging';
    const report=reviewCandidateDirectory(path.resolve(root));
    console.log(JSON.stringify(report,null,2));
    if(report.counts.needsAttention>0)process.exitCode=1;
  }catch(error){console.error(error.message);process.exitCode=1;}
}
