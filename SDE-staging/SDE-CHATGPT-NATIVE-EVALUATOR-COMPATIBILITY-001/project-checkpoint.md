# Project Checkpoint

**Date:** 2026-12-05  
**Task:** SDE-CHATGPT-NATIVE-EVALUATOR-COMPATIBILITY-001  
**Branch:** TestAccount

## Baseline
- SDE branch HEAD: `db9b0c3824fab7d65005085da2f4637d7d262ddd`
- TestAccount HEAD before this task: `f9f78b65aed9dbef65cc2fcb917ef7e6239852a2`
- Active request schema: v3.0.0
- Result schema: v2.0.0
- Evaluation policy: v2.0.0

## Current state
A source-bound test harness and synthetic input/expected projection are prepared. The harness verifies Git blob SHA-1 for every imported source file, imports `validateRequest` and `evaluateDecision` from the separate SDE worktree, then compares the semantic result projection to the ChatGPT-native expected projection.

## Execution status
**BLOCKED / NOT RUN.** Node.js and Git are installed in the isolated execution container, but GitHub DNS/network access is unavailable. The source checkout could not be obtained, so the harness has not executed. The existing TestAccount CI workflow does not include this folder in its path filters. Evidence is in `reports/execution-attempt-2026-12-05.md`.

## Not yet established
- Node execution of the harness.
- JavaScript/ChatGPT-native parity.
- End-to-end Samantha integration.
- Operational acceptance.

## Next action
Run the documented command from a local repository clone with the SDE branch in a separate worktree and dependencies installed. Preserve the source manifest and report any SHA mismatch as BLOCKED pending source review.
