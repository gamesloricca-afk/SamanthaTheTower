# Relics — Canonical Master Index

**Domain ID:** `relics`  
**Canonical claim files at inspected GKB snapshot:** 45  
**Index generated from GKB HEAD:** `131347f76fa7e4ecb9fdfd6e4f9f8954a3d8dde2` (2026-12-14)  
**Canonical storage:** `GKB/domains/relics/claims/`

## Purpose and authority

This document is a navigation index for the Relics domain. It does not replace, combine, summarize as verified, or modify canonical claim records. Each linked JSON file remains the individual source of truth for its claim, provenance, verification status, version scope, limitations, and relationships.

Use the claim record itself before answering a factual question. Do not infer a claim's meaning, verification status, current applicability, or source quality from its Claim ID or its presence in this index. Preserve competing claims and their provenance; do not silently choose a winner. Absence of a claim from this snapshot index means only that no matching claim file was present at the inspected commit.

## Retrieval

- Open a Claim ID below to read its complete canonical JSON record.
- For filtered retrieval, run the existing canonical search from `GKB/runtime`: `npm run search:canonical -- --domain relics --json`.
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

### `CLM-D14-GRE` (3)

- [`CLM-D14-GRE-001`](claims/CLM-D14-GRE-001.json)
- [`CLM-D14-GRE-002`](claims/CLM-D14-GRE-002.json)
- [`CLM-D14-GRE-003`](claims/CLM-D14-GRE-003.json)

### `CLM-D14-MYTOWER-UW-ULTIMATE-DAMAGE-ORDER` (1)

- [`CLM-D14-MYTOWER-UW-ULTIMATE-DAMAGE-ORDER-001`](claims/CLM-D14-MYTOWER-UW-ULTIMATE-DAMAGE-ORDER-001.json)

### `CLM-D14-MYTOWER-UW-ULTIMATE-DAMAGE-SCOPE` (1)

- [`CLM-D14-MYTOWER-UW-ULTIMATE-DAMAGE-SCOPE-001`](claims/CLM-D14-MYTOWER-UW-ULTIMATE-DAMAGE-SCOPE-001.json)

### `CLM-D14-SDK` (32)

- [`CLM-D14-SDK-001`](claims/CLM-D14-SDK-001.json)
- [`CLM-D14-SDK-002`](claims/CLM-D14-SDK-002.json)
- [`CLM-D14-SDK-003`](claims/CLM-D14-SDK-003.json)
- [`CLM-D14-SDK-004`](claims/CLM-D14-SDK-004.json)
- [`CLM-D14-SDK-005`](claims/CLM-D14-SDK-005.json)
- [`CLM-D14-SDK-006`](claims/CLM-D14-SDK-006.json)
- [`CLM-D14-SDK-007`](claims/CLM-D14-SDK-007.json)
- [`CLM-D14-SDK-008`](claims/CLM-D14-SDK-008.json)
- [`CLM-D14-SDK-009`](claims/CLM-D14-SDK-009.json)
- [`CLM-D14-SDK-010`](claims/CLM-D14-SDK-010.json)
- [`CLM-D14-SDK-011`](claims/CLM-D14-SDK-011.json)
- [`CLM-D14-SDK-012`](claims/CLM-D14-SDK-012.json)
- [`CLM-D14-SDK-013`](claims/CLM-D14-SDK-013.json)
- [`CLM-D14-SDK-014`](claims/CLM-D14-SDK-014.json)
- [`CLM-D14-SDK-015`](claims/CLM-D14-SDK-015.json)
- [`CLM-D14-SDK-016`](claims/CLM-D14-SDK-016.json)
- [`CLM-D14-SDK-017`](claims/CLM-D14-SDK-017.json)
- [`CLM-D14-SDK-018`](claims/CLM-D14-SDK-018.json)
- [`CLM-D14-SDK-019`](claims/CLM-D14-SDK-019.json)
- [`CLM-D14-SDK-020`](claims/CLM-D14-SDK-020.json)
- [`CLM-D14-SDK-021`](claims/CLM-D14-SDK-021.json)
- [`CLM-D14-SDK-022`](claims/CLM-D14-SDK-022.json)
- [`CLM-D14-SDK-023`](claims/CLM-D14-SDK-023.json)
- [`CLM-D14-SDK-024`](claims/CLM-D14-SDK-024.json)
- [`CLM-D14-SDK-025`](claims/CLM-D14-SDK-025.json)
- [`CLM-D14-SDK-026`](claims/CLM-D14-SDK-026.json)
- [`CLM-D14-SDK-027`](claims/CLM-D14-SDK-027.json)
- [`CLM-D14-SDK-028`](claims/CLM-D14-SDK-028.json)
- [`CLM-D14-SDK-029`](claims/CLM-D14-SDK-029.json)
- [`CLM-D14-SDK-030`](claims/CLM-D14-SDK-030.json)
- [`CLM-D14-SDK-031`](claims/CLM-D14-SDK-031.json)
- [`CLM-D14-SDK-032`](claims/CLM-D14-SDK-032.json)

### `CLM-D14-TOWERHUB-EVENT-COUNT-2026-11` (1)

- [`CLM-D14-TOWERHUB-EVENT-COUNT-2026-11-27`](claims/CLM-D14-TOWERHUB-EVENT-COUNT-2026-11-27.json)

### `CLM-D14-TOWERHUB-EVENT-MEDAL-THRESHOLDS-2026-11` (1)

- [`CLM-D14-TOWERHUB-EVENT-MEDAL-THRESHOLDS-2026-11-27`](claims/CLM-D14-TOWERHUB-EVENT-MEDAL-THRESHOLDS-2026-11-27.json)

### `CLM-D14-TOWERHUB-LABSPEED` (1)

- [`CLM-D14-TOWERHUB-LABSPEED-001`](claims/CLM-D14-TOWERHUB-LABSPEED-001.json)

### `CLM-D14-TOWERHUB-LABSPEED-2026-11` (1)

- [`CLM-D14-TOWERHUB-LABSPEED-2026-11-27`](claims/CLM-D14-TOWERHUB-LABSPEED-2026-11-27.json)

### `CLM-D14-TOWERHUB-RELIC-COUNT-2026-11` (1)

- [`CLM-D14-TOWERHUB-RELIC-COUNT-2026-11-27`](claims/CLM-D14-TOWERHUB-RELIC-COUNT-2026-11-27.json)

### `CLM-D14-TOWERHUB-RELICS-PASSIVE-2026-11` (1)

- [`CLM-D14-TOWERHUB-RELICS-PASSIVE-2026-11-27`](claims/CLM-D14-TOWERHUB-RELICS-PASSIVE-2026-11-27.json)

### `CLM-D14-TOWERHUB-STACKING-2026-11` (1)

- [`CLM-D14-TOWERHUB-STACKING-2026-11-27`](claims/CLM-D14-TOWERHUB-STACKING-2026-11-27.json)

### `CLM-D14-TOWERHUB-UNLOCK-SOURCES-2026-11` (1)

- [`CLM-D14-TOWERHUB-UNLOCK-SOURCES-2026-11-27`](claims/CLM-D14-TOWERHUB-UNLOCK-SOURCES-2026-11-27.json)

---

**Index coverage:** 45 claim-file paths from the inspected tree. This is a file inventory, not a quality, verification, or evidence-completeness assessment.
