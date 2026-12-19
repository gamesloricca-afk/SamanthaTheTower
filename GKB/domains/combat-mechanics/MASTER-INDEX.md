# Combat Mechanics — Canonical Master Index

**Domain ID:** `combat-mechanics`  
**Canonical claim files at inspected GKB snapshot:** 100  
**Index generated from GKB HEAD:** `131347f76fa7e4ecb9fdfd6e4f9f8954a3d8dde2` (2026-12-14)  
**Canonical storage:** `GKB/domains/combat-mechanics/claims/`

## Purpose and authority

This document is a navigation index for the Combat Mechanics domain. It does not replace, combine, summarize as verified, or modify canonical claim records. Each linked JSON file remains the individual source of truth for its claim, provenance, verification status, version scope, limitations, and relationships.

Use the claim record itself before answering a factual question. Do not infer a claim's meaning, verification status, current applicability, or source quality from its Claim ID or its presence in this index. Preserve competing claims and their provenance; do not silently choose a winner. Absence of a claim from this snapshot index means only that no matching claim file was present at the inspected commit.

## Retrieval

- Open a Claim ID below to read its complete canonical JSON record.
- For filtered retrieval, run the existing canonical search from `GKB/runtime`: `npm run search:canonical -- --domain combat-mechanics --json`.
- The repository CLI searches canonical claim files only. It is a repository maintenance/retrieval tool, not a ChatGPT-hosted or player-facing runtime.
- Rebuild this index when canonical files are added, removed, or renamed. Never edit claim JSON through this index-maintenance task.

## Topic-based retrieval

This index does not assign claims to semantic topics from Claim ID prefixes. Use the read-only canonical search to retrieve records by their actual `subject` field or by text contained in the complete canonical record.

From `GKB/runtime`:

```sh
npm run search:canonical -- --domain DOMAIN_ID --subject "SUBJECT_FRAGMENT" --json
npm run search:canonical -- --domain DOMAIN_ID --query "TERM1 TERM2" --json
npm run search:canonical -- --domain DOMAIN_ID --query "TERM1" --limit 100 --offset 0 --json
```

Replace `DOMAIN_ID` with the Domain ID at the top of this index and replace the uppercase placeholders with the topic or terms being investigated.

**Search semantics and limits**
- `--subject` performs a case-insensitive substring match on the canonical `subject` field.
- `--query` requires every whitespace-separated term to occur somewhere in the serialized canonical record. A match may come from claim text, evidence, provenance, or limitations; it is not proof that the record substantively supports the topic.
- Review each returned record's complete `claim`, `subject`, `provenance`, `verificationStatus`, `applicableGameVersion`, `relationships`, and `limitations` before using it.
- Results are retrieval candidates, not a semantic classification, evidence-quality ranking, verification decision, or conflict resolution.
- Use `--limit` and `--offset` when `truncated` is true; do not treat the first page as complete.
- The command is read-only and searches canonical claim files only. It does not inspect staging records or change canonical data.

## Claim ID index

The headings below group identifiers by their literal ID prefix only. They are not semantic topic classifications.

### `CLM-D04-AT` (16)

- [`CLM-D04-AT-001`](claims/CLM-D04-AT-001.json)
- [`CLM-D04-AT-002`](claims/CLM-D04-AT-002.json)
- [`CLM-D04-AT-003`](claims/CLM-D04-AT-003.json)
- [`CLM-D04-AT-004`](claims/CLM-D04-AT-004.json)
- [`CLM-D04-AT-005`](claims/CLM-D04-AT-005.json)
- [`CLM-D04-AT-006`](claims/CLM-D04-AT-006.json)
- [`CLM-D04-AT-007`](claims/CLM-D04-AT-007.json)
- [`CLM-D04-AT-008`](claims/CLM-D04-AT-008.json)
- [`CLM-D04-AT-009`](claims/CLM-D04-AT-009.json)
- [`CLM-D04-AT-010`](claims/CLM-D04-AT-010.json)
- [`CLM-D04-AT-011`](claims/CLM-D04-AT-011.json)
- [`CLM-D04-AT-012`](claims/CLM-D04-AT-012.json)
- [`CLM-D04-AT-013`](claims/CLM-D04-AT-013.json)
- [`CLM-D04-AT-014`](claims/CLM-D04-AT-014.json)
- [`CLM-D04-AT-015`](claims/CLM-D04-AT-015.json)
- [`CLM-D04-AT-016`](claims/CLM-D04-AT-016.json)

