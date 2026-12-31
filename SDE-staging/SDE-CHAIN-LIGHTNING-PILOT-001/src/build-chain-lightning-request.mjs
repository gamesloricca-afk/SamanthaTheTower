const ELIGIBLE = new Set(["verified", "supported"]);
const UW_CHAIN_LIGHTNING_SLOT = 0;
const UW_CHAIN_LIGHTNING_NAME = "Chain Lightning";

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function blocked(status, reason, details = {}) {
  return { status, reason, ...details };
}

export function buildChainLightningDecisionRequest(input) {
  if (!isRecord(input)) return blocked("invalid_input", "pilot_input_must_be_an_object");

  const { sji, gkb, playerDeclaration, objective = {} } = input;
  if (!isRecord(playerDeclaration) ||
      !Array.isArray(playerDeclaration.offeredUltimateWeapons) ||
      !playerDeclaration.offeredUltimateWeapons.includes(UW_CHAIN_LIGHTNING_NAME)) {
    return blocked("clarification_required", "chain_lightning_must_be_confirmed_in_current_player_offer");
  }

  if (!isRecord(sji) || sji.owner !== "SJI" || sji.evidenceSourceRegistered !== true) {
    return blocked("blocked", "registered_sji_account_evidence_required");
  }
  if (sji.sdkVersion !== "0.14.1") {
    return blocked("blocked", "unsupported_or_unpinned_sdk_version", { observedSdkVersion: sji.sdkVersion ?? null });
  }
  if (sji.gameVersionCompatibility !== "verified") {
    return blocked("blocked", "sdk_game_version_compatibility_unverified");
  }
  if (sji.readerStates?.ultimateWeapons?.status !== "read") {
    return blocked("blocked", "sji_ultimate_weapons_reader_not_successfully_read");
  }
  const uw = sji.ultimateWeapons;
  if (!isRecord(uw) || !Array.isArray(uw.slots) || uw.slots.length === 0) {
    return blocked("blocked", "sji_ultimate_weapons_slots_missing");
  }
  if (Array.isArray(uw.warnings) && uw.warnings.length > 0) {
    return blocked("blocked", "sji_ultimate_weapons_reader_has_warnings", { warningCount: uw.warnings.length });
  }
  if (!Number.isInteger(sji.expectedUwSlotCount) || uw.slots.length !== sji.expectedUwSlotCount) {
    return blocked("blocked", "sji_ultimate_weapons_slot_count_mismatch", {
      expected: sji.expectedUwSlotCount ?? null,
      observed: uw.slots.length
    });
  }
  if (!uw.slots.every(slot => Number.isInteger(slot?.slotIndex) && typeof slot.unlocked === "boolean")) {
    return blocked("blocked", "sji_ultimate_weapons_slot_ownership_incomplete");
  }

  const chainLightningSlot = uw.slots.find(slot => slot.slotIndex === UW_CHAIN_LIGHTNING_SLOT);
  if (!chainLightningSlot) return blocked("blocked", "chain_lightning_sdk_slot_mapping_missing");
  if (chainLightningSlot.unlocked) {
    return blocked("not_applicable", "chain_lightning_already_owned_use_upgrade_analysis_instead");
  }

  const stones = sji.accountFacts?.stones;
  if (!isRecord(stones) || stones.state !== "known" ||
      typeof stones.value !== "number" || !Number.isFinite(stones.value) || stones.value < 0) {
    return blocked("blocked", "current_power_stones_balance_missing_or_invalid");
  }
  if (!isRecord(stones.provenance) || stones.provenance.owner !== "SJI" ||
      typeof stones.provenance.ref !== "string" || !stones.provenance.ref ||
      !ELIGIBLE.has(stones.provenance.status)) {
    return blocked("blocked", "power_stones_fact_requires_registered_eligible_sji_provenance");
  }

  const cost = gkb?.unlockCost;
  if (!isRecord(gkb) || gkb.owner !== "GKB" || gkb.evidenceSourceRegistered !== true ||
      !isRecord(cost) || typeof cost.claimId !== "string" || !cost.claimId.trim() ||
      !Number.isInteger(cost.unlockOrdinal) ||
      typeof cost.costStones !== "number" || !Number.isFinite(cost.costStones) || cost.costStones < 0 ||
      typeof cost.applicableGameVersion !== "string" || !cost.applicableGameVersion ||
      typeof cost.evidenceRef !== "string" || !cost.evidenceRef ||
      !ELIGIBLE.has(cost.evidenceStatus)) {
    return blocked("blocked", "registered_eligible_versioned_gkb_unlock_cost_claim_missing");
  }
  if (cost.applicableGameVersion !== sji.gameVersion) {
    return blocked("blocked", "gkb_cost_game_version_does_not_match_sji_save", {
      sjiGameVersion: sji.gameVersion ?? null,
      gkbApplicableGameVersion: cost.applicableGameVersion
    });
  }

  const ownedCount = uw.slots.filter(slot => slot.unlocked === true).length;
  const expectedUnlockOrdinal = ownedCount + 1;
  if (cost.unlockOrdinal !== expectedUnlockOrdinal) {
    return blocked("blocked", "gkb_unlock_ordinal_does_not_match_sji_owned_uw_count", {
      ownedUltimateWeaponCount: ownedCount,
      expectedUnlockOrdinal,
      suppliedUnlockOrdinal: cost.unlockOrdinal
    });
  }

  const snapshotRef = sji.snapshotRef;
  const observedAt = sji.observedAt;
  if (typeof snapshotRef !== "string" || !snapshotRef.trim() ||
      typeof observedAt !== "string" || !Number.isFinite(Date.parse(observedAt))) {
    return blocked("blocked", "sji_snapshot_identity_and_observation_time_required");
  }

  const sjiRef = stones.provenance.ref;
  const sjiStatus = stones.provenance.status;
  const gkbRef = cost.evidenceRef;
  const gkbStatus = cost.evidenceStatus;
  const canAfford = stones.value >= cost.costStones;
  const requestId = input.requestId ?? "SDE-CL-PILOT-SYNTH-001";

  return {
    status: "ready",
    request: {
      schemaVersion: "3.0.0",
      requestId,
      policyVersion: "2.0.0",
      objective: {
        description: objective.description ??
          "Compare unlocking Chain Lightning now, saving Power Stones for a future UW choice, or deferring until more information is available.",
        timeHorizon: objective.timeHorizon ?? null,
        priorityContext: [
          ...(Array.isArray(objective.priorityContext) ? objective.priorityContext : []),
          "Player-declared current offered choices include Chain Lightning."
        ]
      },
      contextStatus: "complete",
      accountContext: {
        owner: "SJI",
        status: "validated",
        accountRef: snapshotRef,
        observedAt,
        facts: [
          {
            field: "stones",
            state: "known",
            value: stones.value,
            unit: "Power Stones",
            provenance: { ref: sjiRef, status: sjiStatus }
          },
          {
            field: "ultimateWeapons.chainLightning.unlocked",
            state: "known",
            value: false,
            unit: null,
            provenance: { ref: sjiRef, status: sjiStatus }
          },
          {
            field: "ultimateWeapons.ownedCount",
            state: "known",
            value: ownedCount,
            unit: "Ultimate Weapons",
            provenance: { ref: sjiRef, status: sjiStatus }
          }
        ]
      },
      alternatives: [
        {
          id: "BUY_NOW",
          label: "Unlock Chain Lightning now",
          constraintChecks: [{
            constraintId: "available_power_stones",
            status: canAfford ? "pass" : "fail",
            evidenceRef: sjiRef,
            note: canAfford
              ? "Synthetic fixture: current Power Stones balance covers the supplied positional unlock cost."
              : "Synthetic fixture: current Power Stones balance is below the supplied positional unlock cost."
          }],
          criteria: [],
          costs: [{
            resource: "Power Stones",
            amount: cost.costStones,
            unit: "Power Stones",
            timeHorizon: "immediate",
            provenance: { ref: gkbRef, status: gkbStatus },
            costType: "direct"
          }],
          benefits: [],
          risks: [{
            description: "Spending now displaces the same Power Stones from future UW choices or other priorities.",
            severity: "unknown",
            likelihood: "unknown"
          }]
        },
        {
          id: "SAVE_FOR_FUTURE",
          label: "Save Power Stones for a future priority",
          constraintChecks: [{
            constraintId: "available_power_stones",
            status: "pass",
            evidenceRef: sjiRef,
            note: "No Power Stones are spent by this alternative."
          }],
          criteria: [],
          costs: [],
          benefits: [],
          risks: [{
            description: "The future target and its opportunity value are not specified in this pilot.",
            severity: "unknown",
            likelihood: "unknown"
          }]
        },
        {
          id: "DEFER_PENDING_INFORMATION",
          label: "Defer the purchase decision pending more information",
          constraintChecks: [{
            constraintId: "available_power_stones",
            status: "pass",
            evidenceRef: sjiRef,
            note: "No Power Stones are spent while required information is gathered."
          }],
          criteria: [],
          costs: [],
          benefits: [],
          risks: [{
            description: "The player delays the choice while additional account, offer, or strategic evidence is gathered.",
            severity: "unknown",
            likelihood: "unknown"
          }]
        }
      ],
      constraints: [{
        id: "available_power_stones",
        description: "Do not spend more Power Stones than the current account balance.",
        hard: true
      }],
      evidence: {
        status: "supported",
        confidence: "Moderate",
        sources: [
          {
            ref: sjiRef,
            owner: "SJI",
            status: sjiStatus,
            retrievedAt: observedAt,
            source: "Synthetic SJI account snapshot fixture",
            sdkVersion: sji.sdkVersion,
            applicableGameVersion: sji.gameVersion
          },
          {
            ref: gkbRef,
            owner: "GKB",
            status: gkbStatus,
            retrievedAt: observedAt,
            source: "Synthetic GKB positional UW unlock-cost claim fixture",
            claimId: cost.claimId,
            applicableGameVersion: cost.applicableGameVersion
          }
        ]
      },
      sensitivity: {
        enabled: false,
        method: "one_factor_at_a_time",
        assumptions: []
      }
    }
  };
}
