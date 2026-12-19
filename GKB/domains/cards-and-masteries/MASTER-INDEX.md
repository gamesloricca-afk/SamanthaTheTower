# Cards and Masteries — Canonical Master Index

**Domain ID:** `cards-and-masteries`  
**Canonical claim files at inspected GKB snapshot:** 186  
**Index generated from GKB HEAD:** `131347f76fa7e4ecb9fdfd6e4f9f8954a3d8dde2` (2026-12-14)  
**Canonical storage:** `GKB/domains/cards-and-masteries/claims/`

## Purpose and authority

This document is a navigation index for the Cards and Masteries domain. It does not replace, combine, summarize as verified, or modify canonical claim records. Each linked JSON file remains the individual source of truth for its claim, provenance, verification status, version scope, limitations, and relationships.

Use the claim record itself before answering a factual question. Do not infer a claim's meaning, verification status, current applicability, or source quality from its Claim ID or its presence in this index. Preserve competing claims and their provenance; do not silently choose a winner. Absence of a claim from this snapshot index means only that no matching claim file was present at the inspected commit.

## Retrieval

- Open a Claim ID below to read its complete canonical JSON record.
- For filtered retrieval, run the existing canonical search from `GKB/runtime`: `npm run search:canonical -- --domain cards-and-masteries --json`.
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

### `CLM-D10-GRE` (9)

- [`CLM-D10-GRE-001`](claims/CLM-D10-GRE-001.json)
- [`CLM-D10-GRE-002`](claims/CLM-D10-GRE-002.json)
- [`CLM-D10-GRE-003`](claims/CLM-D10-GRE-003.json)
- [`CLM-D10-GRE-004`](claims/CLM-D10-GRE-004.json)
- [`CLM-D10-GRE-005`](claims/CLM-D10-GRE-005.json)
- [`CLM-D10-GRE-006`](claims/CLM-D10-GRE-006.json)
- [`CLM-D10-GRE-007`](claims/CLM-D10-GRE-007.json)
- [`CLM-D10-GRE-008`](claims/CLM-D10-GRE-008.json)
- [`CLM-D10-GRE-009`](claims/CLM-D10-GRE-009.json)

### `CLM-D10-MYTOWER-AREA-OF-EFFECT-UW-HELP` (1)

- [`CLM-D10-MYTOWER-AREA-OF-EFFECT-UW-HELP-001`](claims/CLM-D10-MYTOWER-AREA-OF-EFFECT-UW-HELP-001.json)

### `CLM-D10-MYTOWER-BERSERKER-SAMPLE` (1)

- [`CLM-D10-MYTOWER-BERSERKER-SAMPLE-001`](claims/CLM-D10-MYTOWER-BERSERKER-SAMPLE-001.json)

### `CLM-D10-MYTOWER-CARD-COPY-PROGRESSION` (1)

- [`CLM-D10-MYTOWER-CARD-COPY-PROGRESSION-001`](claims/CLM-D10-MYTOWER-CARD-COPY-PROGRESSION-001.json)

### `CLM-D10-MYTOWER-CRITICAL-CHANCE-SAMPLE` (1)

- [`CLM-D10-MYTOWER-CRITICAL-CHANCE-SAMPLE-001`](claims/CLM-D10-MYTOWER-CRITICAL-CHANCE-SAMPLE-001.json)

### `CLM-D10-MYTOWER-HEALTH-REGEN-SAMPLE` (1)

- [`CLM-D10-MYTOWER-HEALTH-REGEN-SAMPLE-001`](claims/CLM-D10-MYTOWER-HEALTH-REGEN-SAMPLE-001.json)

### `CLM-D10-MYTOWER-INTRO-SPRINT-GOLDEN-COMBO-HELP` (1)

- [`CLM-D10-MYTOWER-INTRO-SPRINT-GOLDEN-COMBO-HELP-001`](claims/CLM-D10-MYTOWER-INTRO-SPRINT-GOLDEN-COMBO-HELP-001.json)

### `CLM-D10-MYTOWER-INTRO-SPRINT-SAMPLE` (1)

- [`CLM-D10-MYTOWER-INTRO-SPRINT-SAMPLE-001`](claims/CLM-D10-MYTOWER-INTRO-SPRINT-SAMPLE-001.json)

### `CLM-D10-MYTOWER-LAND-MINE-STUN-SAMPLE` (1)

