# Chain Lightning Decision Pilot — SDE-CHAIN-LIGHTNING-PILOT-001

**Repository:** gamesloricca-afk/SamanthaTheTower  
**Branch:** TestAccount  
**Owner:** SDE (with bounded SJI/GKB input contracts)  
**Status:** STAGING — synthetic integration implementation; live-game evidence gate remains open  
**Authorization:** Project Owner approval in the project conversation, 2026-12-31

## Purpose

Prove one narrow Samantha decision path:

> “Chain Lightning is currently offered to me. Should I unlock it now, save my Power Stones, or defer the decision?”

This pilot tests the handoff from validated SJI account facts and eligible GKB unlock-cost evidence into the existing SDE Decision Request v3 contract, then tests the resulting decision output.

## Scope

- Read only the SJI typed Ultimate Weapons result and normalized Power Stones account fact.
- Treat the current offered-UW list as player-declared input, not as a field inferred from the save.
- Require a version-applicable GKB cost claim with eligible provenance.
- Build three alternatives: BUY_NOW, SAVE_FOR_FUTURE, and DEFER_PENDING_INFORMATION.
- Invoke the canonical SDE v3 evaluator from the SDE branch in a separate checkout during CI.
- Keep ChatGPT-native reasoning acceptance separate from executable SDE tests.
- Use synthetic data only.

## Explicit exclusions

- No changes to canonical SDE, SJI, GKB, SOP, AUDIT, main, or TestAccount account data.
- No real player JSON or account identifiers.
- No GKB claim promotion or source-status changes.
- No new branch, merge, release, or production integration.
- No assertion that ChatGPT itself executes the JavaScript SDE source.

## Key safety rule

The pilot must not produce a forced winner. Under the current SDE policy, if multiple alternatives remain feasible, the expected result is `comparative_only`. Missing, stale, conflicting, or ineligible material evidence must block or abstain rather than be guessed.

## Files

- [Pilot specification](pilot-specification.md)
- [Source and evidence audit](source-and-evidence-audit.md)
- [Native reasoning acceptance cases](native-reasoning-acceptance.md)
- [Synthetic input](fixtures/synthetic-inputs.json)
- [Synthetic raw save root](fixtures/synthetic-save-root.json)
- [Actual TowerSDK/SJI bridge runner](run-sji-sdk-bridge-integration.mjs)
- [SJI-to-SDE adapter](src/build-chain-lightning-request.mjs)
- [Adapter tests](tests/build-chain-lightning-request.test.mjs)
- [Executable SDE integration runner](run-sde-v3-integration.mjs)
- [Progress](project-progress.md)
- [Checkpoint](project-checkpoint.md)
- [Changelog](project-changelog.md)

## Current result boundary

A passing synthetic test proves only that the staging adapter and canonical SDE evaluator behave as specified for synthetic inputs. It does not prove that current live-game UW costs, the current SDK/game-version mapping, or Chain Lightning's strategic value have been validated.
