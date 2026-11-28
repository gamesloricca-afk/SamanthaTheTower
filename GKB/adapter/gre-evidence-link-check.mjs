/**
 * Conservative evidence-link checks for staged GRE claims.
 * Checks source/section/type/term traceability only; never judges semantic entailment.
 */
const STOP_WORDS=new Set(['The','the','This','that','with','from','into','and','for','are','was','were','has','have','metadata','export','declares','declared','records','recorded','fields','field','methods','method','selected','complete','listed','list','followed','section','type','audit','GRE','enum','struct','members','member','inspected','declaration','declarations']);
function nonEmpty(value){return typeof value==='string'&&value.trim().length>0;}
function extractSection(markdown,sectionNumber){
  const lines=markdown.split(/\r?\n/);
  const start=lines.findIndex(line=>new RegExp('^#{1,6}\\s*'+String(sectionNumber)+'(?:[.)\\s:-]|$)','i').test(line.trim()));
  if(start<0)return null;
  const startHeading=lines[start].match(/^(#{1,6})\s+/);
  const startLevel=startHeading?startHeading[1].length:6;
  let end=lines.length;
  for(let i=start+1;i<lines.length;i++){
    const heading=lines[i].match(/^(#{1,6})\s+/);
    if(heading&&heading[1].length<=startLevel){end=i;break;}
  }
  return lines.slice(start,end).join('\n');
}
function technicalTerms(text){
  const tokens=text.match(/[A-Za-z][A-Za-z0-9_]*/g)??[];
  return [...new Set(tokens.filter(token=>
    !STOP_WORDS.has(token)&&token.length>2&&
    (/[a-z][A-Z]/.test(token)||/^[A-Z][A-Za-z0-9_]*$/.test(token))
  ))];
}
function sourceText(source){return source?.sourceRecord?.rawMarkdown??source?.rawMarkdown??'';}
export function checkGreEvidenceLinks(envelope){
  const records=Array.isArray(envelope?.records)?envelope.records:[];
  const results=[];
  for(const record of records){
    const resolved=Array.isArray(record?.resolvedSources)?record.resolvedSources:[];
    const refs=new Set(Array.isArray(record?.sourceReferences)?record.sourceReferences:[]);
    const sources=resolved.filter(source=>refs.has(source?.sourceId));
    const evidenceResults=(Array.isArray(record?.evidence)?record.evidence:[]).map((evidence,index)=>{
      if(!nonEmpty(evidence))return {evidenceIndex:index,status:'UNRESOLVED',reason:'Evidence text is empty.'};
      const sectionMatch=evidence.match(/\bsection\s+(\d+)\b/i);
      const typeMatch=evidence.match(/\btype\s*#?\s*(\d+)\b/i);
      const auditMatch=evidence.match(/GRE\s+Audit\s+\d+/i);
      if(!sectionMatch||!typeMatch)return {evidenceIndex:index,status:'MANUAL_REVIEW_REQUIRED',reason:'No parseable section number and type index; source semantics require human inspection.'};
      let candidates=sources;
      if(auditMatch){
        const label=auditMatch[0].toLowerCase();
        candidates=sources.filter(source=>
          (nonEmpty(source?.sourceName)&&source.sourceName.toLowerCase().includes(label))||
          sourceText(source).toLowerCase().includes(label)
        );
      }
      if(candidates.length!==1)return {evidenceIndex:index,status:'UNRESOLVED',reason:candidates.length===0?'Evidence source label did not resolve to exactly one referenced source.':'Evidence source label is ambiguous.',candidateSourceIds:candidates.map(x=>x.sourceId)};
      const source=candidates[0];
      const section=extractSection(sourceText(source),sectionMatch[1]);
      if(!section)return {evidenceIndex:index,status:'UNRESOLVED',reason:'Referenced section heading was not found in preserved source text.',sourceId:source.sourceId,section:Number(sectionMatch[1])};
      const typeIndex=Number(typeMatch[1]);
      const typeSourceIds=sources.filter(item=>new RegExp('\\bType\\s*#?\\s*'+typeIndex+'\\b','i').test(sourceText(item))).map(item=>item.sourceId);
      const typeFound=typeSourceIds.length>0;
      const subject=nonEmpty(record?.subject)?record.subject.trim():'';
      const subjectAnchor=technicalTerms(subject)[0]??subject.split(/\s+/)[0]??'';
      const subjectFound=subjectAnchor.length>0&&section.toLowerCase().includes(subjectAnchor.toLowerCase());
      const terms=technicalTerms(record?.claimText??'');
      const matchedTerms=terms.filter(term=>section.toLowerCase().includes(term.toLowerCase()));
      const termCoverage=terms.length?matchedTerms.length/terms.length:0;
      const status=typeFound&&subjectFound&&termCoverage>=0.6?'LINKED':'PARTIAL';
      return {evidenceIndex:index,status,sourceId:source.sourceId,section:Number(sectionMatch[1]),typeIndex,typeFound,typeSourceIds,subjectAnchor,subjectFound,termCoverage:Number(termCoverage.toFixed(3)),matchedTerms,missingTerms:terms.filter(term=>!matchedTerms.includes(term)),reason:status==='LINKED'?'Source locator, section, type index, subject anchor, and technical-term overlap were found. Semantic support still requires human review.':'One or more traceability checks were not satisfied; inspect the source manually.'};
    });
    const linked=evidenceResults.filter(x=>x.status==='LINKED').length;
    const partial=evidenceResults.filter(x=>x.status==='PARTIAL').length;
    const unresolved=evidenceResults.filter(x=>x.status==='UNRESOLVED'||x.status==='MANUAL_REVIEW_REQUIRED').length;
    results.push({sourceClaimId:record?.sourceClaimId??null,subject:record?.subject??null,counts:{evidence:evidenceResults.length,linked,partial,unresolved},status:linked===evidenceResults.length&&evidenceResults.length>0?'TRACEABLE_WITH_MANUAL_SEMANTIC_REVIEW':linked||partial?'PARTIAL_TRACEABILITY':'UNRESOLVED',evidence:evidenceResults});
  }
  return {format:'SAMANTHA_GKB_EVIDENCE_LINK_REPORT',formatVersion:1,records:results,counts:{claims:results.length,evidence:results.reduce((n,x)=>n+x.counts.evidence,0),linked:results.reduce((n,x)=>n+x.counts.linked,0),partial:results.reduce((n,x)=>n+x.counts.partial,0),unresolved:results.reduce((n,x)=>n+x.counts.unresolved,0)},note:'Traceability only. LINKED does not mean the evidence semantically proves the full claim. Human review remains required; no decisions, status changes, conflict resolution, or canonical writes are performed.'};
}