- [`CLM-D10-MYTOWER-LAND-MINE-STUN-SAMPLE-001`](claims/CLM-D10-MYTOWER-LAND-MINE-STUN-SAMPLE-001.json)

### `CLM-D10-MYTOWER-SUPER-TOWER-SPOTLIGHT-HELP` (1)

- [`CLM-D10-MYTOWER-SUPER-TOWER-SPOTLIGHT-HELP-001`](claims/CLM-D10-MYTOWER-SUPER-TOWER-SPOTLIGHT-HELP-001.json)

### `CLM-D10-MYTOWER-ULTIMATE-CRIT-CHAIN-LIGHTNING-HELP` (1)

- [`CLM-D10-MYTOWER-ULTIMATE-CRIT-CHAIN-LIGHTNING-HELP-001`](claims/CLM-D10-MYTOWER-ULTIMATE-CRIT-CHAIN-LIGHTNING-HELP-001.json)

### `CLM-D10-MYTOWER-WAVE-ACCELERATOR-SAMPLE` (1)

- [`CLM-D10-MYTOWER-WAVE-ACCELERATOR-SAMPLE-001`](claims/CLM-D10-MYTOWER-WAVE-ACCELERATOR-SAMPLE-001.json)

### `CLM-D10-SDK` (160)

- [`CLM-D10-SDK-001`](claims/CLM-D10-SDK-001.json)
- [`CLM-D10-SDK-002`](claims/CLM-D10-SDK-002.json)
- [`CLM-D10-SDK-003`](claims/CLM-D10-SDK-003.json)
- [`CLM-D10-SDK-004`](claims/CLM-D10-SDK-004.json)
- [`CLM-D10-SDK-005`](claims/CLM-D10-SDK-005.json)
- [`CLM-D10-SDK-006`](claims/CLM-D10-SDK-006.json)
- [`CLM-D10-SDK-007`](claims/CLM-D10-SDK-007.json)
- [`CLM-D10-SDK-008`](claims/CLM-D10-SDK-008.json)
- [`CLM-D10-SDK-009`](claims/CLM-D10-SDK-009.json)
- [`CLM-D10-SDK-010`](claims/CLM-D10-SDK-010.json)
- [`CLM-D10-SDK-011`](claims/CLM-D10-SDK-011.json)
- [`CLM-D10-SDK-012`](claims/CLM-D10-SDK-012.json)
- [`CLM-D10-SDK-013`](claims/CLM-D10-SDK-013.json)
- [`CLM-D10-SDK-014`](claims/CLM-D10-SDK-014.json)
- [`CLM-D10-SDK-015`](claims/CLM-D10-SDK-015.json)
- [`CLM-D10-SDK-016`](claims/CLM-D10-SDK-016.json)
- [`CLM-D10-SDK-017`](claims/CLM-D10-SDK-017.json)
- [`CLM-D10-SDK-018`](claims/CLM-D10-SDK-018.json)
- [`CLM-D10-SDK-019`](claims/CLM-D10-SDK-019.json)
- [`CLM-D10-SDK-020`](claims/CLM-D10-SDK-020.json)
- [`CLM-D10-SDK-021`](claims/CLM-D10-SDK-021.json)
- [`CLM-D10-SDK-022`](claims/CLM-D10-SDK-022.json)
- [`CLM-D10-SDK-023`](claims/CLM-D10-SDK-023.json)
- [`CLM-D10-SDK-024`](claims/CLM-D10-SDK-024.json)
- [`CLM-D10-SDK-025`](claims/CLM-D10-SDK-025.json)
- [`CLM-D10-SDK-026`](claims/CLM-D10-SDK-026.json)
- [`CLM-D10-SDK-027`](claims/CLM-D10-SDK-027.json)
- [`CLM-D10-SDK-028`](claims/CLM-D10-SDK-028.json)
- [`CLM-D10-SDK-029`](claims/CLM-D10-SDK-029.json)
- [`CLM-D10-SDK-030`](claims/CLM-D10-SDK-030.json)
- [`CLM-D10-SDK-031`](claims/CLM-D10-SDK-031.json)
- [`CLM-D10-SDK-032`](claims/CLM-D10-SDK-032.json)
- [`CLM-D10-SDK-033`](claims/CLM-D10-SDK-033.json)
- [`CLM-D10-SDK-034`](claims/CLM-D10-SDK-034.json)
- [`CLM-D10-SDK-035`](claims/CLM-D10-SDK-035.json)
- [`CLM-D10-SDK-036`](claims/CLM-D10-SDK-036.json)
- [`CLM-D10-SDK-037`](claims/CLM-D10-SDK-037.json)
- [`CLM-D10-SDK-038`](claims/CLM-D10-SDK-038.json)
- [`CLM-D10-SDK-039`](claims/CLM-D10-SDK-039.json)
- [`CLM-D10-SDK-040`](claims/CLM-D10-SDK-040.json)
- [`CLM-D10-SDK-041`](claims/CLM-D10-SDK-041.json)
- [`CLM-D10-SDK-042`](claims/CLM-D10-SDK-042.json)
- [`CLM-D10-SDK-043`](claims/CLM-D10-SDK-043.json)
- [`CLM-D10-SDK-044`](claims/CLM-D10-SDK-044.json)
- [`CLM-D10-SDK-045`](claims/CLM-D10-SDK-045.json)
- [`CLM-D10-SDK-046`](claims/CLM-D10-SDK-046.json)
- [`CLM-D10-SDK-047`](claims/CLM-D10-SDK-047.json)
- [`CLM-D10-SDK-048`](claims/CLM-D10-SDK-048.json)
- [`CLM-D10-SDK-049`](claims/CLM-D10-SDK-049.json)
- [`CLM-D10-SDK-050`](claims/CLM-D10-SDK-050.json)
- [`CLM-D10-SDK-051`](claims/CLM-D10-SDK-051.json)
- [`CLM-D10-SDK-052`](claims/CLM-D10-SDK-052.json)
- [`CLM-D10-SDK-053`](claims/CLM-D10-SDK-053.json)
- [`CLM-D10-SDK-054`](claims/CLM-D10-SDK-054.json)
- [`CLM-D10-SDK-055`](claims/CLM-D10-SDK-055.json)
- [`CLM-D10-SDK-056`](claims/CLM-D10-SDK-056.json)
- [`CLM-D10-SDK-057`](claims/CLM-D10-SDK-057.json)
- [`CLM-D10-SDK-058`](claims/CLM-D10-SDK-058.json)
- [`CLM-D10-SDK-059`](claims/CLM-D10-SDK-059.json)
- [`CLM-D10-SDK-060`](claims/CLM-D10-SDK-060.json)
- [`CLM-D10-SDK-061`](claims/CLM-D10-SDK-061.json)
- [`CLM-D10-SDK-062`](claims/CLM-D10-SDK-062.json)
- [`CLM-D10-SDK-063`](claims/CLM-D10-SDK-063.json)
- [`CLM-D10-SDK-064`](claims/CLM-D10-SDK-064.json)
- [`CLM-D10-SDK-065`](claims/CLM-D10-SDK-065.json)
- [`CLM-D10-SDK-066`](claims/CLM-D10-SDK-066.json)
- [`CLM-D10-SDK-067`](claims/CLM-D10-SDK-067.json)
- [`CLM-D10-SDK-068`](claims/CLM-D10-SDK-068.json)
- [`CLM-D10-SDK-069`](claims/CLM-D10-SDK-069.json)
- [`CLM-D10-SDK-070`](claims/CLM-D10-SDK-070.json)
- [`CLM-D10-SDK-071`](claims/CLM-D10-SDK-071.json)
- [`CLM-D10-SDK-072`](claims/CLM-D10-SDK-072.json)
- [`CLM-D10-SDK-073`](claims/CLM-D10-SDK-073.json)
- [`CLM-D10-SDK-074`](claims/CLM-D10-SDK-074.json)
- [`CLM-D10-SDK-075`](claims/CLM-D10-SDK-075.json)
- [`CLM-D10-SDK-076`](claims/CLM-D10-SDK-076.json)
- [`CLM-D10-SDK-077`](claims/CLM-D10-SDK-077.json)
- [`CLM-D10-SDK-078`](claims/CLM-D10-SDK-078.json)
- [`CLM-D10-SDK-079`](claims/CLM-D10-SDK-079.json)
- [`CLM-D10-SDK-080`](claims/CLM-D10-SDK-080.json)
- [`CLM-D10-SDK-081`](claims/CLM-D10-SDK-081.json)
- [`CLM-D10-SDK-082`](claims/CLM-D10-SDK-082.json)
- [`CLM-D10-SDK-083`](claims/CLM-D10-SDK-083.json)
- [`CLM-D10-SDK-084`](claims/CLM-D10-SDK-084.json)
- [`CLM-D10-SDK-085`](claims/CLM-D10-SDK-085.json)
- [`CLM-D10-SDK-086`](claims/CLM-D10-SDK-086.json)
- [`CLM-D10-SDK-087`](claims/CLM-D10-SDK-087.json)
- [`CLM-D10-SDK-088`](claims/CLM-D10-SDK-088.json)
- [`CLM-D10-SDK-089`](claims/CLM-D10-SDK-089.json)
- [`CLM-D10-SDK-090`](claims/CLM-D10-SDK-090.json)
- [`CLM-D10-SDK-091`](claims/CLM-D10-SDK-091.json)
- [`CLM-D10-SDK-092`](claims/CLM-D10-SDK-092.json)
- [`CLM-D10-SDK-093`](claims/CLM-D10-SDK-093.json)
- [`CLM-D10-SDK-094`](claims/CLM-D10-SDK-094.json)
- [`CLM-D10-SDK-095`](claims/CLM-D10-SDK-095.json)
- [`CLM-D10-SDK-096`](claims/CLM-D10-SDK-096.json)
- [`CLM-D10-SDK-097`](claims/CLM-D10-SDK-097.json)
- [`CLM-D10-SDK-098`](claims/CLM-D10-SDK-098.json)
- [`CLM-D10-SDK-099`](claims/CLM-D10-SDK-099.json)
- [`CLM-D10-SDK-100`](claims/CLM-D10-SDK-100.json)
- [`CLM-D10-SDK-101`](claims/CLM-D10-SDK-101.json)
- [`CLM-D10-SDK-102`](claims/CLM-D10-SDK-102.json)
- [`CLM-D10-SDK-103`](claims/CLM-D10-SDK-103.json)
- [`CLM-D10-SDK-104`](claims/CLM-D10-SDK-104.json)
- [`CLM-D10-SDK-105`](claims/CLM-D10-SDK-105.json)
- [`CLM-D10-SDK-106`](claims/CLM-D10-SDK-106.json)
- [`CLM-D10-SDK-107`](claims/CLM-D10-SDK-107.json)
- [`CLM-D10-SDK-108`](claims/CLM-D10-SDK-108.json)
- [`CLM-D10-SDK-109`](claims/CLM-D10-SDK-109.json)
- [`CLM-D10-SDK-110`](claims/CLM-D10-SDK-110.json)
- [`CLM-D10-SDK-111`](claims/CLM-D10-SDK-111.json)
- [`CLM-D10-SDK-112`](claims/CLM-D10-SDK-112.json)
- [`CLM-D10-SDK-113`](claims/CLM-D10-SDK-113.json)
- [`CLM-D10-SDK-114`](claims/CLM-D10-SDK-114.json)
- [`CLM-D10-SDK-115`](claims/CLM-D10-SDK-115.json)
- [`CLM-D10-SDK-116`](claims/CLM-D10-SDK-116.json)
- [`CLM-D10-SDK-117`](claims/CLM-D10-SDK-117.json)
- [`CLM-D10-SDK-118`](claims/CLM-D10-SDK-118.json)
- [`CLM-D10-SDK-119`](claims/CLM-D10-SDK-119.json)
- [`CLM-D10-SDK-120`](claims/CLM-D10-SDK-120.json)
- [`CLM-D10-SDK-121`](claims/CLM-D10-SDK-121.json)
- [`CLM-D10-SDK-122`](claims/CLM-D10-SDK-122.json)
- [`CLM-D10-SDK-123`](claims/CLM-D10-SDK-123.json)
- [`CLM-D10-SDK-124`](claims/CLM-D10-SDK-124.json)
- [`CLM-D10-SDK-125`](claims/CLM-D10-SDK-125.json)
- [`CLM-D10-SDK-126`](claims/CLM-D10-SDK-126.json)
- [`CLM-D10-SDK-127`](claims/CLM-D10-SDK-127.json)
- [`CLM-D10-SDK-128`](claims/CLM-D10-SDK-128.json)
- [`CLM-D10-SDK-129`](claims/CLM-D10-SDK-129.json)
- [`CLM-D10-SDK-130`](claims/CLM-D10-SDK-130.json)
- [`CLM-D10-SDK-131`](claims/CLM-D10-SDK-131.json)
- [`CLM-D10-SDK-132`](claims/CLM-D10-SDK-132.json)
- [`CLM-D10-SDK-133`](claims/CLM-D10-SDK-133.json)
- [`CLM-D10-SDK-134`](claims/CLM-D10-SDK-134.json)
- [`CLM-D10-SDK-135`](claims/CLM-D10-SDK-135.json)
- [`CLM-D10-SDK-136`](claims/CLM-D10-SDK-136.json)
- [`CLM-D10-SDK-137`](claims/CLM-D10-SDK-137.json)
- [`CLM-D10-SDK-138`](claims/CLM-D10-SDK-138.json)
- [`CLM-D10-SDK-139`](claims/CLM-D10-SDK-139.json)
- [`CLM-D10-SDK-140`](claims/CLM-D10-SDK-140.json)
- [`CLM-D10-SDK-141`](claims/CLM-D10-SDK-141.json)
- [`CLM-D10-SDK-142`](claims/CLM-D10-SDK-142.json)
- [`CLM-D10-SDK-143`](claims/CLM-D10-SDK-143.json)
- [`CLM-D10-SDK-144`](claims/CLM-D10-SDK-144.json)
- [`CLM-D10-SDK-145`](claims/CLM-D10-SDK-145.json)
- [`CLM-D10-SDK-146`](claims/CLM-D10-SDK-146.json)
- [`CLM-D10-SDK-147`](claims/CLM-D10-SDK-147.json)
- [`CLM-D10-SDK-148`](claims/CLM-D10-SDK-148.json)
- [`CLM-D10-SDK-149`](claims/CLM-D10-SDK-149.json)
- [`CLM-D10-SDK-150`](claims/CLM-D10-SDK-150.json)
- [`CLM-D10-SDK-151`](claims/CLM-D10-SDK-151.json)
- [`CLM-D10-SDK-152`](claims/CLM-D10-SDK-152.json)
- [`CLM-D10-SDK-153`](claims/CLM-D10-SDK-153.json)
- [`CLM-D10-SDK-154`](claims/CLM-D10-SDK-154.json)
- [`CLM-D10-SDK-155`](claims/CLM-D10-SDK-155.json)
- [`CLM-D10-SDK-156`](claims/CLM-D10-SDK-156.json)
- [`CLM-D10-SDK-157`](claims/CLM-D10-SDK-157.json)
- [`CLM-D10-SDK-158`](claims/CLM-D10-SDK-158.json)
- [`CLM-D10-SDK-159`](claims/CLM-D10-SDK-159.json)
- [`CLM-D10-SDK-160`](claims/CLM-D10-SDK-160.json)

