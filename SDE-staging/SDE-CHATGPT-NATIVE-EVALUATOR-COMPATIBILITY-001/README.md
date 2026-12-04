# SDE-CHATGPT-NATIVE-EVALUATOR-COMPATIBILITY-001

**Status:** STAGING PREPARED — SOURCE-BOUND HARNESS ADDED — EXECUTION PENDING  
**Branch:** `TestAccount`  
**Owner:** SDE validation staging  
**Authorization:** Project Owner authorized the complete bounded scope on 2026-12-05.  
**Scope boundary:** This task adds files only under this folder. The SDE owner branch and all other branches remain read-only.

## Purpose

Compare a ChatGPT-native interpretation of an SDE v3 request and evaluation policy with the actual JavaScript implementation exported by the SDE owner branch. The comparison is against immutable source identities recorded in `evaluator-source-manifest.json`.

This is a compatibility test, not an alternate evaluator implementation. The JavaScript implementation is imported from a separate local checkout/worktree of the existing `SDE` branch. No evaluator code is copied or reimplemented here.

## Current result

- The synthetic request and ChatGPT-native expected projection are prepared.
- The test harness imports `validateRequest` and `evaluateDecision` from the exact SDE source checkout supplied through `SDE_SOURCE_DIR`.
- The harness has not yet been executed in Node.js in this environment.
- No CI workflow was changed or added. Existing TestAccount workflows are path-filtered to other staging directories and do not run this task.
- Therefore no JavaScript parity PASS is claimed.

## Run the actual evaluator

Requirements: Git, Node.js >=20, npm, and a local clone of this repository.

From the repository root:

```bash
git worktree add ../SamanthaTheTower-SDE SDE
cd ../SamanthaTheTower-SDE/SDE
npm install --ignore-scripts --no-audit --no-fund
cd -
SDE_SOURCE_DIR="$(cd ../SamanthaTheTower-SDE/SDE && pwd)"
cd SDE-staging/SDE-CHATGPT-NATIVE-EVALUATOR-COMPATIBILITY-001
SDE_SOURCE_DIR="$SDE_SOURCE_DIR" npm test
```

If the local directory layout differs, set `SDE_SOURCE_DIR` to the absolute path of the checked-out SDE package directory (the directory containing `src/index.mjs` and `package.json`).

The harness verifies that the imported module files match the expected Git blob identities before importing them. If the source SHA differs, refresh the source manifest only after reviewing the new SDE HEAD and obtaining a new compatibility-test scope if the source behavior changed.

## What a passing run means

A pass means the JavaScript validator and evaluator at the manifest's exact source identities produce the same selected semantic projection as the recorded ChatGPT-native expected projection for this synthetic request, and the negative provenance/version checks behave as expected.

It does not prove live SJI/GKB/REL integration, ChatGPT can execute Node.js, production runtime readiness, or Samantha operational acceptance.

## Contents

- `evaluator-source-manifest.json`: source branch/commit/blob identities and test boundary.
- `fixtures/sde-v3-request.json`: minimized synthetic v3 request adapted from REC-INT-001's static synthetic case.
- `fixtures/chatgpt-native-projection.json`: expected semantic projection produced by ChatGPT-native contract/policy reasoning.
- `compatibility-spec.md`: comparison rules and acceptance gates.
- `tests/compatibility.test.mjs`: imports and executes the actual SDE owner-branch module.
- `package.json`: Node test command; no duplicated evaluator dependency.
- Project progress/checkpoint/changelog records.