### `CLM-D04-DMG` (2)

- [`CLM-D04-DMG-001`](claims/CLM-D04-DMG-001.json)
- [`CLM-D04-DMG-002`](claims/CLM-D04-DMG-002.json)

### `CLM-D04-DR` (10)

- [`CLM-D04-DR-001`](claims/CLM-D04-DR-001.json)
- [`CLM-D04-DR-002`](claims/CLM-D04-DR-002.json)
- [`CLM-D04-DR-003`](claims/CLM-D04-DR-003.json)
- [`CLM-D04-DR-004`](claims/CLM-D04-DR-004.json)
- [`CLM-D04-DR-005`](claims/CLM-D04-DR-005.json)
- [`CLM-D04-DR-006`](claims/CLM-D04-DR-006.json)
- [`CLM-D04-DR-007`](claims/CLM-D04-DR-007.json)
- [`CLM-D04-DR-008`](claims/CLM-D04-DR-008.json)
- [`CLM-D04-DR-009`](claims/CLM-D04-DR-009.json)
- [`CLM-D04-DR-010`](claims/CLM-D04-DR-010.json)

### `CLM-D04-LM` (4)

- [`CLM-D04-LM-001`](claims/CLM-D04-LM-001.json)
- [`CLM-D04-LM-002`](claims/CLM-D04-LM-002.json)
- [`CLM-D04-LM-003`](claims/CLM-D04-LM-003.json)
- [`CLM-D04-LM-004`](claims/CLM-D04-LM-004.json)

### `CLM-D04-MYTOWER-ATTACK-SPEED-COMPOSITION` (1)

- [`CLM-D04-MYTOWER-ATTACK-SPEED-COMPOSITION-001`](claims/CLM-D04-MYTOWER-ATTACK-SPEED-COMPOSITION-001.json)

### `CLM-D04-MYTOWER-BERSERKER-STACKING` (1)

- [`CLM-D04-MYTOWER-BERSERKER-STACKING-001`](claims/CLM-D04-MYTOWER-BERSERKER-STACKING-001.json)

### `CLM-D04-MYTOWER-BOUNCE-SHOT-CHAIN` (1)

- [`CLM-D04-MYTOWER-BOUNCE-SHOT-CHAIN-001`](claims/CLM-D04-MYTOWER-BOUNCE-SHOT-CHAIN-001.json)

### `CLM-D04-MYTOWER-CRITICAL-AVERAGE-FORMULA` (1)

- [`CLM-D04-MYTOWER-CRITICAL-AVERAGE-FORMULA-001`](claims/CLM-D04-MYTOWER-CRITICAL-AVERAGE-FORMULA-001.json)

### `CLM-D04-MYTOWER-DAMAGE-METER-FORMULA` (1)

- [`CLM-D04-MYTOWER-DAMAGE-METER-FORMULA-001`](claims/CLM-D04-MYTOWER-DAMAGE-METER-FORMULA-001.json)

### `CLM-D04-MYTOWER-DAMAGE-PRODUCT` (1)

- [`CLM-D04-MYTOWER-DAMAGE-PRODUCT-001`](claims/CLM-D04-MYTOWER-DAMAGE-PRODUCT-001.json)

### `CLM-D04-MYTOWER-DAMAGE-TAKEN-ORDER` (1)

- [`CLM-D04-MYTOWER-DAMAGE-TAKEN-ORDER-001`](claims/CLM-D04-MYTOWER-DAMAGE-TAKEN-ORDER-001.json)

### `CLM-D04-MYTOWER-DEFENSE-ABSOLUTE-COMPOSITION` (1)

- [`CLM-D04-MYTOWER-DEFENSE-ABSOLUTE-COMPOSITION-001`](claims/CLM-D04-MYTOWER-DEFENSE-ABSOLUTE-COMPOSITION-001.json)

### `CLM-D04-MYTOWER-EHP-EREC-DEFINITIONS` (1)

- [`CLM-D04-MYTOWER-EHP-EREC-DEFINITIONS-001`](claims/CLM-D04-MYTOWER-EHP-EREC-DEFINITIONS-001.json)

### `CLM-D04-MYTOWER-FRAME-RATE-DEPENDENCE` (1)

- [`CLM-D04-MYTOWER-FRAME-RATE-DEPENDENCE-001`](claims/CLM-D04-MYTOWER-FRAME-RATE-DEPENDENCE-001.json)

