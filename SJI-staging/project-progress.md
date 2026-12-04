# SJI-STAGING-001 — Project Progress

## Current status

**Implementation authored; automated execution and final repository verification pending.**

| Workstream | Status | Notes |
|---|---|---|
| Protocol and ownership review | COMPLETE | SJI protocol and MasterPrompt boundaries reviewed |
| Manifest snapshot | COMPLETE | Sanitized snapshot; source SHA retained |
| Version registry | COMPLETE | Exact tuple only; structural-only |
| JSON parser | COMPLETE | Size bound, parse failures, object-root requirement |
| Structural validator | COMPLETE | Root types, observed array contracts, selected nested/cross-reference checks |
| UAP extraction | COMPLETE | Manifest source-group mapping and per-field provenance |
| Unknown-field handling | PARTIAL | Unknown root paths reported; full raw source preserved separately; nested unknown classification not claimed |
| Manual-first model | COMPLETE | User-reported observations and provenance |
| Hybrid reconciliation | COMPLETE | Conflict values retained; no silent overwrite |
| Synthetic fixtures/tests | AUTHORED | Execution pending |
| Runtime/backend integration | OUT OF SCOPE | Not authorized |

## Known limitations

- The only registry entry is draft and structurally evidenced; no claim of current game-version compatibility.
- The manifest's observed array lengths are treated as warnings rather than universal invariants.
- No raw account file is committed or persisted.
- No tenant identity or storage mechanism is implemented.
- Duplicate JSON object keys cannot be detected by the native JSON parser.
- Nested unknown-field enumeration is not exhaustive.

## Validation update — 2026-12-04

- Node.js local test execution: 12 tests passed / 0 failed on Node v22.16.0 using a local harness with a reduced manifest projection.
- Separate in-memory execution of the exact committed parser source against the complete committed 437-root-field manifest snapshot and synthetic fixture passed five grouped checks: extraction/type mapping, unknown-field preservation, parse/schema/version outcomes, manual/hybrid conflict behavior, and unsafe-path/input-size/module-GUID guards.
- The complete synthetic fixture produced 0 present-field structural errors against the committed manifest snapshot.
- GitHub Actions CI was not run; no workflow outside this task folder was modified or added.
- Final verification still requires running `npm test` against the committed folder in a Node 20+ environment.

**Evidence classification:** implementation authored; local and in-memory checks passed; CI and runtime integration unverified.

## Current operational direction — 2026-12-04

The approved target flow is **player JSON upload → TowerSDK ingestion/extraction → Samantha active-conversation working context → validation/reconciliation → analysis**.

| Workstream | Status | Notes |
|---|---|---|
| Detailed ChatGPT-native operating design | DOCUMENTED | See `SJI-STAGING-002/SJI-CHATGPT-NATIVE-OPERATIONAL-DESIGN.md` |
| Root navigation | UPDATED | Root README summarizes current direction and links to all key project records |
| TowerSDK ingestion as preferred parser | APPROVED DESIGN | Not yet proven executable in ChatGPT upload flow |
| Samantha account working context | DESIGN DEFINED | Active conversation context only; no permanent database or cross-session guarantee |
| Player-Declared Authority | PRESERVED | Latest player declaration remains decision authority |
| GKB/account-data separation | REQUIRED | Personal account data must not be generalized into GKB |
| End-to-end SDK runtime integration | NOT IMPLEMENTED / UNVERIFIED | Do not claim SDK execution without an actual runtime result |

## Immediate next work

1. Determine whether an authorized runtime can execute the selected TowerSDK parser against an uploaded file within the two-environment architecture.
2. If no such runtime is available, keep ingestion explicitly blocked; do not silently substitute Python, native JSON parsing, or the legacy SJI parser and label it SDK output.
3. Once runtime access exists, test with synthetic data first and record only aggregate outcomes.
4. Any work beyond the approved architecture requires a written request and explicit authorization.

**Documentation update only:** no parser source, SDK adapter, workflow, fixture, account save, or other branch was changed in this navigation update.
