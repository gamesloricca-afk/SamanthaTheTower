import { validateRequest as validateV2 } from "./validate-request-v2.mjs";
import { validateRequest as validateV3 } from "./validate-request-v3.mjs";

export function validateRequest(request) {
  const version = request?.schemaVersion;
  if (version === "2.0.0") return validateV2(request);
  if (version === "3.0.0") return validateV3(request);
  const errors = [`/schemaVersion unsupported or missing: ${String(version ?? "missing")}`];
  if (request?.policyVersion !== "2.0.0") {
    errors.push(`/policyVersion unsupported or missing: ${String(request?.policyVersion ?? "missing")}`);
  }
  return errors;
}