### `CLM-D04-MYTOWER-HEALTH-REGEN-MECHANICS` (1)

- [`CLM-D04-MYTOWER-HEALTH-REGEN-MECHANICS-001`](claims/CLM-D04-MYTOWER-HEALTH-REGEN-MECHANICS-001.json)

### `CLM-D04-MYTOWER-HEALTH-STACKING` (1)

- [`CLM-D04-MYTOWER-HEALTH-STACKING-001`](claims/CLM-D04-MYTOWER-HEALTH-STACKING-001.json)

### `CLM-D04-MYTOWER-KNOCKBACK-DISPLACEMENT` (1)

- [`CLM-D04-MYTOWER-KNOCKBACK-DISPLACEMENT-001`](claims/CLM-D04-MYTOWER-KNOCKBACK-DISPLACEMENT-001.json)

### `CLM-D04-MYTOWER-LAND-MINE-MECHANICS` (1)

- [`CLM-D04-MYTOWER-LAND-MINE-MECHANICS-001`](claims/CLM-D04-MYTOWER-LAND-MINE-MECHANICS-001.json)

### `CLM-D04-MYTOWER-LIFESTEAL-APPLICATION` (1)

- [`CLM-D04-MYTOWER-LIFESTEAL-APPLICATION-001`](claims/CLM-D04-MYTOWER-LIFESTEAL-APPLICATION-001.json)

### `CLM-D04-MYTOWER-MULTISHOT-SELECTION` (1)

- [`CLM-D04-MYTOWER-MULTISHOT-SELECTION-001`](claims/CLM-D04-MYTOWER-MULTISHOT-SELECTION-001.json)

### `CLM-D04-MYTOWER-ORB-HIT-RULES` (1)

- [`CLM-D04-MYTOWER-ORB-HIT-RULES-001`](claims/CLM-D04-MYTOWER-ORB-HIT-RULES-001.json)

### `CLM-D04-MYTOWER-PROJECTILE-HIT-ORDER` (1)

- [`CLM-D04-MYTOWER-PROJECTILE-HIT-ORDER-001`](claims/CLM-D04-MYTOWER-PROJECTILE-HIT-ORDER-001.json)

### `CLM-D04-MYTOWER-RANGE-SOFTENING` (1)

- [`CLM-D04-MYTOWER-RANGE-SOFTENING-001`](claims/CLM-D04-MYTOWER-RANGE-SOFTENING-001.json)

### `CLM-D04-MYTOWER-RAPID-FIRE-WINDOW` (1)

- [`CLM-D04-MYTOWER-RAPID-FIRE-WINDOW-001`](claims/CLM-D04-MYTOWER-RAPID-FIRE-WINDOW-001.json)

### `CLM-D04-MYTOWER-RECOVERY-PACKAGE-MECHANICS` (1)

- [`CLM-D04-MYTOWER-RECOVERY-PACKAGE-MECHANICS-001`](claims/CLM-D04-MYTOWER-RECOVERY-PACKAGE-MECHANICS-001.json)

### `CLM-D04-MYTOWER-REND-ARMOR-STACKING` (1)

- [`CLM-D04-MYTOWER-REND-ARMOR-STACKING-001`](claims/CLM-D04-MYTOWER-REND-ARMOR-STACKING-001.json)

### `CLM-D04-MYTOWER-SHOCKWAVE-MECHANICS` (1)

- [`CLM-D04-MYTOWER-SHOCKWAVE-MECHANICS-001`](claims/CLM-D04-MYTOWER-SHOCKWAVE-MECHANICS-001.json)

### `CLM-D04-MYTOWER-TARGET-PRIORITY` (1)

- [`CLM-D04-MYTOWER-TARGET-PRIORITY-001`](claims/CLM-D04-MYTOWER-TARGET-PRIORITY-001.json)

### `CLM-D04-MYTOWER-THORNS-PROTECTOR` (1)

- [`CLM-D04-MYTOWER-THORNS-PROTECTOR-001`](claims/CLM-D04-MYTOWER-THORNS-PROTECTOR-001.json)

### `CLM-D04-MYTOWER-THORNS-TRIGGER` (1)

- [`CLM-D04-MYTOWER-THORNS-TRIGGER-001`](claims/CLM-D04-MYTOWER-THORNS-TRIGGER-001.json)

### `CLM-D04-MYTOWER-WALL-MECHANICS` (1)

- [`CLM-D04-MYTOWER-WALL-MECHANICS-001`](claims/CLM-D04-MYTOWER-WALL-MECHANICS-001.json)

