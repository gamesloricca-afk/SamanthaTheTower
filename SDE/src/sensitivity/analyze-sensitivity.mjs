function envelope(status,reason,count=0){return {status,method:"one_factor_at_a_time",analysis:"not_computed",reason,assumptions:[],summary:{requestedCount:count,computedCount:0,breakEvenAssumptions:[],selectionImpact:"not_evaluated_no_scalar_score"}};}
export function analyzeSensitivity(request){
 const cfg=request?.sensitivity,items=Array.isArray(cfg?.assumptions)?cfg.assumptions:[];
 if(!cfg?.enabled)return envelope("not_computed","Sensitivity analysis was not requested.");
 if(request.contextStatus!=="complete"||request.accountContext?.status!=="validated"||!["verified","supported"].includes(request.evidence?.status)||request.evidence?.confidence==="Insufficient")return envelope("not_computable","Complete validated account context and sufficient verified/supported evidence are required.",items.length);
 const assumptions=items.map(x=>{
  const common={id:x.id,alternativeId:x.alternativeId,metric:x.metric,valueKind:x.valueKind,unit:x.unit,inputRange:{low:x.low,base:x.base,high:x.high},provenance:x.provenance};
  if(x.valueKind==="benefit_expected"){const low=x.low-x.baseline,base=x.base-x.baseline,high=x.high-x.baseline;return {...common,baseline:x.baseline,outcome:{incrementalBenefit:{low,base,high,unit:x.unit},breakEven:{value:x.baseline,unit:x.unit,withinRange:x.low<=x.baseline&&x.high>=x.baseline},rangeSignal:low>0?"positive_throughout":high<0?"negative_throughout":"crosses_or_touches_zero"}};}
  return {...common,outcome:{costRange:{low:x.low,base:x.base,high:x.high,unit:x.unit},rangeWidth:x.high-x.low,rangeWidthUnit:x.unit,direction:"range_only_no_cost_utility_inference"}};
 });
 const breakEvenAssumptions=assumptions.filter(x=>x.valueKind==="benefit_expected"&&x.outcome.breakEven.withinRange).map(x=>x.id);
 return {status:"computed",method:"one_factor_at_a_time",analysis:"numeric_ranges_no_scalar_score",reason:"Each supported numeric assumption was varied independently; no alternative ranking or weighted score was calculated.",assumptions,summary:{requestedCount:items.length,computedCount:assumptions.length,breakEvenAssumptions,selectionImpact:"not_evaluated_no_scalar_score"}};
}
