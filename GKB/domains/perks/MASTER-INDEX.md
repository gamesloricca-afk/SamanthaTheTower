# Perks — Canonical Master Index

**Domain ID:** `perks`  
**Canonical claim files at inspected GKB snapshot:** 157  
**Index generated from GKB HEAD:** `131347f76fa7e4ecb9fdfd6e4f9f8954a3d8dde2` (2026-12-14)  
**Canonical storage:** `GKB/domains/perks/claims/`

## Purpose and authority

This document is a navigation index for the Perks domain. It does not replace, combine, summarize as verified, or modify canonical claim records. Each linked JSON file remains the individual source of truth for its claim, provenance, verification status, version scope, limitations, and relationships.

Use the claim record itself before answering a factual question. Do not infer a claim's meaning, verification status, current applicability, or source quality from its Claim ID or its presence in this index. Preserve competing claims and their provenance; do not silently choose a winner. Absence of a claim from this snapshot index means only that no matching claim file was present at the inspected commit.

## Retrieval

- Open a Claim ID below to read its complete canonical JSON record.
- For filtered retrieval, run the existing canonical search from `GKB/runtime`: `npm run search:canonical -- --domain perks --json`.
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

### `CLM-D13-GRE` (19)

- [`CLM-D13-GRE-001`](claims/CLM-D13-GRE-001.json)
- [`CLM-D13-GRE-002`](claims/CLM-D13-GRE-002.json)
- [`CLM-D13-GRE-003`](claims/CLM-D13-GRE-003.json)
- [`CLM-D13-GRE-004`](claims/CLM-D13-GRE-004.json)
- [`CLM-D13-GRE-005`](claims/CLM-D13-GRE-005.json)
- [`CLM-D13-GRE-006`](claims/CLM-D13-GRE-006.json)
- [`CLM-D13-GRE-007`](claims/CLM-D13-GRE-007.json)
- [`CLM-D13-GRE-008`](claims/CLM-D13-GRE-008.json)
- [`CLM-D13-GRE-009`](claims/CLM-D13-GRE-009.json)
- [`CLM-D13-GRE-010`](claims/CLM-D13-GRE-010.json)
- [`CLM-D13-GRE-011`](claims/CLM-D13-GRE-011.json)
- [`CLM-D13-GRE-012`](claims/CLM-D13-GRE-012.json)
- [`CLM-D13-GRE-013`](claims/CLM-D13-GRE-013.json)
- [`CLM-D13-GRE-014`](claims/CLM-D13-GRE-014.json)
- [`CLM-D13-GRE-015`](claims/CLM-D13-GRE-015.json)
- [`CLM-D13-GRE-016`](claims/CLM-D13-GRE-016.json)
- [`CLM-D13-GRE-017`](claims/CLM-D13-GRE-017.json)
- [`CLM-D13-GRE-018`](claims/CLM-D13-GRE-018.json)
- [`CLM-D13-GRE-019`](claims/CLM-D13-GRE-019.json)

### `CLM-D13-MYTOWER-AUTO-PICK-WINDOW` (1)

- [`CLM-D13-MYTOWER-AUTO-PICK-WINDOW-001`](claims/CLM-D13-MYTOWER-AUTO-PICK-WINDOW-001.json)

### `CLM-D13-MYTOWER-BAN-PERKS-MAX-COUNT` (1)

- [`CLM-D13-MYTOWER-BAN-PERKS-MAX-COUNT-001`](claims/CLM-D13-MYTOWER-BAN-PERKS-MAX-COUNT-001.json)

### `CLM-D13-MYTOWER-BANS-FIRST-CHOICE-INTERACTION` (1)

- [`CLM-D13-MYTOWER-BANS-FIRST-CHOICE-INTERACTION-001`](claims/CLM-D13-MYTOWER-BANS-FIRST-CHOICE-INTERACTION-001.json)

### `CLM-D13-MYTOWER-BASE-PICK-SCHEDULE` (1)

- [`CLM-D13-MYTOWER-BASE-PICK-SCHEDULE-001`](claims/CLM-D13-MYTOWER-BASE-PICK-SCHEDULE-001.json)

### `CLM-D13-MYTOWER-DEFENSE-PERCENT-OFFER-CAP` (1)

- [`CLM-D13-MYTOWER-DEFENSE-PERCENT-OFFER-CAP-001`](claims/CLM-D13-MYTOWER-DEFENSE-PERCENT-OFFER-CAP-001.json)

