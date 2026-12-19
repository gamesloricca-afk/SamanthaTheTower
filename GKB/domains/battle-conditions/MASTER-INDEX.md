# Battle Conditions — Canonical Master Index

**Domain ID:** `battle-conditions`  
**Canonical claim files at inspected GKB snapshot:** 43  
**Index generated from GKB HEAD:** `131347f76fa7e4ecb9fdfd6e4f9f8954a3d8dde2` (2026-12-14)  
**Canonical storage:** `GKB/domains/battle-conditions/claims/`

## Purpose and authority

This document is a navigation index for the Battle Conditions domain. It does not replace, combine, summarize as verified, or modify canonical claim records. Each linked JSON file remains the individual source of truth for its claim, provenance, verification status, version scope, limitations, and relationships.

Use the claim record itself before answering a factual question. Do not infer a claim's meaning, verification status, current applicability, or source quality from its Claim ID or its presence in this index. Preserve competing claims and their provenance; do not silently choose a winner. Absence of a claim from this snapshot index means only that no matching claim file was present at the inspected commit.

## Retrieval

- Open a Claim ID below to read its complete canonical JSON record.
- For filtered retrieval, run the existing canonical search from `GKB/runtime`: `npm run search:canonical -- --domain battle-conditions --json`.
- The repository CLI searches canonical claim files only. It is a repository maintenance/retrieval tool, not a ChatGPT-hosted or player-facing runtime.
- Rebuild this index when canonical files are added, removed, or renamed. Never edit claim JSON through this index-maintenance task.

## Topic-based retrieval

This index does not assign claims to semantic topics from Claim ID prefixes. Use the read-only canonical search to retrieve records by their actual `subject` field or by text contained in the complete canonical record.

From `GKB/runtime`:

