import assert from 'node:assert/strict';
import {collectTestScripts} from '../adapter/gkb-validation.mjs';

const packageJson={scripts:{
  'test:z-last':'node ../tests/z-last.test.mjs',
  'build:ignored':'node ../adapter/not-a-test.mjs',
  'test:a-first':'node ../adapter/a-first.test.mjs'
}};
const collected=collectTestScripts(packageJson);
assert.deepEqual(collected.map(item=>item.name),['test:a-first','test:z-last']);
assert.throws(()=>collectTestScripts({scripts:{}}),/No package test/);
assert.throws(()=>collectTestScripts({scripts:{'test:bad':'npm run anything'}}),/Unsupported test command/);
assert.throws(()=>collectTestScripts({scripts:{'test:escape':'node ../../outside.mjs'}}),/Unsupported test command/);
console.log(JSON.stringify({
  test:'Samantha GKB Validation Runner',
  status:'PASSED',
  deterministicTestDiscovery:true,
  nonTestScriptsExcluded:true,
  unsupportedCommandsRejected:true
},null,2));
