# Claim — CLM-D14-GRE-003

- Claim ID: `CLM-D14-GRE-003`
- Domain: `14 — Relics`
- Subject: `relic.enumTaxonomy`
- Claim type: OBJECTIVE
- Verification status: EXTERNAL-UNVERIFIED
- Game version/build: UNKNOWN
- Source ID: `SRC-GRE-METADATA-V39`
- Source ref: `GRE/2/14_relics.json`; `GRE/2/14_relics.md`; `GRE/AUDIT/31_domain_14_relics_complete_structural_audit.md`
- Source version/ref: `Assembly-CSharp.dll metadata v39; TestAccount commit d1918c66c4a2d88656800515ef648124816680ec`
- Access date: `2026-12-02`

## Claim content

The GRE Relics export records decoded enum candidates for 27 named `RelicStat` identifiers, 7 `UnlockType` identifiers, 3 `RarityType` identifiers, and 3 `RelicState` identifiers.

## Evidence

- `RelicStat` (#838) contains 27 named stat identifiers with candidate values 0–26.
- `UnlockType` (#839) contains 7 named identifiers with candidate values 0–6.
- `RarityType` (#840) contains `Rare`, `Epic`, and `Legendary` candidates.
- `RelicState` (#841) contains `Locked`, `Mailed`, and `Unlocked` candidates.
- The export marks these decoded values as `DECODED_CANDIDATE` and retains their raw data.
- JSON blob SHA: `7f802e1525793c7fd4b418c5505d4dce9ffa132c`.

## Limitations

- These are source-level enum and decoded-value observations, not proof of current live-game rarity, unlock, or state behavior.
- The SDK review separately records a three-label rarity taxonomy and a 27-entry stat enum size; those are distinct SDK-source assertions, not independent verification of the GRE decoded values.
- Metadata format v39 is not a verified game release/build.