### `CLM-D13-MYTOWER-FIRST-PERK-CHOICE-LEVELS` (1)

- [`CLM-D13-MYTOWER-FIRST-PERK-CHOICE-LEVELS-001`](claims/CLM-D13-MYTOWER-FIRST-PERK-CHOICE-LEVELS-001.json)

### `CLM-D13-MYTOWER-FIRST-PERK-CHOICE-SKIP-CONDITIONS` (1)

- [`CLM-D13-MYTOWER-FIRST-PERK-CHOICE-SKIP-CONDITIONS-001`](claims/CLM-D13-MYTOWER-FIRST-PERK-CHOICE-SKIP-CONDITIONS-001.json)

### `CLM-D13-MYTOWER-GAME-SPEED-IMMEDIATE-APPLICATION` (1)

- [`CLM-D13-MYTOWER-GAME-SPEED-IMMEDIATE-APPLICATION-001`](claims/CLM-D13-MYTOWER-GAME-SPEED-IMMEDIATE-APPLICATION-001.json)

### `CLM-D13-MYTOWER-INTRO-SPRINT-WAVES-REQUIRED` (1)

- [`CLM-D13-MYTOWER-INTRO-SPRINT-WAVES-REQUIRED-001`](claims/CLM-D13-MYTOWER-INTRO-SPRINT-WAVES-REQUIRED-001.json)

### `CLM-D13-MYTOWER-LABS-ONLY-OFFER-RULES` (1)

- [`CLM-D13-MYTOWER-LABS-ONLY-OFFER-RULES-001`](claims/CLM-D13-MYTOWER-LABS-ONLY-OFFER-RULES-001.json)

### `CLM-D13-MYTOWER-OFFER-SEEDING` (1)

- [`CLM-D13-MYTOWER-OFFER-SEEDING-001`](claims/CLM-D13-MYTOWER-OFFER-SEEDING-001.json)

### `CLM-D13-MYTOWER-PERK-AVAILABILITY-GATES` (1)

- [`CLM-D13-MYTOWER-PERK-AVAILABILITY-GATES-001`](claims/CLM-D13-MYTOWER-PERK-AVAILABILITY-GATES-001.json)

### `CLM-D13-MYTOWER-PERKS-RUN-ONLY` (1)

- [`CLM-D13-MYTOWER-PERKS-RUN-ONLY-001`](claims/CLM-D13-MYTOWER-PERKS-RUN-ONLY-001.json)

### `CLM-D13-MYTOWER-PICK-QUEUE` (1)

- [`CLM-D13-MYTOWER-PICK-QUEUE-001`](claims/CLM-D13-MYTOWER-PICK-QUEUE-001.json)

### `CLM-D13-MYTOWER-PICK-WAVE-LANDING` (1)

- [`CLM-D13-MYTOWER-PICK-WAVE-LANDING-001`](claims/CLM-D13-MYTOWER-PICK-WAVE-LANDING-001.json)

### `CLM-D13-MYTOWER-POOL-DRAW-SEQUENCE` (1)

- [`CLM-D13-MYTOWER-POOL-DRAW-SEQUENCE-001`](claims/CLM-D13-MYTOWER-POOL-DRAW-SEQUENCE-001.json)

### `CLM-D13-MYTOWER-PWR-SCHEDULE-RESET` (1)

- [`CLM-D13-MYTOWER-PWR-SCHEDULE-RESET-001`](claims/CLM-D13-MYTOWER-PWR-SCHEDULE-RESET-001.json)

### `CLM-D13-MYTOWER-PWR-STACKING` (1)

- [`CLM-D13-MYTOWER-PWR-STACKING-001`](claims/CLM-D13-MYTOWER-PWR-STACKING-001.json)

### `CLM-D13-MYTOWER-RANDOM-UW-GRANTED-STATE` (1)

- [`CLM-D13-MYTOWER-RANDOM-UW-GRANTED-STATE-001`](claims/CLM-D13-MYTOWER-RANDOM-UW-GRANTED-STATE-001.json)

### `CLM-D13-MYTOWER-RANDOM-UW-SEED-DEPENDENCE` (1)

- [`CLM-D13-MYTOWER-RANDOM-UW-SEED-DEPENDENCE-001`](claims/CLM-D13-MYTOWER-RANDOM-UW-SEED-DEPENDENCE-001.json)

### `CLM-D13-MYTOWER-RANGED-TRADEOFF` (1)

