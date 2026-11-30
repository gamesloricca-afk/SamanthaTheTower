/**
 * Index source files from the exact TheTowerSDK release commit used by GKB.
 * The index is a provenance manifest; source text remains in the checked-out commit.
 */
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath,pathToFileURL} from 'node:url';

const EXPECTED_VERSION='0.14.1';
const EXPECTED_COMMIT='9a95672578fa064d71ddd54fad2ce5027a310b3a';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const OUTPUT=path.join(ROOT,'staging/sdk-source-index.json');
const sha256=bytes=>createHash('sha256').update(bytes).digest('hex');
const EXTENSIONS=new Set(['.ts','.tsx','.json','.md','.yml','.yaml','.txt']);
function walk(dir){
  if(!fs.existsSync(dir))return [];
  const files=[];
  for(const entry of fs.readdirSync(dir,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))){
    const full=path.join(dir,entry.name);
    if(entry.isSymbolicLink())throw new Error('Symlink not permitted in SDK source index: '+full);
    if(entry.isDirectory())files.push(...walk(full));
    else if(entry.isFile()&&EXTENSIONS.has(path.extname(entry.name).toLowerCase()))files.push(full);
  }
  return files;
}
export function buildSdkSourceIndex({sdkRoot,commit,ref, retrievedAt}){
  if(commit!==EXPECTED_COMMIT)throw new Error('SDK source commit does not match the pinned 0.14.1 release commit');
  const pkg=JSON.parse(fs.readFileSync(path.join(sdkRoot,'package.json'),'utf8'));
  if(pkg.name!=='thetowersdk'||pkg.version!==EXPECTED_VERSION)throw new Error('SDK source package identity/version mismatch');
  const readme=fs.readFileSync(path.join(sdkRoot,'README.md'),'utf8');
  const installVersion=readme.match(/npm install thetowersdk@([^\\s]+)/)?.[1]??null;
  const roots=['src/data','src/mechanics','src/builders','src/knowledge','src/calculators','src/wiki','src/contributions','src/charts','facts','tests'];
  const files=roots.flatMap(relative=>walk(path.join(sdkRoot,relative))).filter((file,index,all)=>all.indexOf(file)===index).sort();
  const indexedFiles=files.map(file=>{
    const bytes=fs.readFileSync(file);
    return {
      path:path.relative(sdkRoot,file).split(path.sep).join('/'),
      sizeBytes:bytes.length,
      sha256:sha256(bytes),
      sourceLayer:file.includes(path.sep+'tests'+path.sep)?'TEST':file.includes(path.sep+'facts'+path.sep)?'FACTS':file.includes(path.sep+'mechanics'+path.sep)?'MECHANICS':file.includes(path.sep+'builders'+path.sep)?'BUILDER':file.includes(path.sep+'knowledge'+path.sep)?'KNOWLEDGE':file.includes(path.sep+'wiki'+path.sep)?'WIKI':file.includes(path.sep+'contributions'+path.sep)?'CONTRIBUTIONS':file.includes(path.sep+'charts'+path.sep)?'CHARTS':'DATA'
    };
  });
  const report={
    format:'SAMANTHA_GKB_THETOWERSDK_SOURCE_INDEX',
    formatVersion:1,
    source:{
      repository:'TmRxJD/TheTowerSDK',
      repositoryUrl:'https://github.com/TmRxJD/TheTowerSDK',
      ref,
      commit,
      package:pkg.name,
      sdkVersion:pkg.version,
      license:pkg.license??null,
      nodeRequirement:pkg.engines?.node??null,
      retrievedAt,
      readmeInstallVersion:installVersion,
      readmePackageVersionMismatch:installVersion!==pkg.version
    },
    counts:{
      sourceFileCount:indexedFiles.length,
      mechanicsFileCount:indexedFiles.filter(x=>x.sourceLayer==='MECHANICS').length,
      dataFileCount:indexedFiles.filter(x=>x.sourceLayer==='DATA').length,
      builderFileCount:indexedFiles.filter(x=>x.sourceLayer==='BUILDER').length,
      knowledgeFileCount:indexedFiles.filter(x=>x.sourceLayer==='KNOWLEDGE').length,
      wikiFileCount:indexedFiles.filter(x=>x.sourceLayer==='WIKI').length,
      contributionFileCount:indexedFiles.filter(x=>x.sourceLayer==='CONTRIBUTIONS').length,
      chartFileCount:indexedFiles.filter(x=>x.sourceLayer==='CHARTS').length,
      factFileCount:indexedFiles.filter(x=>x.sourceLayer==='FACTS').length,
      testFileCount:indexedFiles.filter(x=>x.sourceLayer==='TEST').length
    },
    files:indexedFiles,
    attribution:{
      noticePath:'NOTICE',
      packageLicense:pkg.license??null,
      noticeMustBePreserved:true,
      derivedWorksMustRetainTheirOwnAttribution:true
    },
    policy:{
      commitPinned:true,
      packageVersionPinned:true,
      sourceFilesAreReadOnlyInputs:true,
      upstreamSourceIsNotForkedOrModified:true,
      methodBodiesMustBeReviewedPerFileAndSymbol:true,
      passingSdkTestsDoNotProveLiveGameParity:true
    },
    limitations:[
      'The source index identifies exact source files and hashes; it does not extract or assert the meaning of every implementation.',
      'A test passing proves the SDK implementation satisfies that test, not that the live game uses identical behavior.',
      'The README install command may lag the package manifest; package.json and the pinned commit determine package identity.',
      'Game release/build scope must be established per claim and is not inferred from SDK package version.'
    ]
  };
  return report;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  try{
    const [sdkRoot,commit,ref,retrievedAt]=process.argv.slice(2);
    if(!sdkRoot||!commit||!ref||!retrievedAt)throw new Error('Usage: node ../adapter/sdk-source-index.mjs <sdk-root> <commit> <ref> <retrieved-at>');
    const report=buildSdkSourceIndex({sdkRoot,commit,ref,retrievedAt});
    fs.mkdirSync(path.dirname(OUTPUT),{recursive:true});
    fs.writeFileSync(OUTPUT,JSON.stringify(report,null,2)+'\\n');
    console.log(JSON.stringify({status:'INDEXED',source:report.source,counts:report.counts,output:'GKB/staging/sdk-source-index.json'},null,2));
  }catch(error){console.error(JSON.stringify({status:'FAILED',error:error.message},null,2));process.exitCode=1;}
}
