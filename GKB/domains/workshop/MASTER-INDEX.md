# Workshop — Canonical Master Index

**Domain ID:** `workshop`  
**Canonical claim files at inspected GKB snapshot:** 28  
**Index generated from GKB HEAD:** `131347f76fa7e4ecb9fdfd6e4f9f8954a3d8dde2` (2026-12-14)  
**Canonical storage:** `GKB/domains/workshop/claims/`

## Purpose and authority

This document is a navigation index for the Workshop domain. It does not replace, combine, summarize as verified, or modify canonical claim records. Each linked JSON file remains the individual source of truth for its claim, provenance, verification status, version scope, limitations, and relationships.

Use the claim record itself before answering a factual question. Do not infer a claim's meaning, verification status, current applicability, or source quality from its Claim ID or its presence in this index. Preserve competing claims and their provenance; do not silently choose a winner. Absence of a claim from this snapshot index means only that no matching claim file was present at the inspected commit.

## Retrieval

- Open a Claim ID below to read its complete canonical JSON record.
- For filtered retrieval, run the existing canonical search from `GKB/runtime`: `npm run search:canonical -- --domain workshop --json`.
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

### `CLM-D06-GRE` (5)

- [`CLM-D06-GRE-001`](claims/CLM-D06-GRE-001.json)
- [`CLM-D06-GRE-002`](claims/CLM-D06-GRE-002.json)
- [`CLM-D06-GRE-003`](claims/CLM-D06-GRE-003.json)
- [`CLM-D06-GRE-004`](claims/CLM-D06-GRE-004.json)
- [`CLM-D06-GRE-005`](claims/CLM-D06-GRE-005.json)

### `CLM-D06-MYTOWER-ATTACK-SPEED-OPENING` (1)

- [`CLM-D06-MYTOWER-ATTACK-SPEED-OPENING-001`](claims/CLM-D06-MYTOWER-ATTACK-SPEED-OPENING-001.json)

### `CLM-D06-MYTOWER-COINS-KILL-BONUS-OPENING` (1)

- [`CLM-D06-MYTOWER-COINS-KILL-BONUS-OPENING-001`](claims/CLM-D06-MYTOWER-COINS-KILL-BONUS-OPENING-001.json)

### `CLM-D06-MYTOWER-CRITICAL-CHANCE-OPENING` (1)

- [`CLM-D06-MYTOWER-CRITICAL-CHANCE-OPENING-001`](claims/CLM-D06-MYTOWER-CRITICAL-CHANCE-OPENING-001.json)

### `CLM-D06-MYTOWER-DEFENSE-ABSOLUTE-OPENING` (1)

- [`CLM-D06-MYTOWER-DEFENSE-ABSOLUTE-OPENING-001`](claims/CLM-D06-MYTOWER-DEFENSE-ABSOLUTE-OPENING-001.json)

### `CLM-D06-MYTOWER-ENEMY-HEALTH-LEVEL-SKIP-CAP` (1)

- [`CLM-D06-MYTOWER-ENEMY-HEALTH-LEVEL-SKIP-CAP-001`](claims/CLM-D06-MYTOWER-ENEMY-HEALTH-LEVEL-SKIP-CAP-001.json)

### `CLM-D06-MYTOWER-ENEMY-HEALTH-LEVEL-SKIP-CAP-INTERPRETATION` (1)

- [`CLM-D06-MYTOWER-ENEMY-HEALTH-LEVEL-SKIP-CAP-INTERPRETATION-001`](claims/CLM-D06-MYTOWER-ENEMY-HEALTH-LEVEL-SKIP-CAP-INTERPRETATION-001.json)

### `CLM-D06-MYTOWER-FREE-UTILITY-UPGRADE` (1)

- [`CLM-D06-MYTOWER-FREE-UTILITY-UPGRADE-001`](claims/CLM-D06-MYTOWER-FREE-UTILITY-UPGRADE-001.json)

### `CLM-D06-MYTOWER-HEALTH-CAP-OPENING` (1)

- [`CLM-D06-MYTOWER-HEALTH-CAP-OPENING-001`](claims/CLM-D06-MYTOWER-HEALTH-CAP-OPENING-001.json)

### `CLM-D06-MYTOWER-HEALTH-REGEN-OPENING` (1)

- [`CLM-D06-MYTOWER-HEALTH-REGEN-OPENING-001`](claims/CLM-D06-MYTOWER-HEALTH-REGEN-OPENING-001.json)

### `CLM-D06-MYTOWER-LAND-MINE-DAMAGE-OPENING` (1)

- [`CLM-D06-MYTOWER-LAND-MINE-DAMAGE-OPENING-001`](claims/CLM-D06-MYTOWER-LAND-MINE-DAMAGE-OPENING-001.json)

### `CLM-D06-MYTOWER-LIFESTEAL-OPENING` (1)

- [`CLM-D06-MYTOWER-LIFESTEAL-OPENING-001`](claims/CLM-D06-MYTOWER-LIFESTEAL-OPENING-001.json)

### `CLM-D06-MYTOWER-MAX-RECOVERY-OPENING` (1)

- [`CLM-D06-MYTOWER-MAX-RECOVERY-OPENING-001`](claims/CLM-D06-MYTOWER-MAX-RECOVERY-OPENING-001.json)

### `CLM-D06-MYTOWER-MULTISHOT-CHANCE-OPENING` (1)

- [`CLM-D06-MYTOWER-MULTISHOT-CHANCE-OPENING-001`](claims/CLM-D06-MYTOWER-MULTISHOT-CHANCE-OPENING-001.json)

### `CLM-D06-MYTOWER-RECOVERY-AMOUNT-OPENING` (1)

- [`CLM-D06-MYTOWER-RECOVERY-AMOUNT-OPENING-001`](claims/CLM-D06-MYTOWER-RECOVERY-AMOUNT-OPENING-001.json)

### `CLM-D06-MYTOWER-REND-ARMOR-MULT-OPENING` (1)

- [`CLM-D06-MYTOWER-REND-ARMOR-MULT-OPENING-001`](claims/CLM-D06-MYTOWER-REND-ARMOR-MULT-OPENING-001.json)

### `CLM-D06-MYTOWER-THORNS-OPENING` (1)

- [`CLM-D06-MYTOWER-THORNS-OPENING-001`](claims/CLM-D06-MYTOWER-THORNS-OPENING-001.json)

### `CLM-D06-SDK` (7)

- [`CLM-D06-SDK-001`](claims/CLM-D06-SDK-001.json)
- [`CLM-D06-SDK-002`](claims/CLM-D06-SDK-002.json)
- [`CLM-D06-SDK-003`](claims/CLM-D06-SDK-003.json)
- [`CLM-D06-SDK-004`](claims/CLM-D06-SDK-004.json)
- [`CLM-D06-SDK-005`](claims/CLM-D06-SDK-005.json)
- [`CLM-D06-SDK-006`](claims/CLM-D06-SDK-006.json)
- [`CLM-D06-SDK-007`](claims/CLM-D06-SDK-007.json)

---

**Index coverage:** 28 claim-file paths from the inspected tree. This is a file inventory, not a quality, verification, or evidence-completeness assessment.
