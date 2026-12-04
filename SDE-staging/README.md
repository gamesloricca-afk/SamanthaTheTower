# SDE Staging

**Branch:** `TestAccount`  
**Owner function:** Strategic Decision Engine (SDE)  
**Status:** Staging scaffold created; no SDE feature implementation has been started.

## Purpose
This folder is the isolated staging area for SDE prototypes, synthetic fixtures, contract experiments, and validation. It does not replace or modify the canonical `SDE` branch.

## Scope
SDE is responsible for strategic decision analysis: evaluating alternatives, costs, benefits, risks, confidence, and recommendations using validated account context and game knowledge.

SDE does **not** own:
- Player JSON ingestion or account extraction (SJI)
- Universal game knowledge or canonical mechanics (GKB)
- Operating procedures and governance (SOP)
- Cross-branch audit ownership (AUDIT)

## Guardrails
- Use synthetic or anonymized/minimized fixtures only unless a separate explicit authorization approves a narrowly scoped exception.
- Preserve evidence provenance, source status, uncertainty, and conflicting inputs.
- Do not silently resolve conflicting facts or fabricate missing values.
- Do not create branches or staging folders outside `TestAccount`.
- A passing staging test does not establish player-facing runtime or Samantha operational readiness.
- Any implementation beyond this scaffold requires a separate bounded authorization.

## Related project records
- [Progress](project-progress.md)
- [Checkpoint](project-checkpoint.md)
- [Changelog](project-changelog.md)