- [`CLM-D13-MYTOWER-RANGED-TRADEOFF-001`](claims/CLM-D13-MYTOWER-RANGED-TRADEOFF-001.json)

### `CLM-D13-MYTOWER-TOURNAMENTS-NO-PERKS` (1)

- [`CLM-D13-MYTOWER-TOURNAMENTS-NO-PERKS-001`](claims/CLM-D13-MYTOWER-TOURNAMENTS-NO-PERKS-001.json)

### `CLM-D13-MYTOWER-UW-PERK-COUNT` (1)

- [`CLM-D13-MYTOWER-UW-PERK-COUNT-001`](claims/CLM-D13-MYTOWER-UW-PERK-COUNT-001.json)

### `CLM-D13-PLAYERTEST-PWR-STACKING` (1)

- [`CLM-D13-PLAYERTEST-PWR-STACKING-001`](claims/CLM-D13-PLAYERTEST-PWR-STACKING-001.json)

### `CLM-D13-SDK` (39)

- [`CLM-D13-SDK-001`](claims/CLM-D13-SDK-001.json)
- [`CLM-D13-SDK-002`](claims/CLM-D13-SDK-002.json)
- [`CLM-D13-SDK-003`](claims/CLM-D13-SDK-003.json)
- [`CLM-D13-SDK-004`](claims/CLM-D13-SDK-004.json)
- [`CLM-D13-SDK-005`](claims/CLM-D13-SDK-005.json)
- [`CLM-D13-SDK-006`](claims/CLM-D13-SDK-006.json)
- [`CLM-D13-SDK-007`](claims/CLM-D13-SDK-007.json)
- [`CLM-D13-SDK-008`](claims/CLM-D13-SDK-008.json)
- [`CLM-D13-SDK-009`](claims/CLM-D13-SDK-009.json)
- [`CLM-D13-SDK-010`](claims/CLM-D13-SDK-010.json)
- [`CLM-D13-SDK-011`](claims/CLM-D13-SDK-011.json)
- [`CLM-D13-SDK-012`](claims/CLM-D13-SDK-012.json)
- [`CLM-D13-SDK-013`](claims/CLM-D13-SDK-013.json)
- [`CLM-D13-SDK-014`](claims/CLM-D13-SDK-014.json)
- [`CLM-D13-SDK-015`](claims/CLM-D13-SDK-015.json)
- [`CLM-D13-SDK-016`](claims/CLM-D13-SDK-016.json)
- [`CLM-D13-SDK-017`](claims/CLM-D13-SDK-017.json)
- [`CLM-D13-SDK-018`](claims/CLM-D13-SDK-018.json)
- [`CLM-D13-SDK-019`](claims/CLM-D13-SDK-019.json)
- [`CLM-D13-SDK-020`](claims/CLM-D13-SDK-020.json)
- [`CLM-D13-SDK-021`](claims/CLM-D13-SDK-021.json)
- [`CLM-D13-SDK-022`](claims/CLM-D13-SDK-022.json)
- [`CLM-D13-SDK-023`](claims/CLM-D13-SDK-023.json)
- [`CLM-D13-SDK-024`](claims/CLM-D13-SDK-024.json)
- [`CLM-D13-SDK-025`](claims/CLM-D13-SDK-025.json)
- [`CLM-D13-SDK-026`](claims/CLM-D13-SDK-026.json)
- [`CLM-D13-SDK-027`](claims/CLM-D13-SDK-027.json)
- [`CLM-D13-SDK-028`](claims/CLM-D13-SDK-028.json)
- [`CLM-D13-SDK-029`](claims/CLM-D13-SDK-029.json)
- [`CLM-D13-SDK-030`](claims/CLM-D13-SDK-030.json)
- [`CLM-D13-SDK-031`](claims/CLM-D13-SDK-031.json)
- [`CLM-D13-SDK-032`](claims/CLM-D13-SDK-032.json)
- [`CLM-D13-SDK-033`](claims/CLM-D13-SDK-033.json)
- [`CLM-D13-SDK-034`](claims/CLM-D13-SDK-034.json)
- [`CLM-D13-SDK-035`](claims/CLM-D13-SDK-035.json)
- [`CLM-D13-SDK-036`](claims/CLM-D13-SDK-036.json)
- [`CLM-D13-SDK-037`](claims/CLM-D13-SDK-037.json)
- [`CLM-D13-SDK-038`](claims/CLM-D13-SDK-038.json)
- [`CLM-D13-SDK-039`](claims/CLM-D13-SDK-039.json)

