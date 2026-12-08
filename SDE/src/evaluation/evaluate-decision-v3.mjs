import { validateRequest } from "../validation/validate-request.mjs";
import { checkFeasibility } from "../feasibility/check-feasibility.mjs";
import { analyzeSensitivity } from "../sensitivity/analyze-sensitivity.mjs";
import { buildEvidenceIndex, resolveEvidenceReference } from "../validation/evidence-manifest.mjs";
const CRITERIA=[["account_fit","Account Fit"],["objective_fit","Objective Fit"],["existing_synergy","Existing Synergy"],["resource_cost","Resource Cost"],["opportunity_cost","Opportunity Cost"],["immediate_value","Immediate Value"],["long_term_value","Long-Term Value"],["reliability","Reliability"],["flexibility","Flexibility"]];
function emptySensitivity(status,reason,count=0){return {status,method:"one_factor_at_a_time",analysis:"not_computed",reason,assumptions:[],summary:{requestedCount:count,computedCount:0,breakEvenAssumptions:[],selectionImpact:"not_evaluated_no_scalar_score"}};}
function calculateEconomicRecovery(alternative,evidenceIndex){
 const coinCosts=alternative.costs.filter(c=>c.costType==="direct"&&/^coins?$/i.test(String(c.resource??"").trim()));
 if(!coinCosts.length)return {status:"not_applicable",farmTimeEquivalent:{status:"not_applicable"},economicPayback:{status:"not_applicable"}};
 const units=new Set(coinCosts.map(c=>c.unit));
 const totalCost=coinCosts.every(c=>typeof c.amount==="number"&&Number.isFinite(c.amount)&&c.amount>=0)?coinCosts.reduce((s,c)=>s+c.amount,0):null;
 const costSourcesValid=coinCosts.every(c=>{const r=resolveEvidenceReference(evidenceIndex,c.provenance?.ref,{allowedOwners:["GKB"],requireEligible:true});return Boolean(r.source&&!r.reason);});
 const cph=alternative.benefits.filter(b=>b.metric==="coins_per_hour"&&b.state==="known");
 if(units.size!==1||totalCost===null||!costSourcesValid||cph.length!==1)return {status:"indeterminate",farmTimeEquivalent:{status:"not_calculated",reason:"A single numeric direct coin cost with eligible GKB provenance and one evidenced coins_per_hour baseline are required."},economicPayback:{status:"not_calculated",reason:"A single numeric direct coin cost with eligible GKB provenance and one evidenced coins_per_hour benefit are required."}};
 const benefit=cph[0],resolved=resolveEvidenceReference(evidenceIndex,benefit.provenance?.ref,{allowedOwners:["GKB","external"],requireEligible:true});
 const baselineSource=resolveEvidenceReference(evidenceIndex,benefit.baselineProvenance?.ref,{allowedOwners:["SJI"],requireEligible:true});
 const costUnit=[...units][0],benefitUnit=String(benefit.unit??"");
 const rateUnit=benefitUnit.endsWith("/hour")?benefitUnit.slice(0,-5):null;
 if(!resolved.source||resolved.reason||!baselineSource.source||baselineSource.reason||rateUnit!==costUnit||typeof benefit.baseline!=="number"||!Number.isFinite(benefit.baseline)||typeof benefit.expected!=="number"||!Number.isFinite(benefit.expected)||typeof benefit.formula!=="string"){
  return {status:"indeterminate",farmTimeEquivalent:{status:"not_calculated",reason:"Coin cost and CPH units, numeric values, formula, and eligible GKB provenance must reconcile."},economicPayback:{status:"not_calculated",reason:"Coin cost and CPH units, numeric values, formula, and eligible GKB provenance must reconcile."}};
 }
 const incremental=benefit.expected-benefit.baseline;
 const farmTimeEquivalent=benefit.baseline>0
  ?{status:"calculated",hours:totalCost/benefit.baseline,meaning:"time_to_earn_an_amount_equal_to_the_upgrade_cost_at_baseline_CPH"}
  :{status:"not_calculated",reason:"Baseline CPH must be greater than zero."};
 const economicPayback=incremental>0
  ?{status:"calculated",hours:totalCost/incremental,meaning:"time_for_incremental_CPH_to_generate_coins_equal_to_the_upgrade_cost"}
  :{status:"not_recoverable_from_supplied_incremental_CPH",reason:"Incremental CPH is zero or negative; no positive economic payback can be calculated."};
 return {status:"calculated",coinCost:totalCost,unit:costUnit,baselineCPH:benefit.baseline,expectedCPH:benefit.expected,incrementalCPH:incremental,rateUnit:benefitUnit,farmTimeEquivalent,economicPayback};
}
export function evaluateLabPurchaseOptions(alternatives, accountContext, threshold = 10, objective = "") {
 const fact=(accountContext?.facts??[]).find(x=>x?.field==="coins_per_hour_10_run"&&x.state==="known");
 const cph=fact?.value;
 if(typeof cph!=="number"||!Number.isFinite(cph)||cph<=0)return {status:"unavailable",reason:"A positive ten-run CPH baseline is not available.",threshold,options:[],guidance:"Continue the comparison using available Lab costs; do not block other recommendations."};
 const labDecision=/lab/i.test(String(objective??""));
 const options=(alternatives??[]).filter(a=>labDecision||a.category==="Lab"||a.domain==="Lab"||/lab/i.test(String(a.label??a.id??""))).map(a=>{
  const costs=(a.costs??[]).filter(c=>c.costType==="direct"&&/^coins?$/i.test(String(c.resource??"").trim()));
  if(!costs.length||!costs.every(c=>typeof c.amount==="number"&&Number.isFinite(c.amount)&&c.amount>=0))return null;
  const cost=costs.reduce((sum,c)=>sum+c.amount,0);
  return {alternativeId:a.id,label:a.label,cost,unit:costs[0].unit??"Coins",purchaseRatio:cost/cph,estimatedFarmingHours:cost/cph,source:"GKB_cost_and_SJI_recent_10_run_CPH"};
 }).filter(Boolean);
 if(!options.length)return {status:"unavailable",reason:"No Lab alternative with a numeric direct Coin cost was supplied from GKB.",cph,threshold,options:[],guidance:"No Lab price comparison could be made; other decision analysis continues."};
 const expensive=options.filter(x=>x.purchaseRatio>=threshold);
 if(!expensive.length)return {status:"within_threshold",cph,threshold,options,guidance:"All supplied Lab options are below the alternative-suggestion threshold."};
 const target=expensive.sort((a,b)=>b.purchaseRatio-a.purchaseRatio)[0];
 const suggested=options.filter(x=>x.alternativeId!==target.alternativeId).sort((a,b)=>a.purchaseRatio-b.purchaseRatio)[0]??null;
 return {status:"alternative_suggested",cph,threshold,targetLab:target,suggestedAlternative:suggested,options,guidance:suggested?`The target Lab costs at least ${threshold} times the latest-ten-run CPH; consider ${suggested.label} instead.`:"The target Lab is at least ten times the latest-ten-run CPH and no other priced Lab was supplied; consider deferring the purchase."};
}
export function evaluateDecision(request){
 const errors=validateRequest(request);
 if(errors.length)return {schemaVersion:"2.0.0",requestId:String(request?.requestId??"unknown"),policyVersion:"2.0.0",status:"invalid_input",recommendation:null,objective:String(request?.objective?.description??""),inputs:{},sources:[],accountContext:{},alternatives:[],costBenefit:[],opportunityCost:[],riskAndUncertainty:[],criteriaAndWeights:{criteria:CRITERIA.map(([id,label])=>({id,label})),weighting:"not_configured_no_scalar_score"},sensitivity:emptySensitivity("not_computable","Input validation failed; sensitivity was not evaluated.",request?.sensitivity?.assumptions?.length??0),confidence:"Insufficient",reasoning:["Input validation failed; no decision was evaluated."],conditionsThatCouldChangeRecommendation:["Supply a request conforming to the supported input schema and policy version."],calculationTrace:[{step:"input_validation",result:"failed",errors}],limitations:["No recommendation was produced from invalid input."],errors};
 const evidenceIndex=buildEvidenceIndex(request.evidence.sources);
 const evaluated=request.alternatives.map(alt=>{const feasibility=checkFeasibility(alt,request.constraints,request.evidence.sources,request.accountContext);const criteria=CRITERIA.map(([id,label])=>{const entries=alt.criteria.filter(x=>x.criterionId===id);return {criterionId:id,label,assessment:entries.length===1?entries[0].assessment:entries.length===0?"unknown":"conflicting",evidence:entries};});return {id:alt.id,label:alt.label,feasibility,criteria,costs:alt.costs,benefits:alt.benefits,risks:alt.risks,economicRecovery:calculateEconomicRecovery(alt,evidenceIndex)};});
 const feasible=evaluated.filter(x=>x.feasibility.status==="feasible");
 const unresolvedContext=["partial","missing","conflicting","unsupported","stale"].includes(request.contextStatus)||["partial","missing","conflicting","unsupported","stale"].includes(request.accountContext.status);
 const materialUnknown=evaluated.some(x=>x.criteria.some(c=>["unknown","conflicting","unsupported"].includes(c.assessment)));
 const hardUnresolved=evaluated.some(x=>x.feasibility.status==="indeterminate");
 let status="comparative_only",recommendation=null;
 if(feasible.length===0)status="abstained";
 else if(feasible.length===1&&evaluated.length>1&&!unresolvedContext&&!materialUnknown&&!hardUnresolved&&request.evidence.confidence!=="Insufficient"&&["verified","supported"].includes(request.evidence.status)){status="recommendation";recommendation={alternativeId:feasible[0].id,basis:"sole_feasible_option"};}
 else if(request.evidence.confidence==="Insufficient"||unresolvedContext||hardUnresolved)status="abstained";
 const allCosts=evaluated.flatMap(a=>a.costs.map(c=>({alternativeId:a.id,...c})));
 const allBenefits=evaluated.flatMap(a=>a.benefits.map(b=>{let incremental={status:"not_calculated",reason:"A numeric baseline, expected value, unit, explicit formula, and provenance are required."};const resolved=resolveEvidenceReference(evidenceIndex,b.provenance?.ref,{requireEligible:true});if(b.state==="known"&&typeof b.baseline==="number"&&typeof b.expected==="number"&&typeof b.unit==="string"&&typeof b.formula==="string"&&resolved.source&&!resolved.reason)incremental={status:"calculated",value:b.expected-b.baseline,unit:b.unit,formula:b.formula,provenance:b.provenance};return {alternativeId:a.id,...b,incremental};}));
 const allRisks=evaluated.flatMap(a=>a.risks.map(r=>({alternativeId:a.id,...r})));
 const reasons=status==="recommendation"?["Only one alternative satisfies all declared hard constraints; no weighted score was used."]:status==="abstained"?["A safe recommendation cannot be made from the supplied feasibility, context, or evidence state."]:["Alternatives are presented as a multidimensional comparison; no approved weighting policy permits scalar ranking."];
 const conditions=["A validated account-context update may change feasibility or account fit.","New or corrected GKB/REL evidence may change criteria assessments.","An approved, versioned weighting policy may enable a governed ranking in a future policy version."];
 const sensitivity=analyzeSensitivity(request);
 const labPurchaseAssessment=evaluateLabPurchaseOptions(request.alternatives,request.accountContext,10,request.objective.description);
 return {schemaVersion:"2.0.0",requestId:request.requestId,policyVersion:request.policyVersion,status,recommendation,labPurchaseAssessment,objective:request.objective.description,inputs:{contextStatus:request.contextStatus,alternativeIds:evaluated.map(a=>a.id),constraintCount:request.constraints.length},sources:request.evidence.sources,accountContext:request.accountContext,alternatives:evaluated,costBenefit:allBenefits,opportunityCost:allCosts.filter(c=>c.costType==="opportunity"),riskAndUncertainty:allRisks,sensitivity,criteriaAndWeights:{criteria:CRITERIA.map(([id,label])=>({id,label})),weighting:"not_configured_no_scalar_score"},confidence:status==="abstained"?"Insufficient":request.evidence.confidence,reasoning:reasons,conditionsThatCouldChangeRecommendation:conditions,calculationTrace:[{step:"input_validation",result:"passed",detail:"Request structure, registered evidence provenance, version, range provenance, and target alignment validated."},{step:"hard_constraints",result:evaluated.map(a=>({alternativeId:a.id,status:a.feasibility.status,checks:a.feasibility.checks}))},{step:"incremental_benefits",result:allBenefits.map(b=>({alternativeId:b.alternativeId,metric:b.metric,incremental:b.incremental}))},{step:"sensitivity_analysis",result:sensitivity.status,method:sensitivity.method,assumptions:sensitivity.assumptions,summary:sensitivity.summary},{step:"scoring",result:"not_performed",detail:"No approved numeric weights, normalization, or cross-resource conversion exists."},{step:"selection",result:status,detail:"Sensitivity analysis does not rank alternatives or alter the sole-feasible-option selection rule."}],limitations:["SDE does not retrieve or validate upstream SJI, GKB, or REL data.","No numeric weights, scalar score, probability, or cross-resource conversion is configured.","Sensitivity is conditional on caller-supplied source-supported ranges; SDE does not independently verify source claims.","Sensitivity outputs do not create a utility score, rank alternatives, or change feasibility.","No end-to-end Samantha integration is claimed."]};
}
