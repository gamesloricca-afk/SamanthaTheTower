# Claim — CLM-D20-GRE-003

- Claim ID: `CLM-D20-GRE-003`
- Domain: `20 — Experimental and Community`
- Subject: `dissonanceBoost.declaredInterface`
- Claim type: OBJECTIVE
- Verification status: VERIFIED
- Game version/build: UNKNOWN
- Source ID: `SRC-GRE-METADATA-V39`
- Source ref: `GRE/3/20_experimental_community.json`; `GRE/3/20_experimental_community.md`; `GRE/AUDIT/37_domain_20_experimental_community_complete_structural_audit.md`
- Source version/ref: `Assembly-CSharp.dll metadata v39; TestAccount commit d1918c66c4a2d88656800515ef648124816680ec`
- Access date: `2026-12-02`

## Claim content

The GRE export declares DissonanceBoost (#284) with 7 fields, 15 methods, and 2 properties, including waveReached, research-index, bonus, maximum-wave, and tier-cache fields plus value, research-bonus, record, and global-bonus method declarations.

## Evidence

- Type #284 is named DissonanceBoost. The structural audit records 7 fields, 15 methods, and 2 properties. The declarations include waveReached, _researchIndex, _bonus, _maxWave, _globalBonusCache, _cachedForTier, GetValue, GetValueWithoutLab, GetResearchBonus, GetWaveReached, IsMaxed, SetRecord, SetBonus, SetMaxWave, CalculateGlobalBonus, and ResearchBonus. JSON blob SHA ec73023f67a120de1dddc55daf09aa2b798c074c; audit blob SHA 84020ba777b8ec9b329cbec4203d76debeb34d7c.

## Limitations

- VERIFIED applies only to the declared fields, properties, and method names.
- The metadata does not expose the Dissonance boost formula, tier scaling, research combination, cap, or runtime calculation.
- The export does not include method bodies or IL.
- Metadata format v39 is not a verified game release/build.
