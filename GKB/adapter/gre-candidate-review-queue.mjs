import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {summarizeGreReviewQueue} from './gre-review.mjs';
import {parseGreDecisionLog,buildGreControlledImportPreview} from './gre-controlled-import-preview.mjs';

function walk(root){
  if(!fs.existsSync(root))return [];
  const files=[];
  for(const entry of fs.readdirSync(root,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))){
    const full=path.join(root,entry.name);
    if(entry.isDirectory())files.push(...walk(full));
    else if(entry.isFile()&&entry.name.endsWith('.json')&&full.split(path.sep).includes('candidate-claims'))files.push(full);
  }
  return files;
}
export function summarizeCandidateReviewQueues(stagingRoot,{decisionFileName='review-decisions.jsonl'}={}){
  const files=walk(stagingRoot),results=[];
  for(const file of files){
    const relative=path.relative(stagingRoot,file).split(path.sep).join('/');
    try{
      const staging=JSON.parse(fs.readFileSync(file,'utf8'));
      const decisionsPath=path.join(path.dirname(file),decisionFileName);
      const decisions=fs.existsSync(decisionsPath)?parseGreDecisionLog(fs.readFileSync(decisionsPath,'utf8')):[];
      const preview=buildGreControlledImportPreview({staging,decisions});
      const queue=summarizeGreReviewQueue(staging,decisions);
      const counts={total:queue.length,pending:0,approved:0,rejected:0,deferred:0};
      for(const item of queue){
        if(item.decision==='PENDING')counts.pending++;
        else if(item.decision==='APPROVE')counts.approved++;
        else if(item.decision==='REJECT')counts.rejected++;
        else if(item.decision==='DEFER')counts.deferred++;
      }
      results.push({file:relative,decisionLog:fs.existsSync(decisionsPath)?path.relative(stagingRoot,decisionsPath).split(path.sep).join('/'):null,status:'READY',counts,decisionHistory:decisions.length,preview:{approved:preview.approvedCount,canonicalWrites:preview.canonicalWrites}});
    }catch(error){
      results.push({file:relative,status:'NEEDS_ATTENTION',error:error.message,counts:null});
    }
  }
  const counts={files:results.length,ready:results.filter(x=>x.status==='READY').length,needsAttention:results.filter(x=>x.status==='NEEDS_ATTENTION').length,total:0,pending:0,approved:0,rejected:0,deferred:0,decisionHistory:0,previewClaims:0,canonicalWrites:0};
  for(const result of results)if(result.status==='READY'){
    for(const key of ['total','pending','approved','rejected','deferred'])counts[key]+=result.counts[key];
    counts.decisionHistory+=result.decisionHistory;
    counts.previewClaims+=result.preview.approved;
    counts.canonicalWrites+=result.preview.canonicalWrites;
  }
  return {format:'SAMANTHA_GKB_GRE_REVIEW_QUEUE_REPORT',formatVersion:1,counts,results,note:'Read-only queue summary. Decisions are read from append-only logs; latest decision per staging record is displayed. No decisions are created, no statuses are changed, and no canonical files are written.'};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{
    const root=process.argv[2]??'../staging';
    const report=summarizeCandidateReviewQueues(path.resolve(root));
    console.log(JSON.stringify(report,null,2));
    if(report.counts.needsAttention>0)process.exitCode=1;
  }catch(error){console.error(error.message);process.exitCode=1;}
}
