import test from "node:test";
import assert from "node:assert/strict";
import { buildChainLightningDecisionRequest } from "../src/build-chain-lightning-request.mjs";

function makeInput(overrides = {}) {
  const slots = Array.from({ length: 9 }, (_, slotIndex) => ({
    slotIndex,
    unlocked: [1, 2, 3].includes(slotIndex)
  }));
  slots[0].unlocked = false;

  return {
    requestId: "SDE-CL-PILOT-SYNTH-001",
    playerDeclaration: {
      offeredUltimateWeapons: ["Chain Lightning", "Smart Missiles"],
      declaredAt: "2026-12-31T00:00:00Z"
    },
    objective: {
      description: "Synthetic pilot: compare Chain Lightning now against saving or deferring."
    },
    sji: {
      owner: "SJI",
      evidenceSourceRegistered: true,
      sdkVersion: "0.14.1",
      gameVersion: "synthetic-v29.1.4",
      gameVersionCompatibility: "verified",
      expectedUwSlotCount: 9,
      snapshotRef: "SJI:SYNTH:ACCOUNT-001",
      observedAt: "2026-12-31T00:00:00Z",
      readerStates: { ultimateWeapons: { status: "read" } },
      ultimateWeapons: { slots, warnings: [] },
      accountFacts: {
        stones: {
          state: "known",
          value: 420,
          provenance: { owner: "SJI", ref: "SJI:SYNTH:ACCOUNT-001", status: "supported" }
        }
      }
    },
    gkb: {
      owner: "GKB",
      evidenceSourceRegistered: true,
      unlockCost: {
        claimId: "CLM-SYNTH-UW-UNLOCK-004",
        unlockOrdinal: 4,
        costStones: 300,
        applicableGameVersion: "synthetic-v29.1.4",
        evidenceRef: "GKB:SYNTH:UW-UNLOCK-004",
        evidenceStatus: "supported"
      }
    },
    ...overrides
  };
}

test("builds a v3 request from complete synthetic SJI and GKB inputs", () => {
  const result = buildChainLightningDecisionRequest(makeInput());
  assert.equal(result.status, "ready");
  assert.equal(result.request.accountContext.facts.find(x => x.field === "stones").value, 420);
  assert.equal(result.request.accountContext.facts.find(x => x.field === "ultimateWeapons.ownedCount").value, 3);
  assert.deepEqual(result.request.alternatives.map(x => x.id), [
    "BUY_NOW", "SAVE_FOR_FUTURE", "DEFER_PENDING_INFORMATION"
  ]);
  assert.equal(result.request.alternatives[0].constraintChecks[0].status, "pass");
  assert.equal(result.request.alternatives[0].costs[0].amount, 300);
});

test("marks BUY_NOW constraint as failed when synthetic stones are insufficient", () => {
  const input = makeInput();
  input.sji.accountFacts.stones.value = 250;
  const result = buildChainLightningDecisionRequest(input);
  assert.equal(result.status, "ready");
  assert.equal(result.request.alternatives[0].constraintChecks[0].status, "fail");
});

test("requires player confirmation that Chain Lightning is in the current offer", () => {
  const input = makeInput();
  input.playerDeclaration.offeredUltimateWeapons = ["Smart Missiles"];
  assert.deepEqual(buildChainLightningDecisionRequest(input), {
    status: "clarification_required",
    reason: "chain_lightning_must_be_confirmed_in_current_player_offer"
  });
});

test("blocks unverified SDK/game-version compatibility", () => {
  const input = makeInput();
  input.sji.gameVersionCompatibility = "unverified";
  assert.equal(buildChainLightningDecisionRequest(input).reason, "sdk_game_version_compatibility_unverified");
});

test("blocks incomplete or warning-bearing UW reader output", () => {
  const input = makeInput();
  input.sji.ultimateWeapons.warnings = ["synthetic slot mismatch"];
  assert.equal(buildChainLightningDecisionRequest(input).reason, "sji_ultimate_weapons_reader_has_warnings");
});

test("does not model an already-owned Chain Lightning as a new unlock", () => {
  const input = makeInput();
  input.sji.ultimateWeapons.slots[0].unlocked = true;
  assert.equal(buildChainLightningDecisionRequest(input).status, "not_applicable");
});

test("requires eligible version-matched GKB cost evidence and matching unlock ordinal", () => {
  const unverified = makeInput();
  unverified.gkb.unlockCost.evidenceStatus = "external-unverified";
  assert.equal(buildChainLightningDecisionRequest(unverified).reason, "registered_eligible_versioned_gkb_unlock_cost_claim_missing");

  const wrongOrdinal = makeInput();
  wrongOrdinal.gkb.unlockCost.unlockOrdinal = 3;
  assert.equal(buildChainLightningDecisionRequest(wrongOrdinal).reason, "gkb_unlock_ordinal_does_not_match_sji_owned_uw_count");

  const wrongVersion = makeInput();
  wrongVersion.gkb.unlockCost.applicableGameVersion = "synthetic-other-version";
  assert.equal(buildChainLightningDecisionRequest(wrongVersion).reason, "gkb_cost_game_version_does_not_match_sji_save");
});

test("requires explicit SJI and GKB source ownership and registration", () => {
  const wrongSjiOwner = makeInput();
  wrongSjiOwner.sji.owner = "external";
  assert.equal(buildChainLightningDecisionRequest(wrongSjiOwner).reason, "registered_sji_account_evidence_required");

  const unregisteredGkb = makeInput();
  unregisteredGkb.gkb.evidenceSourceRegistered = false;
  assert.equal(buildChainLightningDecisionRequest(unregisteredGkb).reason, "registered_eligible_versioned_gkb_unlock_cost_claim_missing");

  const wrongFactOwner = makeInput();
  wrongFactOwner.sji.accountFacts.stones.provenance.owner = "GKB";
  assert.equal(buildChainLightningDecisionRequest(wrongFactOwner).reason, "power_stones_fact_requires_registered_eligible_sji_provenance");
});

test("does not accept an unknown or malformed Power Stones balance", () => {
  const input = makeInput();
  input.sji.accountFacts.stones.value = null;
  assert.equal(buildChainLightningDecisionRequest(input).reason, "current_power_stones_balance_missing_or_invalid");
});
