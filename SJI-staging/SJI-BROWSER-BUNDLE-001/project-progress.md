# SJI Browser Bundle Prototype 001 — Project Progress

## Current status

**Source and CI workflow authored; first CI execution pending.**

| Workstream | Status | Notes |
|---|---|---|
| Authorization and branch preflight | COMPLETE | Explicit approval; TestAccount only |
| Existing SJI staging review | COMPLETE | Reused existing SJI-staging parent |
| TowerSDK source/version pin | COMPLETE | 0.14.1 and exact upstream commit recorded |
| Public browser-safe API selection | COMPLETE | readToolExportJson from the save entry point |
| Browser ESM entry | AUTHORED | Local File/Blob read, 25 MiB bound, seven extractors |
| Build script | AUTHORED | esbuild browser platform, ESM, output hash/report |
| License handling | AUTHORED | Copies upstream LICENSE and NOTICE into build artifact |
| Synthetic smoke tests | AUTHORED | No player-save fixtures |
| GitHub Actions CI | AUTHORED | TestAccount workflow; CI only |
| Browser-target bundle execution | PENDING | Awaiting GitHub Actions |
| Real browser execution | NOT TESTED | Not claimed |
| ChatGPT upload runtime | NOT TESTED / BLOCKED | No supported execution surface established |
| Semantic/game-version compatibility | UNVERIFIED | Outside this prototype's acceptance |

## Next actions

1. Observe the first CI run and record exact pass/fail output.
2. If CI fails, fix only files in this task folder or the task-specific workflow, within the authorized scope.
3. Re-fetch committed files and verify branch/path integrity.
4. Keep ChatGPT upload integration blocked until an actual supported runtime is demonstrated.