### `CLM-D13-SDK-CAT` (59)

- [`CLM-D13-SDK-CAT-001`](claims/CLM-D13-SDK-CAT-001.json)
- [`CLM-D13-SDK-CAT-002`](claims/CLM-D13-SDK-CAT-002.json)
- [`CLM-D13-SDK-CAT-003`](claims/CLM-D13-SDK-CAT-003.json)
- [`CLM-D13-SDK-CAT-004`](claims/CLM-D13-SDK-CAT-004.json)
- [`CLM-D13-SDK-CAT-005`](claims/CLM-D13-SDK-CAT-005.json)
- [`CLM-D13-SDK-CAT-006`](claims/CLM-D13-SDK-CAT-006.json)
- [`CLM-D13-SDK-CAT-007`](claims/CLM-D13-SDK-CAT-007.json)
- [`CLM-D13-SDK-CAT-008`](claims/CLM-D13-SDK-CAT-008.json)
- [`CLM-D13-SDK-CAT-009`](claims/CLM-D13-SDK-CAT-009.json)
- [`CLM-D13-SDK-CAT-010`](claims/CLM-D13-SDK-CAT-010.json)
- [`CLM-D13-SDK-CAT-011`](claims/CLM-D13-SDK-CAT-011.json)
- [`CLM-D13-SDK-CAT-012`](claims/CLM-D13-SDK-CAT-012.json)
- [`CLM-D13-SDK-CAT-013`](claims/CLM-D13-SDK-CAT-013.json)
- [`CLM-D13-SDK-CAT-014`](claims/CLM-D13-SDK-CAT-014.json)
- [`CLM-D13-SDK-CAT-015`](claims/CLM-D13-SDK-CAT-015.json)
- [`CLM-D13-SDK-CAT-016`](claims/CLM-D13-SDK-CAT-016.json)
- [`CLM-D13-SDK-CAT-017`](claims/CLM-D13-SDK-CAT-017.json)
- [`CLM-D13-SDK-CAT-018`](claims/CLM-D13-SDK-CAT-018.json)
- [`CLM-D13-SDK-CAT-019`](claims/CLM-D13-SDK-CAT-019.json)
- [`CLM-D13-SDK-CAT-020`](claims/CLM-D13-SDK-CAT-020.json)
- [`CLM-D13-SDK-CAT-021`](claims/CLM-D13-SDK-CAT-021.json)
- [`CLM-D13-SDK-CAT-022`](claims/CLM-D13-SDK-CAT-022.json)
- [`CLM-D13-SDK-CAT-023`](claims/CLM-D13-SDK-CAT-023.json)
- [`CLM-D13-SDK-CAT-024`](claims/CLM-D13-SDK-CAT-024.json)
- [`CLM-D13-SDK-CAT-025`](claims/CLM-D13-SDK-CAT-025.json)
- [`CLM-D13-SDK-CAT-026`](claims/CLM-D13-SDK-CAT-026.json)
- [`CLM-D13-SDK-CAT-027`](claims/CLM-D13-SDK-CAT-027.json)
- [`CLM-D13-SDK-CAT-028`](claims/CLM-D13-SDK-CAT-028.json)
- [`CLM-D13-SDK-CAT-029`](claims/CLM-D13-SDK-CAT-029.json)
- [`CLM-D13-SDK-CAT-030`](claims/CLM-D13-SDK-CAT-030.json)
- [`CLM-D13-SDK-CAT-031`](claims/CLM-D13-SDK-CAT-031.json)
- [`CLM-D13-SDK-CAT-032`](claims/CLM-D13-SDK-CAT-032.json)
- [`CLM-D13-SDK-CAT-033`](claims/CLM-D13-SDK-CAT-033.json)
- [`CLM-D13-SDK-CAT-034`](claims/CLM-D13-SDK-CAT-034.json)
- [`CLM-D13-SDK-CAT-035`](claims/CLM-D13-SDK-CAT-035.json)
- [`CLM-D13-SDK-CAT-036`](claims/CLM-D13-SDK-CAT-036.json)
- [`CLM-D13-SDK-CAT-037`](claims/CLM-D13-SDK-CAT-037.json)
- [`CLM-D13-SDK-CAT-038`](claims/CLM-D13-SDK-CAT-038.json)
- [`CLM-D13-SDK-CAT-039`](claims/CLM-D13-SDK-CAT-039.json)
- [`CLM-D13-SDK-CAT-040`](claims/CLM-D13-SDK-CAT-040.json)
- [`CLM-D13-SDK-CAT-041`](claims/CLM-D13-SDK-CAT-041.json)
- [`CLM-D13-SDK-CAT-042`](claims/CLM-D13-SDK-CAT-042.json)
- [`CLM-D13-SDK-CAT-043`](claims/CLM-D13-SDK-CAT-043.json)
- [`CLM-D13-SDK-CAT-044`](claims/CLM-D13-SDK-CAT-044.json)
- [`CLM-D13-SDK-CAT-045`](claims/CLM-D13-SDK-CAT-045.json)
- [`CLM-D13-SDK-CAT-046`](claims/CLM-D13-SDK-CAT-046.json)
- [`CLM-D13-SDK-CAT-047`](claims/CLM-D13-SDK-CAT-047.json)
- [`CLM-D13-SDK-CAT-048`](claims/CLM-D13-SDK-CAT-048.json)
- [`CLM-D13-SDK-CAT-049`](claims/CLM-D13-SDK-CAT-049.json)
- [`CLM-D13-SDK-CAT-050`](claims/CLM-D13-SDK-CAT-050.json)
- [`CLM-D13-SDK-CAT-051`](claims/CLM-D13-SDK-CAT-051.json)
- [`CLM-D13-SDK-CAT-052`](claims/CLM-D13-SDK-CAT-052.json)
- [`CLM-D13-SDK-CAT-053`](claims/CLM-D13-SDK-CAT-053.json)
- [`CLM-D13-SDK-CAT-054`](claims/CLM-D13-SDK-CAT-054.json)
- [`CLM-D13-SDK-CAT-055`](claims/CLM-D13-SDK-CAT-055.json)
- [`CLM-D13-SDK-CAT-056`](claims/CLM-D13-SDK-CAT-056.json)
- [`CLM-D13-SDK-CAT-057`](claims/CLM-D13-SDK-CAT-057.json)
- [`CLM-D13-SDK-CAT-058`](claims/CLM-D13-SDK-CAT-058.json)
- [`CLM-D13-SDK-CAT-059`](claims/CLM-D13-SDK-CAT-059.json)

