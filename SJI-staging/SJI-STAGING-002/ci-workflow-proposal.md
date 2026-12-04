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

The workflow emits aggregate parser outcomes only; the runner does not print player-save contents or account field values. No artifacts containing player data are uploaded. The SJI validation workflow has passed its recorded runs. A separate TowerSDK workflow was added to prove SDK execution against the four existing fixtures; see the execution record below.


## TowerSDK four-fixture runtime verification — 2026-12-04

The existing workflow `.github/workflows/sdk-runtime-smoke-test.yml` was extended, with authorization, to execute the published `thetowersdk@0.14.1` package against all four existing `fixtures/player-saves/*.json` files.

- Run: [47302212749](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47302212749) — overall workflow conclusion: success.
- Runtime: Node.js 24.22.3 on GitHub-hosted Ubuntu.
- SDK JSON reads: 4/4 returned objects, each with 437 normalized root fields.
- Seven extractors per file: 28 calls; 24 object results, 4 array results, 0 null results, 0 exceptions.
- Aggregate artifact: `TowerSDK-four-player-save-fixture-test-0.14.1`, ID `15824567542`, 30-day retention.
- The older graph compatibility validator reports 17 passed, 1 failed, and 1 warning because observed origin `game` is missing from the graph schema enum. This step is advisory and remains a known mismatch; it is not counted as a successful check.

This confirms actual TowerSDK execution in CI against the four committed fixtures. It does not provide a runtime invoked by ChatGPT file upload, nor does it prove the end-to-end Samantha upload/handoff flow. GitHub Actions remains CI only; no additional runtime environment, backend, API, or storage was introduced.
