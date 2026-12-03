import fs from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
const schema=JSON.parse(fs.readFileSync(new URL("../../contracts/decision-result.v2.schema.json",import.meta.url),"utf8"));
const ajv=new Ajv2020({strict:false,validateFormats:false,allErrors:true}),validateSchema=ajv.compile(schema);
export function validateResult(result){if(!result||typeof result!=="object"||Array.isArray(result))return ["result must be an object"];if(validateSchema(result))return [];return (validateSchema.errors??[]).map(e=>`${e.instancePath||"/"} ${e.message}`);}
