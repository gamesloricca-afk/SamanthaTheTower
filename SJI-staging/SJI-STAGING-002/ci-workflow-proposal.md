# CI workflow proposal — separate authorization required

A future workflow could run this package on pushes or pull requests that change `SJI-staging/**` or `fixtures/player-saves/**` on TestAccount.

This file is documentation only. No workflow was added because GitHub Actions workflow files must live under `.github/workflows/`, outside the authorized SJI-staging folder.

Before installation, obtain explicit written authorization for:
- the exact workflow file path under `.github/workflows/`;
- the branch or branches on which it should run;
- whether player-save fixture paths may trigger CI;
- log-retention and privacy controls.

Recommended privacy posture: do not print fixture contents or account-derived field values; prefer synthetic/de-identified fixtures for CI and keep live player-save tests local unless their CI use is explicitly approved.


## Installation status — 2026-12-04

<badge>INSTALLED</badge>

The requested workflow has been authorized and created at `.github/workflows/sji-staging-tests.yml` on `TestAccount`. It runs on relevant pushes and pull requests targeting `TestAccount`, plus manual dispatch. The job uses Node.js 20 and runs `npm test` and `npm run validate:players`.

The workflow emits aggregate parser outcomes only; the runner does not print player-save contents or account field values. No artifacts containing player data are uploaded. The first workflow run remains the outstanding verification step.
