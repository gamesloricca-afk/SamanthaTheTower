# SJI-LABS-WORKSHOP-REPORT-001 — Project Progress

**Current status:** SYNTHETIC VALIDATION PASSED — TowerSDK 0.14.1 oracle parity passed in GitHub Actions run 47385734096.

| Workstream | Status | Notes |
|---|---|---|
| Scope and authorization | COMPLETE | Owner authorization received; TestAccount/SJI-staging only |
| SDK behavior reference | REVIEWED | TowerSDK 0.14.1 Labs and Workshop readers inspected |
| Labs report contract | IMPLEMENTED | Named research rows, queue, progress, counts, warnings |
| Workshop report contract | IMPLEMENTED | Active snapshot and saved presets kept separate |
| Active/preset discrepancy report | IMPLEMENTED | Reports differences; accepts `activeRaw`; keeps SDK-resolved active output distinct |
| Tower number formatting | IMPLEMENTED | Approved K…aj suffixes; raw values retained |
| Synthetic tests | PASS | 6/6 passed in GitHub Actions run 47385734096 |
| SDK oracle parity | PASS — SYNTHETIC | TowerSDK 0.14.1 Labs/Workshop readers executed; report contract assertions passed |
| Player-save validation | NOT AUTHORIZED IN THIS TASK | No player fixtures used |
| ChatGPT upload runtime | NOT TESTED | Outside this report layer |

## Validation evidence — 2026-12-05

- GitHub Actions run **47385734096** completed SUCCESS.
- The first attempt (run 47385607692) failed only because the oracle script could not resolve the SDK from the already-installed parser package; import resolution was corrected.
- 6/6 report-contract unit tests passed.
- TowerSDK 0.14.1 executed `readLabsFromSaveRoot()` and `readWorkshopFromSaveRoot()` on an in-memory synthetic save root.
- Labs report assertions passed for catalog-provided name, active queue, research index, and raw/display spend values.
- Workshop assertions passed for preset metadata, SDK active snapshot fallback to selected preset when raw active arrays were zero, and active-versus-preset comparison.
- Aggregate output only; oracle JSON remained in the ephemeral GitHub runner temp directory.
- A separate SJI Staging Tests run 47385734145 also completed SUCCESS; its existing-player-save validation step was SKIPPED.

## Next

1. Treat this as report-layer synthetic compatibility, not full Labs/Workshop parser parity.
2. Design a separate adapter from validated TowerSDK extraction results into this report contract.
3. Do not integrate the Python base reader as if it were typed SDK output; it currently preserves raw observations for these domains.
4. Any real player-save validation requires separate explicit authorization.

**Evidence boundary:** report contract tests and direct TowerSDK 0.14.1 synthetic oracle parity passed. Actual player-save Labs/Workshop parity, ChatGPT upload runtime, and end-to-end Samantha operation remain unverified.
