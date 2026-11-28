/**
 * Run every package test:* script in one deterministic, read-only validation pass.
 * Each script must be a direct Node.js entry point declared in runtime/package.json.
 */
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const HERE=path.dirname(fileURLToPath(import.meta.url));
const ROOT=path.resolve(HERE,'..');
const RUNTIME=path.join(ROOT,'runtime');
const PACKAGE_PATH=path.join(RUNTIME,'package.json');

export function collectTestScripts(packageJson){
  const scripts=Object.entries(packageJson?.scripts??{})
    .filter(([name])=>name.startsWith('test:'))
    .sort(([a],[b])=>a.localeCompare(b));
  if(scripts.length===0)throw new Error('No package test:* scripts were found');
  return scripts.map(([name,command])=>{
    if(typeof command!=='string')throw new TypeError('Test command must be a string: '+name);
    const match=command.match(/^node\s+(\.\.\/(?:adapter|tests)\/[A-Za-z0-9._/-]+\.mjs)$/);
    if(!match)throw new Error('Unsupported test command for '+name+': '+command);
    const entry=path.resolve(RUNTIME,match[1]);
    const relative=path.relative(ROOT,entry);
    if(relative.startsWith('..')||path.isAbsolute(relative))
      throw new Error('Test command escapes GKB root: '+name);
    return {name,entry,command};
  });
}
export function runGkbValidation({packageJson,spawn=spawnSync}={}){
  const pkg=packageJson??JSON.parse(fs.readFileSync(PACKAGE_PATH,'utf8'));
  const tests=collectTestScripts(pkg);
  const results=[];
  for(const test of tests){
    console.log('\n===== '+test.name+' =====');
    const result=spawn(process.execPath,[test.entry],{cwd:RUNTIME,stdio:'inherit',env:process.env});
    const passed=!result.error&&result.status===0;
    results.push({
      name:test.name,
      status:passed?'PASSED':'FAILED',
      exitCode:result.status??null,
      signal:result.signal??null,
      error:result.error?.message??null
    });
    if(!passed)console.error('FAILED: '+test.name);
  }
  const summary={
    total:results.length,
    passed:results.filter(item=>item.status==='PASSED').length,
    failed:results.filter(item=>item.status==='FAILED').length
  };
  return {
    format:'SAMANTHA_GKB_VALIDATION_REPORT',
    formatVersion:1,
    runtimeNode:process.version,
    checks:results,
    summary,
    status:summary.failed===0?'PASSED':'FAILED'
  };
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{
    const report=runGkbValidation();
    console.log('\n=== GKB VALIDATION SUMMARY ===');
    console.log(JSON.stringify(report,null,2));
    if(report.status!=='PASSED')process.exitCode=1;
  }catch(error){
    console.error(error.message);
    process.exitCode=1;
  }
}
