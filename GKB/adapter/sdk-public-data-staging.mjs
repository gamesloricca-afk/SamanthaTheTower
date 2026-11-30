/**
 * Read-only inventory of every array export exposed by the pinned SDK data entrypoint.
 * Domain hints are candidate routing only; raw export names and values are preserved.
 */
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath,pathToFileURL} from 'node:url';

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const RUNTIME=path.join(ROOT,'runtime');
const OUTPUT=path.join(ROOT,'staging/sdk-public-data-exports.json');
const require=createRequire(path.join(RUNTIME,'package.json'));
const EXPECTED_VERSION='0.14.1';

const RULES=[
  [/lab|research/i,['research']],
  [/workshop|enhancement/i,['workshop','workshop-enhancements']],
  [/module/i,['modules']],
  [/ultimate|\\buw\\b/i,['ultimate-weapons']],
  [/battle.?condition|tournament.?heat/i,['battle-conditions']],
  [/enemy|enemies|spawn/i,['enemies']],
  [/card|mastery/i,['cards-and-masteries']],
  [/bot/i,['bots']],
  [/guardian/i,['guardians']],
  [/perk/i,['perks']],
  [/relic/i,['relics']],
  [/vault/i,['vault']],
  [/currency|coin|cash|cell|mission|milestone|tier|progression/i,['economy-and-progression']],
  [/damage|combat|attack|defense|thorns|mine|range|tower/i,['combat-mechanics']],
  [/theme|glossary|reference|chart/i,['game-fundamentals','experimental-and-community-knowledge']]
];
const isObject=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
function inferDomainCandidates(exportName){
  const matches=RULES.filter(([pattern])=>pattern.test(exportName)).flatMap(([,domains])=>domains);
  return [...new Set(matches)];
}
function jsonClone(value,label){
  let serialized;
  try{serialized=JSON.stringify(value);}catch(error){throw new TypeError(`${label} is not JSON-serializable: ${error.message}`);}
  if(serialized===undefined)throw new TypeError(`${label} is not JSON-serializable`);
  return JSON.parse(serialized);
}
export function buildSdkPublicDataStaging({dataExports,sdkVersion,gameVersion=null,retrievedAt}){
  if(!isObject(dataExports))throw new TypeError('dataExports must be a module export object');
  if(sdkVersion!==EXPECTED_VERSION)throw new Error(`Expected thetowersdk@${EXPECTED_VERSION}, got ${sdkVersion}`);
  if(typeof retrievedAt!=='string'||!/^\\d{4}-\\d{2}-\\d{2}$/.test(retrievedAt)||
     Number.isNaN(new Date(retrievedAt+'T00:00:00.000Z').getTime())||
     new Date(retrievedAt+'T00:00:00.000Z').toISOString().slice(0,10)!==retrievedAt){
    throw new TypeError('retrievedAt must be a valid YYYY-MM-DD date');
  }
  const exports=Object.entries(dataExports).filter(([,value])=>Array.isArray(value)).sort(([a],[b])=>a.localeCompare(b));
  const records=exports.map(([exportName,value])=>{
    const domainCandidates=inferDomainCandidates(exportName);
    const rawRecords=jsonClone(value,exportName);
    return {
      exportName,
      sourceReference:'thetowersdk/data#'+exportName,
      domainCandidates,
      domainMappingStatus:domainCandidates.length?'CANDIDATE_NAME_MATCH_REQUIRES_REVIEW':'UNMAPPED_REQUIRES_REVIEW',
      recordCount:rawRecords.length,
      observedRecordKinds:[...new Set(rawRecords.map(item=>Array.isArray(item)?'array':item===null?'null':typeof item))].sort(),
      observedRecordKeys:[...new Set(rawRecords.filter(isObject).flatMap(item=>Object.keys(item)))].sort(),
      rawRecords
    };
  });
  return {
    format:'SAMANTHA_GKB_SDK_PUBLIC_DATA_EXPORT_STAGING',
    formatVersion:1,
    source:{
      sourceId:'thetowersdk',
      package:'thetowersdk',
      sdkVersion,
      sdkGameVersion:gameVersion,
      retrievedAt,
      entrypoint:'thetowersdk/data',
      verificationStatus:'EXTERNAL-UNVERIFIED'
    },
    counts:{
      arrayExportCount:records.length,
      rawRecordCount:records.reduce((sum,item)=>sum+item.recordCount,0),
      mappedCandidateCount:records.filter(item=>item.domainCandidates.length>0).length,
      unmappedExportCount:records.filter(item=>item.domainCandidates.length===0).length
    },
    exports:records,
    policy:{
      allArrayExportsIncluded:true,
      rawExportNamesPreserved:true,
      rawRecordValuesPreserved:true,
      exportOrderNormalizedForStableIndex:true,
      recordDeduplication:false,
      domainMappingIsCandidateOnly:true,
      canonicalClaimsCreated:false,
      canonicalImportPerformed:false,
      verificationPromoted:false
    },
    limitations:[
      'This inventory covers array-valued exports from the public data entrypoint only; it does not claim to enumerate non-array exports or every private internal constant.',
      'Domain candidates are name-based routing hints, not semantic validation.',
      'SDK package version and SDK game-version marker are separate fields.',
      'All records remain source-attributed EXTERNAL-UNVERIFIED until reviewed.'
    ]
  };
}
async function main(){
  const pkg=JSON.parse(fs.readFileSync(path.join(RUNTIME,'node_modules/thetowersdk/package.json'),'utf8'));
  if(pkg.version!==EXPECTED_VERSION)throw new Error(`Expected thetowersdk@${EXPECTED_VERSION}, got ${pkg.version}`);
  const data=await import(pathToFileURL(require.resolve('thetowersdk/data')).href);
  const knowledge=await import(pathToFileURL(require.resolve('thetowersdk/knowledge')).href);
  const result=buildSdkPublicDataStaging({
    dataExports:data,sdkVersion:pkg.version,
    gameVersion:knowledge.CURRENT_GAME_VERSION??null,
    retrievedAt:new Date().toISOString().slice(0,10)
  });
  fs.mkdirSync(path.dirname(OUTPUT),{recursive:true});
  fs.writeFileSync(OUTPUT,JSON.stringify(result,null,2)+'\\n');
  console.log(JSON.stringify({status:'STAGED',sdkVersion:pkg.version,counts:result.counts,canonicalClaimsCreated:false,output:'GKB/staging/sdk-public-data-exports.json'},null,2));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  try{await main();}catch(error){console.error(JSON.stringify({status:'FAILED',error:error.message},null,2));process.exitCode=1;}
}
