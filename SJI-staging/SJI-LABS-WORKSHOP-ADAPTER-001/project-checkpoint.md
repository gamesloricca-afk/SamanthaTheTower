# SJI-LABS-WORKSHOP-ADAPTER-001 — Project Checkpoint

- **Status:** IMPLEMENTED — synthetic CI validation pending
- **Branch/folder:** TestAccount / SJI-staging/SJI-LABS-WORKSHOP-ADAPTER-001/
- **Authorization:** Project Owner approval, 2026-12-05
- **SDK reference:** TowerSDK 0.14.1; commit 9a95672578fa064d71ddd54fad2ce5027a310b3a

## Implemented

- `adapter.py`: strict input envelope validation and report mapping.
- `test_adapter.py`: positive, negative, and non-mutation tests.
- Adapter output combines Labs report, Workshop report, and selected-preset comparison.

## Not implemented or proven

- Raw save parsing or TowerSDK execution by the adapter.
- Player-save parity or player-save testing.
- ChatGPT upload runtime or end-to-end Samantha operation.
- Cryptographic provenance of caller-supplied SDK metadata.

## Next

Run the existing SJI synthetic CI workflow and record its result. Keep player-save tests outside this authorization.