```sh
# Search the subject field for a topic fragment
npm run search:canonical -- --domain DOMAIN_ID --subject "SUBJECT_FRAGMENT" --json

# Search all canonical record fields (claim text, subject, evidence, provenance, limitations, etc.)
npm run search:canonical -- --domain DOMAIN_ID --query "TERM1 TERM2" --json

# Page through a large result set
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

### `CLM-D03-BC` (3)

- [`CLM-D03-BC-001`](claims/CLM-D03-BC-001.json)
- [`CLM-D03-BC-002`](claims/CLM-D03-BC-002.json)
- [`CLM-D03-BC-003`](claims/CLM-D03-BC-003.json)

### `CLM-D03-MYTOWER-ARMORED-ENEMIES-CRIT` (1)

- [`CLM-D03-MYTOWER-ARMORED-ENEMIES-CRIT-001`](claims/CLM-D03-MYTOWER-ARMORED-ENEMIES-CRIT-001.json)

### `CLM-D03-MYTOWER-DISSONANCE-RUN-RESTRICTIONS` (1)

- [`CLM-D03-MYTOWER-DISSONANCE-RUN-RESTRICTIONS-001`](claims/CLM-D03-MYTOWER-DISSONANCE-RUN-RESTRICTIONS-001.json)

### `CLM-D03-MYTOWER-RANGED-ULTIMATE-LAB` (1)

- [`CLM-D03-MYTOWER-RANGED-ULTIMATE-LAB-001`](claims/CLM-D03-MYTOWER-RANGED-ULTIMATE-LAB-001.json)

### `CLM-D03-MYTOWER-TOURNAMENT-HEAT` (1)

- [`CLM-D03-MYTOWER-TOURNAMENT-HEAT-001`](claims/CLM-D03-MYTOWER-TOURNAMENT-HEAT-001.json)

### `CLM-D03-MYTOWER-UW-DURATIONS` (1)

- [`CLM-D03-MYTOWER-UW-DURATIONS-001`](claims/CLM-D03-MYTOWER-UW-DURATIONS-001.json)

### `CLM-D03-OFFICIAL-DISSONANCE` (1)

- [`CLM-D03-OFFICIAL-DISSONANCE-001`](claims/CLM-D03-OFFICIAL-DISSONANCE-001.json)

### `CLM-D03-OFFICIAL-DISSONANT-RUN-UW-DISABLED` (1)

- [`CLM-D03-OFFICIAL-DISSONANT-RUN-UW-DISABLED-001`](claims/CLM-D03-OFFICIAL-DISSONANT-RUN-UW-DISABLED-001.json)

### `CLM-D03-OFFICIAL-OVERHEAT` (1)

- [`CLM-D03-OFFICIAL-OVERHEAT-001`](claims/CLM-D03-OFFICIAL-OVERHEAT-001.json)

### `CLM-D03-OFFICIAL-T22-24-CONDITIONS` (1)

- [`CLM-D03-OFFICIAL-T22-24-CONDITIONS-001`](claims/CLM-D03-OFFICIAL-T22-24-CONDITIONS-001.json)

### `CLM-D03-SDK-BC` (31)

- [`CLM-D03-SDK-BC-001`](claims/CLM-D03-SDK-BC-001.json)
- [`CLM-D03-SDK-BC-002`](claims/CLM-D03-SDK-BC-002.json)
- [`CLM-D03-SDK-BC-003`](claims/CLM-D03-SDK-BC-003.json)
- [`CLM-D03-SDK-BC-004`](claims/CLM-D03-SDK-BC-004.json)
- [`CLM-D03-SDK-BC-005`](claims/CLM-D03-SDK-BC-005.json)
- [`CLM-D03-SDK-BC-006`](claims/CLM-D03-SDK-BC-006.json)
- [`CLM-D03-SDK-BC-007`](claims/CLM-D03-SDK-BC-007.json)
- [`CLM-D03-SDK-BC-008`](claims/CLM-D03-SDK-BC-008.json)
- [`CLM-D03-SDK-BC-009`](claims/CLM-D03-SDK-BC-009.json)
- [`CLM-D03-SDK-BC-010`](claims/CLM-D03-SDK-BC-010.json)
- [`CLM-D03-SDK-BC-011`](claims/CLM-D03-SDK-BC-011.json)
- [`CLM-D03-SDK-BC-012`](claims/CLM-D03-SDK-BC-012.json)
- [`CLM-D03-SDK-BC-013`](claims/CLM-D03-SDK-BC-013.json)
- [`CLM-D03-SDK-BC-014`](claims/CLM-D03-SDK-BC-014.json)
- [`CLM-D03-SDK-BC-015`](claims/CLM-D03-SDK-BC-015.json)
- [`CLM-D03-SDK-BC-016`](claims/CLM-D03-SDK-BC-016.json)
- [`CLM-D03-SDK-BC-017`](claims/CLM-D03-SDK-BC-017.json)
- [`CLM-D03-SDK-BC-018`](claims/CLM-D03-SDK-BC-018.json)
- [`CLM-D03-SDK-BC-019`](claims/CLM-D03-SDK-BC-019.json)
- [`CLM-D03-SDK-BC-020`](claims/CLM-D03-SDK-BC-020.json)
- [`CLM-D03-SDK-BC-021`](claims/CLM-D03-SDK-BC-021.json)
- [`CLM-D03-SDK-BC-022`](claims/CLM-D03-SDK-BC-022.json)
- [`CLM-D03-SDK-BC-023`](claims/CLM-D03-SDK-BC-023.json)
- [`CLM-D03-SDK-BC-024`](claims/CLM-D03-SDK-BC-024.json)
- [`CLM-D03-SDK-BC-025`](claims/CLM-D03-SDK-BC-025.json)
- [`CLM-D03-SDK-BC-026`](claims/CLM-D03-SDK-BC-026.json)
- [`CLM-D03-SDK-BC-027`](claims/CLM-D03-SDK-BC-027.json)
- [`CLM-D03-SDK-BC-028`](claims/CLM-D03-SDK-BC-028.json)
- [`CLM-D03-SDK-BC-029`](claims/CLM-D03-SDK-BC-029.json)
- [`CLM-D03-SDK-BC-030`](claims/CLM-D03-SDK-BC-030.json)
- [`CLM-D03-SDK-BC-031`](claims/CLM-D03-SDK-BC-031.json)

---

**Index coverage:** 43 claim-file paths from the inspected tree. This is a file inventory, not a quality, verification, or evidence-completeness assessment.
