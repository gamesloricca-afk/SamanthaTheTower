"use strict";

const DEFAULT_MANIFEST = require("../schemas/uap-schema-snapshot.json");
const DEFAULT_REGISTRY = require("../schemas/version-registry.json");

const STATUS = Object.freeze({
  VALID:"VALID", VALID_WITH_WARNINGS:"VALID_WITH_WARNINGS",
  PARTIALLY_AVAILABLE:"PARTIALLY_AVAILABLE", INVALID:"INVALID",
  PARSE_FAILED:"PARSE_FAILED", UNSUPPORTED_SCHEMA:"UNSUPPORTED_SCHEMA",
  UNSUPPORTED_VERSION:"UNSUPPORTED_VERSION", VERSION_UNKNOWN:"VERSION_UNKNOWN"
});
const FIELD_STATE = Object.freeze({
  PRESENT_VALIDATED:"PRESENT_VALIDATED",
  PRESENT_USER_REPORTED:"PRESENT_USER_REPORTED",
  CONFLICTED:"CONFLICTED",
  PLAYER_DECLARED_JSON_DISCREPANCY:"PLAYER_DECLARED_JSON_DISCREPANCY"
});
const BLOCKED = new Set(["__proto__","prototype","constructor"]);
const isObject = v => v !== null && typeof v === "object" && !Array.isArray(v);
const own = (o,k) => Object.prototype.hasOwnProperty.call(o,k);
const typeOf = v => v === null ? "null" : Array.isArray(v) ? "array" : typeof v;
const clone = v => {
  if (Array.isArray(v)) return v.map(clone);
  if (!isObject(v)) return v;
  const out = Object.create(null);
  for (const k of Object.keys(v)) out[k]=clone(v[k]);
  return out;
};
const bytes = s => typeof Buffer!=="undefined" ? Buffer.byteLength(s,"utf8") : new TextEncoder().encode(s).length;
const safeParts = p => {
  if (typeof p!=="string" || !p.trim()) throw new Error("unsafe path");
  const parts=p.replace(/\[(\d+)\]/g,".$1").split(".");
  if (!parts.length || parts.some(x=>!x || BLOCKED.has(x))) throw new Error("unsafe path");
  return parts;
};
const DATA_DOMAINS = new Set((DEFAULT_MANIFEST.canonicalUapDomains||[]).filter(d=>!["validation_report","missing_and_unknown_information"].includes(d)));
function assertDataPath(path) { const parts=safeParts(path); if(!DATA_DOMAINS.has(parts[0])) throw new Error("unsafe path: not a UAP data domain"); return parts; }
function setPath(root,path,value) {
  const parts=safeParts(path); let node=root;
  for(let i=0;i<parts.length-1;i++){
    const key=parts[i];
    if(!isObject(node[key]) && !Array.isArray(node[key])) node[key]=Object.create(null);
    node=node[key];
  }
  node[parts[parts.length-1]]=clone(value);
}
function getPath(root,path) {
  const parts=safeParts(path); let node=root;
  for(const key of parts){ if(node===null || node===undefined || !own(Object(node),key)) return undefined; node=node[key]; }
  return node;
}
function stableEqual(a,b) {
  if(a===b) return true;
  if(typeof a!==typeof b || a===null || b===null) return false;
  if(Array.isArray(a)||Array.isArray(b)) return Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((x,i)=>stableEqual(x,b[i]));
  if(isObject(a)||isObject(b)){
    if(!isObject(a)||!isObject(b)) return false;
    const ak=Object.keys(a).sort(), bk=Object.keys(b).sort();
    return ak.length===bk.length && ak.every((k,i)=>k===bk[i]&&stableEqual(a[k],b[k]));
  }
  return false;
}
function emptyUap() {
  const u=Object.create(null);
  for(const d of DEFAULT_MANIFEST.canonicalUapDomains||[]) if(!["validation_report","missing_and_unknown_information"].includes(d)) u[d]=Object.create(null);
  u.validation_report=Object.create(null);
  u.missing_and_unknown_information={missing:[],unknown:[],conflicting:[]};
  u.provenance=Object.create(null);
  u.correction_history=[];
  return u;
}
function baseReport() {
  return {errors:[],warnings:[],missing:[],unknown:[],checks:{rootFields:0,rootTypes:0,arrayContracts:0,nestedContracts:0,crossReferences:0}};
}
function result(status,report,extra={}) { return {status,report,...extra}; }
function findRegistryEntry(data,registry) {
  return (registry.schemas||[]).find(s=>{
    const v=s.gameVersion||{};
    return data.ExportVersion===v.ExportVersion && data.VersionNumber===v.VersionNumber && data.DataVersion===v.DataVersion;
  })||null;
}
function validateInputObject(data,manifest,report) {
  const declared=new Set();
  const roots=Array.isArray(manifest.rootFields)?manifest.rootFields:[];
  const groups=manifest.sourceGroups||{};
  for(const entry of roots){
    const [name,expected,groupName]=entry;
    declared.add(name); report.checks.rootFields++;
    if(!own(data,name)){ report.missing.push({path:name,code:"ROOT_FIELD_MISSING"}); continue; }
    report.checks.rootTypes++;
    const actual=typeOf(data[name]);
    if(expected && actual!==expected) report.errors.push({code:"ROOT_TYPE_MISMATCH",path:name,message:"Expected "+expected+", received "+actual});
    const group=groups[groupName];
    if(group && group.uapDomain && !manifest.canonicalUapDomains.includes(group.uapDomain)) report.errors.push({code:"MANIFEST_DOMAIN_INVALID",path:name,message:"Manifest group points to unknown UAP domain"});
  }
  for(const k of Object.keys(data)) if(!declared.has(k)) report.unknown.push({path:k,type:typeOf(data[k])});
  for(const [name,contract] of Object.entries(manifest.arrayContracts||{})){
    if(!own(data,name)) continue;
    report.checks.arrayContracts++;
    if(!Array.isArray(data[name])) { report.errors.push({code:"ARRAY_EXPECTED",path:name,message:"Expected array"}); continue; }
    const [observedLength,itemType,min,max]=contract;
    if(data[name].length!==observedLength) report.warnings.push({code:"OBSERVED_ARRAY_LENGTH_DIFFERENCE",path:name,message:"Observed fixture length was "+observedLength+"; received "+data[name].length+". This is a warning, not a universal invariant."});
    data[name].forEach((v,i)=>{
      if(typeOf(v)!==itemType) report.errors.push({code:"ARRAY_ITEM_TYPE",path:name+"["+i+"]",message:"Expected "+itemType+", received "+typeOf(v)});
      if(typeof min==="number"&&typeof max==="number"&&typeof v==="number"&&(v<min||v>max)) report.errors.push({code:"ARRAY_ITEM_RANGE",path:name+"["+i+"]",message:"Value outside "+min+".."+max});
    });
  }
  const moduleRecords=[];
  for(const key of ["ModuleInventory","ModuleEquipped"]){
    if(Array.isArray(data[key])) data[key].forEach((m,i)=>moduleRecords.push([m,key+"["+i+"]"]));
  }
  if(Array.isArray(data.AssistModuleSlots)) data.AssistModuleSlots.forEach((s,i)=>{if(isObject(s)&&s.EquippedModule!==null&&s.EquippedModule!==undefined) moduleRecords.push([s.EquippedModule,"AssistModuleSlots["+i+"].EquippedModule"]);});
  for(const [m,p] of moduleRecords){
    report.checks.nestedContracts++;
    if(!isObject(m)){report.errors.push({code:"MODULE_RECORD_INVALID",path:p,message:"Expected object"});continue;}
    if(typeof m.Guid!=="string"||!m.Guid.trim()) report.errors.push({code:"MODULE_GUID_INVALID",path:p+".Guid",message:"Guid must be a non-empty string"});
    for(const [field,itemType] of [["Effects","number"],["EffectLocked","boolean"]]){
      if(!Array.isArray(m[field])||m[field].length!==8||m[field].some(x=>typeof x!==itemType)) report.errors.push({code:"MODULE_ARRAY_INVALID",path:p+"."+field,message:field+" must contain exactly eight "+itemType+" values"});
    }
  }
  validateCrossReferences(data,report,manifest);
}
function validateCrossReferences(data,report,manifest=DEFAULT_MANIFEST) {
  const check=()=>{report.checks.crossReferences++;};
  const error=(code,path,message)=>report.errors.push({code,path,message});
  const warning=(code,path,message)=>report.warnings.push({code,path,message});

  const moduleRecords=[];
  for(const key of ["ModuleInventory","ModuleEquipped"]) {
    if(Array.isArray(data[key])) data[key].forEach((item,index)=>moduleRecords.push([item,key+"["+index+"]"]));
  }
  if(Array.isArray(data.AssistModuleSlots)) data.AssistModuleSlots.forEach((slot,index)=>{
    if(isObject(slot)&&slot.EquippedModule!==null&&slot.EquippedModule!==undefined) moduleRecords.push([slot.EquippedModule,"AssistModuleSlots["+index+"].EquippedModule"]);
  });
  const guidSet=new Set();
  let guidCount=0;
  for(const [item,path] of moduleRecords) {
    if(!isObject(item)||typeof item.Guid!=="string"||!item.Guid.trim()) continue;
    check(); guidCount++;
    if(guidSet.has(item.Guid)) error("MODULE_GUID_DUPLICATE",path+".Guid","Module GUID must be unique across inventory, equipped, and assist slots.");
    guidSet.add(item.Guid);
  }

  const hasCompleteModuleSources=["ModuleInventory","ModuleEquipped","AssistModuleSlots"].every(key=>Array.isArray(data[key]));
  if(Array.isArray(data.ModulePresets)) data.ModulePresets.forEach((preset,index)=>{
    if(!isObject(preset)) return;
    for(const field of ["PrimaryModuleGuids","AssistModuleGuids"]) {
      if(!Array.isArray(preset[field])) continue;
      preset[field].forEach((guid,slotIndex)=>{
        if(guid===null||guid===undefined||guid==="") return;
        check();
        const path="ModulePresets["+index+"]."+field+"["+slotIndex+"]";
        if(typeof guid!=="string") warning("MODULE_PRESET_GUID_UNRESOLVED",path,"Preset GUID is not a string; retained without normalization.");
        else if(!hasCompleteModuleSources) warning("MODULE_PRESET_GUID_RESOLUTION_INCOMPLETE",path,"Module source collections are incomplete; preset reference was not classified as missing.");
        else if(!guidSet.has(guid)) warning("MODULE_PRESET_GUID_UNRESOLVED",path,"Preset GUID did not resolve in the available module collections; this is advisory until source completeness is authoritative.");
      });
    }
  });

  const globalTargets={
    WorkshopIndex:["WorkshopPresets","WorkshopPreset"],
    CardsIndex:["CardPresets","CardsPresets"],
    BotsIndex:["BotPresets"],
    ModulesIndex:["ModulePresets"],
    GuardiansIndex:["GuardianPresets"]
  };
  if(Array.isArray(data.GlobalPresets)) data.GlobalPresets.forEach((preset,index)=>{
    if(!isObject(preset)) return;
    for(const [field,candidates] of Object.entries(globalTargets)) {
      if(!own(preset,field)||preset[field]===null||preset[field]===undefined) continue;
      const target=candidates.find(name=>Array.isArray(data[name]));
      if(!target) { warning("GLOBAL_PRESET_TARGET_UNAVAILABLE","GlobalPresets["+index+"]."+field,"Target collection is not represented as a known root array; index range was not guessed."); continue; }
      check();
      if(!Number.isInteger(preset[field])||preset[field]<0||preset[field]>=data[target].length) error("GLOBAL_PRESET_INDEX_INVALID","GlobalPresets["+index+"]."+field,"Index must reference an existing "+target+" entry.");
    }
  });

  const currentTargets={
    CurrentGlobalPreset:"GlobalPresets",
    CurrentModulePreset:"ModulePresets",
    CurrentGuardianPreset:"GuardianPresets",
    CurrentBotPreset:"BotPresets"
  };
  for(const [field,target] of Object.entries(currentTargets)) {
    if(!own(data,field)||data[field]===null||data[field]===undefined) continue;
    if(!Array.isArray(data[target])) { warning("CURRENT_PRESET_TARGET_UNAVAILABLE",field,"Target collection "+target+" is not present as a root array; index range was not guessed."); continue; }
    check();
    if(!Number.isInteger(data[field])||data[field]<0||data[field]>=data[target].length) error("CURRENT_PRESET_INDEX_INVALID",field,"Index must reference an existing "+target+" entry.");
  }

  for(const [idsKey,assignedKey] of [
    ["SlotPresetCardInt","SlotPresetCardAssignedBool"],
    ["BattleStartSlotCardInt","BattleStartSlotCardAssignedBool"]
  ]) {
    if(!Array.isArray(data[idsKey])||!Array.isArray(data[assignedKey])) continue;
    const length=Math.min(data[idsKey].length,data[assignedKey].length);
    for(let index=0;index<length;index++) {
      if(data[assignedKey][index]!==true) continue;
      check();
      const id=data[idsKey][index];
      if(!Number.isInteger(id)||id<0||id>39) error("CARD_SLOT_REFERENCE_INVALID",idsKey+"["+index+"]","Assigned card ID must be an integer from 0 to 39.");
    }
  }

  if(Array.isArray(data.ProfileRelics)) data.ProfileRelics.forEach((id,index)=>{
    check();
    if(!Number.isInteger(id)||id<0||id>349) error("PROFILE_RELIC_REFERENCE_INVALID","ProfileRelics["+index+"]","Relic ID must be an integer from 0 to 349.");
  });

  if(Array.isArray(data.CompletedLabs)) data.CompletedLabs.forEach((item,index)=>{
    check();
    if(!isObject(item)||!Number.isInteger(item.labNumber)||item.labNumber<0||item.labNumber>259) error("COMPLETED_LAB_REFERENCE","CompletedLabs["+index+"]","labNumber must be an integer from 0 to 259.");
  });

  if(Array.isArray(data.PerksPicked)) data.PerksPicked.forEach((item,index)=>{
    check();
    if(!isObject(item)||!Number.isInteger(item.Perk)||item.Perk<0||item.Perk>49) error("PERK_REFERENCE","PerksPicked["+index+"]","Perk must be an integer from 0 to 49.");
  });
  if(Array.isArray(data.BannedPerksIndex)) data.BannedPerksIndex.forEach((id,index)=>{
    check();
    if(!Number.isInteger(id)||(id!==-1&&(id<0||id>49))) error("BANNED_PERK_REFERENCE_INVALID","BannedPerksIndex["+index+"]","Banned perk index must be an integer from 0 to 49 or -1.");
  });
}
function mapToUap(data,manifest,sourceRef,extractedAt) {
  const uap=emptyUap(), groups=manifest.sourceGroups||{};
  for(const [name,,groupName] of manifest.rootFields||[]){
    if(!own(data,name)) continue;
    const group=groups[groupName]; if(!group||!group.uapDomain) continue;
    const path=group.subdomain ? group.uapDomain+"."+group.subdomain+"."+name : group.uapDomain+"."+name;
    setPath(uap,path,data[name]);
    uap.provenance[path]={
      sourceType:"JSON",sourceRef:sourceRef||null,schemaId:"the-tower-save-export",
      fieldState:FIELD_STATE.PRESENT_VALIDATED,validationScope:"STRUCTURAL_ONLY",
      valueKind:"EXACT",observedAt:typeof data.ExportedAt==="string"?data.ExportedAt:null,
      extractedAt
    };
  }
  return uap;
}
function parseAccountJson(input,options={}) {
  const manifest=options.manifest||DEFAULT_MANIFEST, registry=options.registry||DEFAULT_REGISTRY;
  const report=baseReport(), maxBytes=options.maxBytes||5*1024*1024;
  if(typeof input!=="string") return result(STATUS.INVALID, {...report,errors:[{code:"INPUT_TYPE_INVALID",path:"input",message:"Input must be the original JSON text string"}]});
  if(bytes(input)>maxBytes) return result(STATUS.INVALID,{...report,errors:[{code:"INPUT_TOO_LARGE",path:"input",message:"Input exceeds configured byte limit"}]});
  let data;
  try{data=JSON.parse(input);}catch(e){return result(STATUS.PARSE_FAILED,{...report,errors:[{code:"JSON_PARSE_FAILED",path:"$",message:e.message}]},{rawSource:input});}
  if(!isObject(data)) return result(STATUS.INVALID,{...report,errors:[{code:"ROOT_NOT_OBJECT",path:"$",message:"Save JSON root must be an object"}]},{rawSource:input});
  const markers=["ExportVersion","VersionNumber","DataVersion"], present=markers.filter(k=>own(data,k));
  if(present.length!==3) return result(STATUS.VERSION_UNKNOWN,report,{rawSource:input,schema:{supportLevel:"NONE",reason:"Version markers are incomplete"},uap:emptyUap()});
  if(markers.some(k=>!Number.isInteger(data[k])||data[k]<0)) return result(STATUS.INVALID,{...report,errors:[{code:"VERSION_MARKER_INVALID",path:"game_version",message:"All version markers must be non-negative integers"}]},{rawSource:input,uap:emptyUap()});
  const entry=findRegistryEntry(data,registry);
  if(!entry) return result(STATUS.UNSUPPORTED_VERSION,report,{rawSource:input,schema:{supportLevel:"NONE",reason:"No exact version tuple is registered"},uap:emptyUap()});
  validateInputObject(data,manifest,report);
  const recognized=(manifest.rootFields||[]).some(([name])=>!markers.includes(name)&&own(data,name));
  if(!recognized) return result(STATUS.UNSUPPORTED_SCHEMA,report,{rawSource:input,schema:{schemaId:entry.schemaId,supportLevel:"NONE",reason:"No manifest root fields were recognized"},uap:emptyUap()});
  const extractedAt=(options.clock?options.clock():new Date()).toISOString();
  const uap=mapToUap(data,manifest,options.sourceRef,extractedAt);
  const warnings=report.warnings;
  if(entry.status!=="VERIFIED") warnings.push({code:"SCHEMA_REGISTRY_NOT_VERIFIED",path:"schema",message:"Registry entry is structural-only; semantic/runtime compatibility is not established."});
  if(report.unknown.length) warnings.push({code:"UNKNOWN_ROOT_FIELDS",path:"$",message:report.unknown.length+" unrecognized root field(s) preserved in rawSource."});
  let status;
  if(report.errors.length) status=STATUS.INVALID;
  else if(report.missing.length) status=STATUS.PARTIALLY_AVAILABLE;
  else if(warnings.length) status=STATUS.VALID_WITH_WARNINGS;
  else status=STATUS.VALID;
  uap.validation_report={status,errors:report.errors,warnings:report.warnings,missingCount:report.missing.length,unknownRootCount:report.unknown.length};
  uap.missing_and_unknown_information={missing:report.missing.map(x=>x.path),unknown:report.unknown.map(x=>x.path),conflicting:[]};
  return result(status,report,{
    rawSource:input,schema:{schemaId:entry.schemaId,schemaVersion:entry.schemaVersion,gameVersion:entry.gameVersion,supportLevel:entry.supportLevel,manifestVersion:entry.manifestVersion,manifestBlobSha:entry.manifestBlobSha},
    uap
  });
}
function createManualUap(observations,options={}) {
  if(!isObject(observations)) throw new TypeError("observations must be an object");
  const uap=emptyUap(), paths=Object.keys(observations), timestamp=options.extractedAt||new Date().toISOString();
  for(const path of paths){
    const item=observations[path]; if(!isObject(item)||!own(item,"value")) throw new TypeError("Each observation must contain a value");
    assertDataPath(path); setPath(uap,path,item.value);
    uap.provenance[path]={
      sourceType:"USER_STATEMENT",sourceRef:options.sessionRef||null,
      fieldState:FIELD_STATE.PRESENT_USER_REPORTED,
      validationScope:"USER_REPORTED_ONLY",
      valueKind:item.approximate===true?"APPROXIMATE":"USER_REPORTED",
      observedAt:item.observedAt||null,extractedAt:timestamp,
      note:item.note||null
    };
  }
  uap.validation_report={status:STATUS.PARTIALLY_AVAILABLE,errors:[],warnings:[{code:"MANUAL_INPUT_UNVERIFIED",path:"$",message:"Manual observations are user-reported and are not JSON/schema validated."}],missingCount:0,unknownRootCount:0};
  return {status:STATUS.PARTIALLY_AVAILABLE,uap,rawSource:null,report:baseReport()};
}
function mergeHybrid(jsonResult,observations,options={}) {
  if(!isObject(jsonResult)||!jsonResult.uap) throw new TypeError("jsonResult must contain a UAP");
  const uap=clone(jsonResult.uap), discrepancies=[];
  for(const path of Object.keys(observations||{})){
    const item=observations[path];
    if(!isObject(item)||!own(item,"value")) throw new TypeError("Each observation must contain a value");
    assertDataPath(path);
    const existing=getPath(uap,path), existingProv=uap.provenance[path]||{};
    const hasPriorJson=own(existingProv,"jsonObservedValue") ||
      (existing!==undefined && existingProv.sourceType==="JSON");
    const jsonObservedValue=own(existingProv,"jsonObservedValue")
      ? clone(existingProv.jsonObservedValue)
      : (hasPriorJson ? clone(existing) : undefined);
    const hasJsonValue=hasPriorJson;
    const priorPlayerValue=own(existingProv,"playerDeclaredValue")
      ? clone(existingProv.playerDeclaredValue)
      : (existingProv.sourceType==="USER_STATEMENT" ? clone(existing) : undefined);
    const hasPriorPlayer=own(existingProv,"playerDeclaredValue") || existingProv.sourceType==="USER_STATEMENT";
    const isDiscrepancy=hasJsonValue && !stableEqual(jsonObservedValue,item.value);

    if(existing!==undefined && hasPriorPlayer && !stableEqual(priorPlayerValue,item.value)){
      uap.correction_history.push({
        path,previousPlayerDeclaration:clone(priorPlayerValue),
        newPlayerDeclaration:clone(item.value),
        sourceRef:options.sessionRef||null,observedAt:item.observedAt||null,
        recordedAt:options.extractedAt||new Date().toISOString()
      });
    }

    // The player's latest declaration is always the downstream decision value.
    setPath(uap,path,item.value);
    const sources=[
      ...(hasJsonValue?[{sourceType:"JSON",sourceRef:existingProv.sourceRef||null}]:[]),
      {sourceType:"USER_STATEMENT",sourceRef:options.sessionRef||null,observedAt:item.observedAt||null}
    ];
    uap.provenance[path]={
      ...existingProv,
      sourceType:hasJsonValue?"JSON+USER_STATEMENT":"USER_STATEMENT",
      sources,
      fieldState:isDiscrepancy?FIELD_STATE.PLAYER_DECLARED_JSON_DISCREPANCY:FIELD_STATE.PRESENT_USER_REPORTED,
      validationScope:"PLAYER_DECLARED_AUTHORITY",
      valueKind:item.approximate===true?"APPROXIMATE":"USER_REPORTED",
      decisionSource:"PLAYER_DECLARATION",
      playerDeclaredValue:clone(item.value),
      ...(hasJsonValue?{jsonObservedValue}:{}),
      observedAt:item.observedAt||null,
      extractedAt:options.extractedAt||new Date().toISOString(),
      note:item.note||null
    };
    if(isDiscrepancy){
      discrepancies.push({
        path,jsonValue:clone(jsonObservedValue),manualValue:clone(item.value),
        decisionValue:clone(item.value),decisionSource:"PLAYER_DECLARATION",
        jsonProvenance:clone(existingProv),
        playerProvenance:{sourceType:"USER_STATEMENT",sourceRef:options.sessionRef||null,observedAt:item.observedAt||null}
      });
    }
  }
  uap.missing_and_unknown_information.conflicting=discrepancies.map(x=>x.path);
  uap.missing_and_unknown_information.discrepancies=discrepancies.map(x=>x.path);
  if(discrepancies.length){
    uap.validation_report.status=STATUS.PARTIALLY_AVAILABLE;
    uap.validation_report.warnings=[...(uap.validation_report.warnings||[]),{
      code:"PLAYER_DECLARED_JSON_DISCREPANCY",path:"$",
      message:discrepancies.length+" field discrepancy/discrepancies: player declarations are authoritative for decisions; JSON values are retained as supporting observations."
    }];
  }
  return {
    ...jsonResult,status:discrepancies.length?STATUS.PARTIALLY_AVAILABLE:jsonResult.status,
    uap,conflicts:discrepancies,discrepancies
  };
}
module.exports={STATUS,FIELD_STATE,parseAccountJson,createManualUap,mergeHybrid,validateCrossReferences};
