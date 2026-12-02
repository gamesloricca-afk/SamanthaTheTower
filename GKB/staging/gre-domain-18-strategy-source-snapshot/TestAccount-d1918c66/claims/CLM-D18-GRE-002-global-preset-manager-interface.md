# Claim — CLM-D18-GRE-002

- Claim ID: `CLM-D18-GRE-002`
- Domain: `18 — Strategy Interactions`
- Subject: `globalPresetManager.declaredInterface`
- Claim type: OBJECTIVE
- Verification status: VERIFIED
- Game version/build: UNKNOWN
- Source ID: `SRC-GRE-METADATA-V39`
- Source ref: `GRE/3/18_strategy_interactions.json`; `GRE/3/18_strategy_interactions.md`; `GRE/AUDIT/35_domain_18_strategy_interactions_complete_structural_audit.md`
- Source version/ref: `Assembly-CSharp.dll metadata v39; TestAccount commit d1918c66c4a2d88656800515ef648124816680ec`
- Access date: `2026-12-02`

## Claim content

The GRE export declares GlobalPresetManager (#392) with 14 fields, 27 methods, and 4 properties. Its fields include TIER_CONTEXT, TOURNAMENT_CONTEXT, and DISSONANT_CONTEXT; its method declarations include SaveActivePresetsToGlobalPreset, ContextPreset, SelectPresetForContext, ApplyWorkshop, ApplyCards, ApplyBots, ApplyModules, and ApplyGuardians.

## Evidence

- Type #392 is named GlobalPresetManager. The JSON record and complete structural audit record 14 fields, 27 methods, and 4 properties. The listed context fields and method names are present in the pinned declaration record. JSON blob SHA 2cf4d5b8867bea26919d3a228a44da8a44a0c35b; audit blob SHA 17a01eabb3fdf36a0238cc654a2abd93be000960.

## Limitations

- VERIFIED applies only to the declared type, fields, methods, and properties.
- Names and signatures do not establish preset eligibility, context-selection rules, application order, or actual runtime effects.
- The export does not include method bodies or IL.
- Metadata format v39 is not a verified game release/build.
