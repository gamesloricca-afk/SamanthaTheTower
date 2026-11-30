# Claim — SDK Assist Module efficiency cap model

- Claim ID: `CLM-D09-GRE-008`
- Domain: 09 — Modules
- Subject: TheTowerSDK Assist Module efficiency cap model
- Claim type: `OBJECTIVE`
- Verification status: `EXTERNAL-UNVERIFIED` (source-scoped; see limitations)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`; `SRC-SDK-THETOWERSDK-0141`
- Source version/ref: `TestAccount`; Assembly-CSharp.dll metadata v39 (metadata format, not game version)
- SDK version: `0.14.1`
- Publication/update date: UNKNOWN
- Access date: 2026-11-30

## Claim content

The pinned TheTowerSDK 0.14.1 model defines an Assist Module slot-efficiency cap of 100% and a combined multiplier-efficiency cap of 130%; its factor function returns the capped combined percentage divided by 100, up to 1.3. The SDK source comment labels this model `v28.3+` and states that the combined cap was 100% pre-v28.3. This remains an SDK model claim, not a verified live-game rule.

## Evidence

- SDK source: `src/mechanics/modules/assist-module-efficiency.ts`, `MAX_ASSIST_MODULE_SLOT_EFFICIENCY_PCT = 100`, `MAX_ASSIST_MULTIPLIER_EFFICIENCY_PCT = 130`, and `assistMultiplierEfficiencyFactor`, pinned to commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.
- SDK test: `tests/mechanics/assist-module-efficiency.test.ts` asserts the 100% slot cap, 130% combined cap, and factor up to 1.3.
- SDK graph source: `src/knowledge/compartments/modules.ts`, `assistModule.efficiency` node.
- GRE source: `GRE/1/09_modules.md`, AssistModuleSlot and ModuleManager assist declarations.

## Limitations

- The values are verified as code and test behavior in SDK 0.14.1 only; they are not independently verified against a live game build.
- The `v28.3+` wording is an SDK source comment, not an independently confirmed game-version boundary.
- This does not establish how every assist module effect consumes the efficiency factor.
- Existing canonical Assist Module declaration claims remain distinct from this numeric SDK model claim.

## Related records

- Related claim IDs: none asserted.
- Conflict ID(s): none published; unresolved conflict is deferred where noted.
- Relationship(s): none asserted.
