import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const require=createRequire(path.join(root,'runtime/package.json'));
const Ajv2020=require('ajv/dist/2020.js').default;
const schema=JSON.parse(fs.readFileSync(path.join(root,'schema/claim.schema.json'),'utf8'));
const registry=JSON.parse(fs.readFileSync(path.join(root,'domains/canonical-domain-registry.json'),'utf8'));
const ajv=new Ajv2020({allErrors:true,strict:true,validateFormats:true});
ajv.addFormat('date',{
  type:'string',
  validate(value){
    if(!/^\\d{4}-\\d{2}-\\d{2}$/.test(value))return false;
    const date=new Date(value+'T00:00:00.000Z');
    return !Number.isNaN(date.getTime())&&date.toISOString().slice(0,10)===value;
  }
});
const validate=ajv.compile(schema);
const domainIds=new Set(registry.domains.map(item=>item.domainId));
const domainsRoot=path.join(root,'domains');
const files=[];
function walk(directory){
  for(const entry of fs.readdirSync(directory,{withFileTypes:true})){
    const full=path.join(directory,entry.name);
    if(entry.isDirectory())walk(full);
    else if(entry.isFile()&&entry.name.endsWith('.json')&&full.includes(path.sep+'claims'+path.sep))files.push(full);
  }
}
walk(domainsRoot);
assert.ok(files.length>0,'at least one canonical claim record must exist');
const ids=new Set();
for(const file of files){
  const record=JSON.parse(fs.readFileSync(file,'utf8'));
  assert.equal(validate(record),true,JSON.stringify({file,errors:validate.errors}));
  assert.ok(domainIds.has(record.domain),'claim domain must exist in canonical domain registry: '+record.domain);
  const relative=path.relative(domainsRoot,file).split(path.sep);
  assert.equal(relative[0],record.domain,'claim must be stored under its registered domain directory');
  assert.equal(relative[1],'claims','canonical records must be stored in a claims directory');
  assert.ok(!ids.has(record.claimId),'duplicate canonical claimId: '+record.claimId);
  ids.add(record.claimId);
}
const enemies=files.filter(file=>path.relative(domainsRoot,file).split(path.sep)[0]==='enemies');
assert.ok(enemies.length>=1,'Enemies example domain must contain at least one canonical record');
console.log(JSON.stringify({
  test:'Canonical Domain Claim Records',
  status:'PASSED',
  recordCount:files.length,
  enemiesRecordCount:enemies.length,
  uniqueClaimIds:true,
  registeredDomainsOnly:true,
  schemaValidated:true
},null,2));
