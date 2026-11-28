import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {checkGreEvidenceLinks} from './gre-evidence-link-check.mjs';
function sectionText(markdown,sectionNumber){
  const lines=markdown.split(/\r?\n/);
  const start=lines.findIndex(line=>new RegExp('^#{1,6}\\s*'+String(sectionNumber)+'(?:[.)\\s:-]|$)','i').test(line.trim()));
  if(start<0)return null;
  const heading=lines[start].match(/^(#{1,6})\s+/),level=heading?heading[1].length:6;
  let end=lines.length;
  for(let i=start+1;i<lines.length;i++){const next=lines[i].match(/^(#{1,6})\s+/);if(next&&next[1].length<=level){end=i;break;}}
  return lines.slice(start,end).join('\n').trim();
}
function evidenceSource(record,evidence){
  const label=evidence.match(/GRE\s+Audit\s+\d+/i)?.[0]?.toLowerCase(),refs=new Set(record.sourceReferences??[]);
  const sources=(record.resolvedSources??[]).filter(source=>refs.has(source.sourceId));
  return label?sources.find(source=>(source.sourceName??'').toLowerCase().includes(label)):sources[0];
}
export function renderGreCandidateReviewPacket(envelope){
  const trace=checkGreEvidenceLinks(envelope),traceById=new Map(trace.records.map(item=>[item.sourceClaimId,item]));
  const lines=['# GRE candidate evidence review packet','', '- Format version: '+(envelope.formatVersion??'not stated'),'- Source snapshot commit: '+(envelope.sourceSnapshot?.commit??'not stated'),'- Candidate claims: '+(envelope.records??[]).length,'','> Human review required. This packet checks source traceability only; it does not establish semantic truth, approve claims, rank sources, or resolve disagreements.',''];
  for(const record of envelope.records??[]){
    const traceRecord=traceById.get(record.sourceClaimId);
    lines.push('## '+(record.sourceClaimId??record.stagingId??'Unidentified candidate'),'');
    lines.push('- Staging ID: '+(record.stagingId??'not stated'));
    lines.push('- Subject: '+(record.subject??'not stated'));
    lines.push('- Classification: '+(record.classification??'not stated'));
    lines.push('- Candidate status: '+(record.reviewStatus??record.status??'not stated'));
    lines.push('- Applicable game version: '+(record.applicableGameVersion??'unknown'),'');
    lines.push('**Candidate statement**','',record.claimText??'No claim text supplied.','');
    lines.push('**Source records**','');
    const refs=new Set(record.sourceReferences??[]);
    for(const source of record.resolvedSources??[])if(refs.has(source.sourceId))lines.push('- **'+source.sourceId+'** — '+(source.sourceName??'Name not stated')+'; type: '+(source.sourceType??'UNKNOWN')+'; version: '+(source.sourceVersion??'not stated')+'; reference: '+(source.sourceReference??'not stated'));
    lines.push('','**Evidence references and traceability**','');
    for(let i=0;i<(record.evidence??[]).length;i++){
      const evidence=record.evidence[i],check=traceRecord?.evidence?.[i];
      lines.push('- Evidence '+(i+1)+': '+evidence,'  - Traceability: **'+(check?.status??'NOT_CHECKED')+'**');
      if(check){
        lines.push('  - Section: '+(check.section??'unresolved')+'; type index: '+(check.typeIndex??'unresolved')+'; type found in source: '+(check.typeFound??false));
        lines.push('  - Subject anchor: '+(check.subjectAnchor??'not resolved')+'; found: '+(check.subjectFound??false)+'; technical-term overlap: '+(check.termCoverage??0));
        if(check.missingTerms?.length)lines.push('  - Terms not located in section: '+check.missingTerms.join(', '));
        if(check.reason)lines.push('  - Note: '+check.reason);
      }
      const source=evidenceSource(record,evidence),sectionMatch=evidence.match(/\bsection\s+(\d+)\b/i);
      const excerpt=source&&sectionMatch?sectionText(source.sourceRecord?.rawMarkdown??source.rawMarkdown??'',sectionMatch[1]):null;
      if(excerpt)lines.push('  - Preserved source section:',...excerpt.split('\n').map(line=>'    '+line));
    }
    if(record.limitations?.length)lines.push('','**Limitations**','',...record.limitations.map(item=>'- '+item));
    lines.push('','**Reviewer assessment**','','- Semantic support: NOT ASSESSED','- Decision: PENDING HUMAN REVIEW','- Conflict handling: retain each source statement separately; do not infer a winner.','','---','');
  }
  lines.push('## Aggregate traceability summary','');
  lines.push('- Claims: '+trace.counts.claims,'- Evidence references: '+trace.counts.evidence,'- Linked: '+trace.counts.linked,'- Partial: '+trace.counts.partial,'- Unresolved: '+trace.counts.unresolved);
  lines.push('','**Important:** LINKED means the expected source locator, section, type index, subject anchor, and term overlap were found. It does not mean the evidence semantically proves the full claim. Reviewers must inspect the preserved source section and assess scope and meaning.');
  return lines.join('\n')+'\n';
}
function walkCandidateFiles(root){
  const files=[];
  if(!fs.existsSync(root))return files;
  for(const entry of fs.readdirSync(root,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))){
    const full=path.join(root,entry.name);
    if(entry.isDirectory())files.push(...walkCandidateFiles(full));
    else if(entry.isFile()&&entry.name.endsWith('.json')&&full.split(path.sep).includes('candidate-claims'))files.push(full);
  }
  return files;
}
export function generateGreCandidateReviewPackets(inputPath,outputDir){
  const stat=fs.statSync(inputPath);
  const root=stat.isDirectory()?inputPath:path.dirname(inputPath);
  const files=stat.isDirectory()?walkCandidateFiles(inputPath):[inputPath];
  const results=[];
  for(const file of files){
    try{
      const envelope=JSON.parse(fs.readFileSync(file,'utf8'));
      const relative=stat.isDirectory()?path.relative(root,file):path.basename(file);
      const output=path.join(outputDir,relative.replace(/\.json$/i,'.md'));
      fs.mkdirSync(path.dirname(output),{recursive:true});
      fs.writeFileSync(output,renderGreCandidateReviewPacket(envelope),'utf8');
      const trace=checkGreEvidenceLinks(envelope);
      results.push({file:path.relative(root,file).split(path.sep).join('/'),output,status:'GENERATED',claims:trace.counts.claims,evidence:trace.counts.evidence,linked:trace.counts.linked,partial:trace.counts.partial,unresolved:trace.counts.unresolved});
    }catch(error){
      results.push({file:path.relative(root,file).split(path.sep).join('/'),status:'NEEDS_ATTENTION',error:error.message});
    }
  }
  const summary={format:'SAMANTHA_GKB_CANDIDATE_REVIEW_PACKET_BATCH',formatVersion:1,counts:{files:results.length,generated:results.filter(x=>x.status==='GENERATED').length,needsAttention:results.filter(x=>x.status==='NEEDS_ATTENTION').length,claims:results.reduce((n,x)=>n+(x.claims??0),0),evidence:results.reduce((n,x)=>n+(x.evidence??0),0),linked:results.reduce((n,x)=>n+(x.linked??0),0),partial:results.reduce((n,x)=>n+(x.partial??0),0),unresolved:results.reduce((n,x)=>n+(x.unresolved??0),0)},results,note:'Packets are reviewer aids only. No semantic adjudication, decisions, verification changes, conflict resolution, or canonical writes.'};
  fs.mkdirSync(outputDir,{recursive:true});
  fs.writeFileSync(path.join(outputDir,'index.json'),JSON.stringify(summary,null,2)+'\n','utf8');
  return summary;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{
    const [input,output]=process.argv.slice(2);
    if(!input||!output)throw new Error('Usage: node gre-candidate-review-packet.mjs <candidate-envelope.json|staging-directory> <output-directory>');
    const report=generateGreCandidateReviewPackets(path.resolve(input),path.resolve(output));
    console.log(JSON.stringify(report,null,2));
    if(report.counts.needsAttention>0)process.exitCode=1;
  }catch(error){console.error(error.message);process.exitCode=1;}
}
