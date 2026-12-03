import fs from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";

const schema = JSON.parse(fs.readFileSync(new URL("../../contracts/decision-request.schema.json", import.meta.url), "utf8"));
const ajv = new Ajv2020({ strict:false, validateFormats:false, allErrors:true });
const validateSchema = ajv.compile(schema);

export function validateRequest(request) {
  if (!request || typeof request !== "object" || Array.isArray(request)) return ["request must be an object"];
  const errors = [];
  if (!validateSchema(request)) {
    for (const error of validateSchema.errors ?? []) errors.push(`${error.instancePath || "/"} ${error.message}`);
  }
  if (Array.isArray(request.alternatives)) {
    const ids = new Set();
    for (const [i, alt] of request.alternatives.entries()) {
      if (typeof alt?.id === "string") {
        if (ids.has(alt.id)) errors.push(`/alternatives/${i}/id must be unique`);
        ids.add(alt.id);
      }
    }
  }
  return errors;
}