### `CLM-D13-SDK-NOTE` (11)

- [`CLM-D13-SDK-NOTE-001`](claims/CLM-D13-SDK-NOTE-001.json)
- [`CLM-D13-SDK-NOTE-002`](claims/CLM-D13-SDK-NOTE-002.json)
- [`CLM-D13-SDK-NOTE-003`](claims/CLM-D13-SDK-NOTE-003.json)
- [`CLM-D13-SDK-NOTE-004`](claims/CLM-D13-SDK-NOTE-004.json)
- [`CLM-D13-SDK-NOTE-005`](claims/CLM-D13-SDK-NOTE-005.json)
- [`CLM-D13-SDK-NOTE-006`](claims/CLM-D13-SDK-NOTE-006.json)
- [`CLM-D13-SDK-NOTE-007`](claims/CLM-D13-SDK-NOTE-007.json)
- [`CLM-D13-SDK-NOTE-008`](claims/CLM-D13-SDK-NOTE-008.json)
- [`CLM-D13-SDK-NOTE-009`](claims/CLM-D13-SDK-NOTE-009.json)
- [`CLM-D13-SDK-NOTE-010`](claims/CLM-D13-SDK-NOTE-010.json)
- [`CLM-D13-SDK-NOTE-011`](claims/CLM-D13-SDK-NOTE-011.json)

### `CLM-D13-SDK-WAVE` (3)

- [`CLM-D13-SDK-WAVE-060`](claims/CLM-D13-SDK-WAVE-060.json)
- [`CLM-D13-SDK-WAVE-061`](claims/CLM-D13-SDK-WAVE-061.json)
- [`CLM-D13-SDK-WAVE-062`](claims/CLM-D13-SDK-WAVE-062.json)

### `GKB-PERKS` (2)

- [`GKB-PERKS-0001`](claims/GKB-PERKS-0001.json)
- [`GKB-PERKS-0002`](claims/GKB-PERKS-0002.json)

---

**Index coverage:** 157 claim-file paths from the inspected tree. This is a file inventory, not a quality, verification, or evidence-completeness assessment.