### `CLM-D04-OR` (3)

- [`CLM-D04-OR-001`](claims/CLM-D04-OR-001.json)
- [`CLM-D04-OR-002`](claims/CLM-D04-OR-002.json)
- [`CLM-D04-OR-003`](claims/CLM-D04-OR-003.json)

### `CLM-D04-PLAYER-TESTING-DP-TRIGGER-REPEATABILITY-V30` (1)

- [`CLM-D04-PLAYER-TESTING-DP-TRIGGER-REPEATABILITY-V30-001`](claims/CLM-D04-PLAYER-TESTING-DP-TRIGGER-REPEATABILITY-V30-001.json)

### `CLM-D04-SDK-CM` (10)

- [`CLM-D04-SDK-CM-001`](claims/CLM-D04-SDK-CM-001.json)
- [`CLM-D04-SDK-CM-002`](claims/CLM-D04-SDK-CM-002.json)
- [`CLM-D04-SDK-CM-003`](claims/CLM-D04-SDK-CM-003.json)
- [`CLM-D04-SDK-CM-004`](claims/CLM-D04-SDK-CM-004.json)
- [`CLM-D04-SDK-CM-006`](claims/CLM-D04-SDK-CM-006.json)
- [`CLM-D04-SDK-CM-007`](claims/CLM-D04-SDK-CM-007.json)
- [`CLM-D04-SDK-CM-008`](claims/CLM-D04-SDK-CM-008.json)
- [`CLM-D04-SDK-CM-009`](claims/CLM-D04-SDK-CM-009.json)
- [`CLM-D04-SDK-CM-010`](claims/CLM-D04-SDK-CM-010.json)
- [`CLM-D04-SDK-CM-011`](claims/CLM-D04-SDK-CM-011.json)

### `CLM-D04-SV` (13)

- [`CLM-D04-SV-001`](claims/CLM-D04-SV-001.json)
- [`CLM-D04-SV-002`](claims/CLM-D04-SV-002.json)
- [`CLM-D04-SV-003`](claims/CLM-D04-SV-003.json)
- [`CLM-D04-SV-004`](claims/CLM-D04-SV-004.json)
- [`CLM-D04-SV-005`](claims/CLM-D04-SV-005.json)
- [`CLM-D04-SV-006`](claims/CLM-D04-SV-006.json)
- [`CLM-D04-SV-007`](claims/CLM-D04-SV-007.json)
- [`CLM-D04-SV-008`](claims/CLM-D04-SV-008.json)
- [`CLM-D04-SV-009`](claims/CLM-D04-SV-009.json)
- [`CLM-D04-SV-010`](claims/CLM-D04-SV-010.json)
- [`CLM-D04-SV-011`](claims/CLM-D04-SV-011.json)
- [`CLM-D04-SV-012`](claims/CLM-D04-SV-012.json)
- [`CLM-D04-SV-013`](claims/CLM-D04-SV-013.json)

### `CLM-D04-SW` (1)

- [`CLM-D04-SW-001`](claims/CLM-D04-SW-001.json)

### `CLM-D04-TF` (3)

- [`CLM-D04-TF-001`](claims/CLM-D04-TF-001.json)
- [`CLM-D04-TF-002`](claims/CLM-D04-TF-002.json)
- [`CLM-D04-TF-003`](claims/CLM-D04-TF-003.json)

### `CLM-D04-TH` (9)

- [`CLM-D04-TH-001`](claims/CLM-D04-TH-001.json)
- [`CLM-D04-TH-002`](claims/CLM-D04-TH-002.json)
- [`CLM-D04-TH-003`](claims/CLM-D04-TH-003.json)
- [`CLM-D04-TH-004`](claims/CLM-D04-TH-004.json)
- [`CLM-D04-TH-005`](claims/CLM-D04-TH-005.json)
- [`CLM-D04-TH-006`](claims/CLM-D04-TH-006.json)
- [`CLM-D04-TH-007`](claims/CLM-D04-TH-007.json)
- [`CLM-D04-TH-008`](claims/CLM-D04-TH-008.json)
- [`CLM-D04-TH-009`](claims/CLM-D04-TH-009.json)

### `CLM-D04-WL` (1)

- [`CLM-D04-WL-001`](claims/CLM-D04-WL-001.json)

---

**Index coverage:** 100 claim-file paths from the inspected tree. This is a file inventory, not a quality, verification, or evidence-completeness assessment.
