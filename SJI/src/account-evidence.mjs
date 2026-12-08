function getPath(source, path) {
  const parts = Array.isArray(path) ? path : String(path).split(".");
  let value = source;
  for (const part of parts) {
    if (value === null || typeof value !== "object" || !Object.hasOwn(value, part)) {
      return { present: false, value: undefined };
    }
    value = value[part];
  }
  return { present: true, value };
}

export function extractMappedFacts(rawAccount, fieldMappings, { saveVersion = null } = {}) {
  if (!rawAccount || typeof rawAccount !== "object" || Array.isArray(rawAccount)) {
    return { raw: rawAccount ?? null, facts: [], errors: ["account_snapshot_must_be_an_object"] };
  }
  const facts = [];
  const errors = [];
  const seen = new Set();

  for (const mapping of fieldMappings ?? []) {
    if (!mapping || typeof mapping.field !== "string" || !mapping.field.trim() ||
        !(typeof mapping.path === "string" || Array.isArray(mapping.path))) {
      errors.push("mapping_requires_field_and_path");
      continue;
    }
    if (seen.has(mapping.field)) {
      errors.push(`duplicate_mapping:${mapping.field}`);
      continue;
    }
    seen.add(mapping.field);

    if (mapping.saveVersion && saveVersion && mapping.saveVersion !== saveVersion) {
      facts.push({
        field: mapping.field,
        state: "unsupported",
        value: null,
        unit: mapping.unit ?? null,
        rawPath: mapping.path,
        provenance: mapping.provenance ?? null,
        reason: "mapping_save_version_does_not_match_snapshot"
      });
      continue;
    }

    const observed = getPath(rawAccount, mapping.path);
    facts.push({
      field: mapping.field,
      state: !observed.present ? "missing" : observed.value === null ? "null" : "known",
      value: observed.present ? observed.value : null,
      unit: mapping.unit ?? null,
      rawPath: mapping.path,
      provenance: mapping.provenance ?? null
    });
  }

  return {
    raw: structuredClone(rawAccount),
    rawPreserved: true,
    saveVersion,
    facts,
    errors
  };
}

export function reconcileDeclaredValue({
  field,
  declaredPresent = false,
  declaredValue = null,
  observedPresent = false,
  observedValue = null,
  unit = null
}) {
  let status = "consistent";
  if (!observedPresent) status = "observed_missing";
  else if (observedValue === null) status = "observed_null";
  else if (!declaredPresent) status = "declaration_missing";
  else if (!Object.is(declaredValue, observedValue)) status = "conflicting";

  return {
    field,
    status,
    declared: { present: declaredPresent, value: declaredPresent ? declaredValue : null },
    observed: { present: observedPresent, value: observedPresent ? observedValue : null },
    unit
  };
}

export function reconcileCfDuration({
  baseSeconds,
  totalSeconds,
  declaredLabLevel = null,
  labContributionSeconds = null,
  labContributionByLevel = null,
  toleranceSeconds = 0.001
}) {
  const validBase = Number.isFinite(baseSeconds) && baseSeconds >= 0;
  const validTotal = Number.isFinite(totalSeconds) && totalSeconds >= 0;
  if (!validBase || !validTotal || totalSeconds < baseSeconds) {
    return {
      status: "indeterminate",
      baseSeconds: baseSeconds ?? null,
      totalSeconds: totalSeconds ?? null,
      declaredLabLevel,
      derivedLabContributionSeconds: null,
      labLevelMappingStatus: "unresolved",
      reason: "base_and_total_duration_must_be_finite_nonnegative_values_with_total_not_below_base"
    };
  }

  const derived = totalSeconds - baseSeconds;
  const explicitContributionValid = Number.isFinite(labContributionSeconds) && labContributionSeconds >= 0;
  const durationConsistent = !explicitContributionValid ||
    Math.abs(baseSeconds + labContributionSeconds - totalSeconds) <= toleranceSeconds;

  let mappedContribution = null;
  let mappingAvailable = false;
  if (declaredLabLevel !== null && labContributionByLevel &&
      Object.hasOwn(labContributionByLevel, String(declaredLabLevel))) {
    mappedContribution = labContributionByLevel[String(declaredLabLevel)];
    mappingAvailable = Number.isFinite(mappedContribution) && mappedContribution >= 0;
  }

  const labLevelMappingStatus = !mappingAvailable
    ? "unresolved"
    : Math.abs(mappedContribution - derived) <= toleranceSeconds
      ? "consistent"
      : "conflicting";

  const status = !durationConsistent || labLevelMappingStatus === "conflicting"
    ? "conflicting"
    : labLevelMappingStatus === "consistent"
      ? "consistent"
      : "partially_reconciled";

  return {
    status,
    baseSeconds,
    totalSeconds,
    explicitLabContributionSeconds: explicitContributionValid ? labContributionSeconds : null,
    derivedLabContributionSeconds: derived,
    declaredLabLevel,
    mappedLabContributionSeconds: mappingAvailable ? mappedContribution : null,
    labLevelMappingStatus,
    arithmeticConsistent: durationConsistent,
    note: labLevelMappingStatus === "unresolved"
      ? "Derived duration contribution is not a Lab-level identifier; a version-applicable level-to-duration mapping is required."
      : null
  };
}
