# Claim — CLM-D20-GRE-002

- Claim ID: `CLM-D20-GRE-002`
- Domain: `20 — Experimental and Community`
- Subject: `dissonanceManager.declaredInterface`
- Claim type: OBJECTIVE
- Verification status: VERIFIED
- Game version/build: UNKNOWN
- Source ID: `SRC-GRE-METADATA-V39`
- Source ref: `GRE/3/20_experimental_community.json`; `GRE/3/20_experimental_community.md`; `GRE/AUDIT/37_domain_20_experimental_community_complete_structural_audit.md`
- Source version/ref: `Assembly-CSharp.dll metadata v39; TestAccount commit d1918c66c4a2d88656800515ef648124816680ec`
- Access date: `2026-12-02`

## Claim content

The GRE export declares DissonanceManager (#289) with 12 fields, 30 methods, and 13 properties, including Damage, Health, Coin, and Ultimate Weapon boost references; active/selected-run state; disabled-category properties; and update, run-start, record, and boost-access method declarations.

## Evidence

- Type #289 is named DissonanceManager. The structural audit records 12 fields, 30 methods, and 13 properties. Its declarations include damageBoost, healthBoost, coinBoost, ultDamageBoost, dissonantRunActive, selectedDissonance, IsAttackDisabled, IsDefenseDisabled, IsUtilityDisabled, IsUltimateWeaponDisabled, UpdateFromRemoteData, StartDissonantRun, SetRecord, GetBoost, and GetBoostValue. JSON blob SHA ec73023f67a120de1dddc55daf09aa2b798c074c; audit blob SHA 84020ba777b8ec9b329cbec4203d76debeb34d7c.

## Limitations

- VERIFIED applies only to the declared fields, properties, and method names.
- The metadata does not establish unlock conditions, exact disabled-category effects, boost values, run eligibility, or runtime behavior.
- The export does not include method bodies or IL.
- Metadata format v39 is not a verified game release/build.
