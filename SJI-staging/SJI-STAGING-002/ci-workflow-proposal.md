# CI workflow proposal — separate authorization required

A future workflow could run this package on pushes or pull requests that change `SJI-staging/**` or `fixtures/player-saves/**` on TestAccount.

This file is documentation only. No workflow was added because GitHub Actions workflow files must live under `.github/workflows/`, outside the authorized SJI-staging folder.

Before installation, obtain explicit written authorization for:
- the exact workflow file path under `.github/workflows/`;
- the branch or branches on which it should run;
- whether player-save fixture paths may trigger CI;
- log-retention and privacy controls.

Recommended privacy posture: do not print fixture contents or account-derived field values; prefer synthetic/de-identified fixtures for CI and keep live player-save tests local unless their CI use is explicitly approved.
