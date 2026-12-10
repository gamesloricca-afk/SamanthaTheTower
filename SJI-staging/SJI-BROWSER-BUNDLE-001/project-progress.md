# SJI Browser Bundle Prototype 001 — Project Progress

## Current status
**Schema-only field manifest implemented in TestAccount; dedicated Tr3 rerun pending.** Previous Tr3 reader execution passed 17/17, but did not record field paths/types.

| Workstream | Status | Notes |
|---|---|---|
| TowerSDK pin and public API | COMPLETE | 0.14.1 |
| Existing SJI bridge integration | COMPLETE | 17 reader/helper exports |
| 17-reader synthetic invocation | PASSED | CI 48581724624 |
| Tr3-only parser/read validation | PASSED (prior run) | Workflow 48583452570 |
| Schema-only manifest helper | IMPLEMENTED | Field path/type/presence only |
| Manifest synthetic unit test | IMPLEMENTED | Awaiting CI |
| Tr3 schema-only rerun | PENDING | Dedicated workflow on TestAccount |
| Field semantic correctness | NOT VERIFIED | Candidate mapping is not semantic acceptance |
| Game-version compatibility | UNVERIFIED | UNVERIFIED_GAME_VERSION |
| Full 16-section UAP | NOT ACCEPTED | Field/formula/provenance acceptance remains open |
| Real browser / ChatGPT upload | NOT TESTED | Node/GitHub Actions only |
| Samantha end-to-end operation | NOT PROVEN | Full pipeline acceptance remains open |

## Manifest interpretation rules
- CANDIDATE: provisional section/domain association, not semantic verification.
- UNMAPPED: no explicit UAP section association is recorded.
- NOT_PRESENT: a named static root candidate is absent in this snapshot.
- VERIFIED: deliberately not assigned by field presence/type alone.
- NOT_APPLICABLE: UAP sections 14–16 are SJI-generated quality, identifier, and provenance layers, not direct save-reader fields.
- Arrays use [*]; no account-specific array index or value is emitted.
- Manifest is capped at 12,000 visited nodes and 200 array objects per path; truncation metadata is included.

## Privacy and scope
- Only fixtures/player-saves/tr3.json is used by the workflow.
- No player values, raw JSON, player/account identity values, dynamic object keys, or error messages are emitted.
- Loricca, Tom, and VX remain excluded.
- No fixture, SDK source, owner branch, other branch, or new folder is changed.

## Next actions
1. Verify the dedicated CI result and inspect the schema-only artifact.
2. Reconcile candidate/unmapped fields against exact SDK source types and UAP crosswalk.
3. Promote no field to VERIFIED until its exact field contract and semantics are independently checked.
4. Keep game-version compatibility and full UAP acceptance explicitly open.
