# Vault — Canonical Master Index

**Domain ID:** `vault`  
**Canonical claim files at inspected GKB snapshot:** 47  
**Index generated from GKB HEAD:** `131347f76fa7e4ecb9fdfd6e4f9f8954a3d8dde2` (2026-12-14)  
**Canonical storage:** `GKB/domains/vault/claims/`

## Purpose and authority

This document is a navigation index for the Vault domain. It does not replace, combine, summarize as verified, or modify canonical claim records. Each linked JSON file remains the individual source of truth for its claim, provenance, verification status, version scope, limitations, and relationships.

Use the claim record itself before answering a factual question. Do not infer a claim's meaning, verification status, current applicability, or source quality from its Claim ID or its presence in this index. Preserve competing claims and their provenance; do not silently choose a winner. Absence of a claim from this snapshot index means only that no matching claim file was present at the inspected commit.

## Retrieval

- Open a Claim ID below to read its complete canonical JSON record.
- For filtered retrieval, run the existing canonical search from `GKB/runtime`: `npm run search:canonical -- --domain vault --json`.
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

### `CLM-D15-GRE` (1)

- [`CLM-D15-GRE-001`](claims/CLM-D15-GRE-001.json)

### `CLM-D15-MYTOWER-DAMAGE-CAP-SLIDER` (1)

- [`CLM-D15-MYTOWER-DAMAGE-CAP-SLIDER-001`](claims/CLM-D15-MYTOWER-DAMAGE-CAP-SLIDER-001.json)

### `CLM-D15-MYTOWER-GUARDIAN-RESPEC-DISCOUNT` (1)

- [`CLM-D15-MYTOWER-GUARDIAN-RESPEC-DISCOUNT-001`](claims/CLM-D15-MYTOWER-GUARDIAN-RESPEC-DISCOUNT-001.json)

### `CLM-D15-MYTOWER-LIFE-SAVING-ORDERING` (1)

- [`CLM-D15-MYTOWER-LIFE-SAVING-ORDERING-001`](claims/CLM-D15-MYTOWER-LIFE-SAVING-ORDERING-001.json)

### `CLM-D15-MYTOWER-WORKSHOP-ORB-ADJUSTER` (1)

- [`CLM-D15-MYTOWER-WORKSHOP-ORB-ADJUSTER-001`](claims/CLM-D15-MYTOWER-WORKSHOP-ORB-ADJUSTER-001.json)

### `CLM-D15-SDK` (17)

- [`CLM-D15-SDK-001`](claims/CLM-D15-SDK-001.json)
- [`CLM-D15-SDK-002`](claims/CLM-D15-SDK-002.json)
- [`CLM-D15-SDK-003`](claims/CLM-D15-SDK-003.json)
- [`CLM-D15-SDK-004`](claims/CLM-D15-SDK-004.json)
- [`CLM-D15-SDK-005`](claims/CLM-D15-SDK-005.json)
- [`CLM-D15-SDK-006`](claims/CLM-D15-SDK-006.json)
- [`CLM-D15-SDK-007`](claims/CLM-D15-SDK-007.json)
- [`CLM-D15-SDK-008`](claims/CLM-D15-SDK-008.json)
- [`CLM-D15-SDK-009`](claims/CLM-D15-SDK-009.json)
- [`CLM-D15-SDK-010`](claims/CLM-D15-SDK-010.json)
- [`CLM-D15-SDK-011`](claims/CLM-D15-SDK-011.json)
- [`CLM-D15-SDK-012`](claims/CLM-D15-SDK-012.json)
- [`CLM-D15-SDK-013`](claims/CLM-D15-SDK-013.json)
- [`CLM-D15-SDK-014`](claims/CLM-D15-SDK-014.json)
- [`CLM-D15-SDK-015`](claims/CLM-D15-SDK-015.json)
- [`CLM-D15-SDK-016`](claims/CLM-D15-SDK-016.json)
- [`CLM-D15-SDK-017`](claims/CLM-D15-SDK-017.json)

### `CLM-D15-SDK-V29-ENEMY` (1)

- [`CLM-D15-SDK-V29-ENEMY-001`](claims/CLM-D15-SDK-V29-ENEMY-001.json)

### `CLM-D15-SDK-V29-HARMONY` (1)

- [`CLM-D15-SDK-V29-HARMONY-001`](claims/CLM-D15-SDK-V29-HARMONY-001.json)

### `CLM-D15-SDK-V29-POWER` (1)

- [`CLM-D15-SDK-V29-POWER-001`](claims/CLM-D15-SDK-V29-POWER-001.json)

### `GKB-VAULT` (22)

- [`GKB-VAULT-0001`](claims/GKB-VAULT-0001.json)
- [`GKB-VAULT-0002`](claims/GKB-VAULT-0002.json)
- [`GKB-VAULT-0003`](claims/GKB-VAULT-0003.json)
- [`GKB-VAULT-0004`](claims/GKB-VAULT-0004.json)
- [`GKB-VAULT-0005`](claims/GKB-VAULT-0005.json)
- [`GKB-VAULT-0006`](claims/GKB-VAULT-0006.json)
- [`GKB-VAULT-0007`](claims/GKB-VAULT-0007.json)
- [`GKB-VAULT-0008`](claims/GKB-VAULT-0008.json)
- [`GKB-VAULT-0009`](claims/GKB-VAULT-0009.json)
- [`GKB-VAULT-0010`](claims/GKB-VAULT-0010.json)
- [`GKB-VAULT-0011`](claims/GKB-VAULT-0011.json)
- [`GKB-VAULT-0012`](claims/GKB-VAULT-0012.json)
- [`GKB-VAULT-0013`](claims/GKB-VAULT-0013.json)
- [`GKB-VAULT-0014`](claims/GKB-VAULT-0014.json)
- [`GKB-VAULT-0015`](claims/GKB-VAULT-0015.json)
- [`GKB-VAULT-0016`](claims/GKB-VAULT-0016.json)
- [`GKB-VAULT-0017`](claims/GKB-VAULT-0017.json)
- [`GKB-VAULT-0018`](claims/GKB-VAULT-0018.json)
- [`GKB-VAULT-0019`](claims/GKB-VAULT-0019.json)
- [`GKB-VAULT-0020`](claims/GKB-VAULT-0020.json)
- [`GKB-VAULT-0021`](claims/GKB-VAULT-0021.json)
- [`GKB-VAULT-0022`](claims/GKB-VAULT-0022.json)

---

**Index coverage:** 47 claim-file paths from the inspected tree. This is a file inventory, not a quality, verification, or evidence-completeness assessment.