### `CLM-D10-TOWERHUB-CARD-MASTERY-COSTS` (1)

- [`CLM-D10-TOWERHUB-CARD-MASTERY-COSTS-001`](claims/CLM-D10-TOWERHUB-CARD-MASTERY-COSTS-001.json)

### `CLM-D10-TOWERHUB-CARD-SLOT-ECONOMICS` (1)

- [`CLM-D10-TOWERHUB-CARD-SLOT-ECONOMICS-001`](claims/CLM-D10-TOWERHUB-CARD-SLOT-ECONOMICS-001.json)

### `CLM-D10-TOWERHUB-CELLS-CARD-DETAIL` (1)

- [`CLM-D10-TOWERHUB-CELLS-CARD-DETAIL-001`](claims/CLM-D10-TOWERHUB-CELLS-CARD-DETAIL-001.json)

### `CLM-D10-TOWERHUB-MASTERY-LAB-COSTS` (1)

- [`CLM-D10-TOWERHUB-MASTERY-LAB-COSTS-001`](claims/CLM-D10-TOWERHUB-MASTERY-LAB-COSTS-001.json)

### `GKB-CARDS-AND-MASTERIES` (2)

- [`GKB-CARDS-AND-MASTERIES-0001`](claims/GKB-CARDS-AND-MASTERIES-0001.json)
- [`GKB-CARDS-AND-MASTERIES-0002`](claims/GKB-CARDS-AND-MASTERIES-0002.json)

---

**Index coverage:** 186 claim-file paths from the inspected tree. This is a file inventory, not a quality, verification, or evidence-completeness assessment.
