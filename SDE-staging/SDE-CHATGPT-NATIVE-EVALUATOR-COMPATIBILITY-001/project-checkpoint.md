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

## Not yet established
- Node execution of the harness.
- JavaScript/ChatGPT-native parity.
- End-to-end Samantha integration.
- Operational acceptance.

## Next action
Run the documented command with `SDE_SOURCE_DIR` pointing to the exact SDE package directory. Preserve the source manifest and report any SHA mismatch as BLOCKED pending source review.
