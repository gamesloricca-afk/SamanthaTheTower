# Claim — CLM-D19-GRE-003

- Claim ID: `CLM-D19-GRE-003`
- Domain: `19 — Version History`
- Subject: `versionLockManager.declaredInterface`
- Claim type: OBJECTIVE
- Verification status: VERIFIED
- Game version/build: UNKNOWN
- Source ID: `SRC-GRE-METADATA-V39`
- Source ref: `GRE/3/19_version_history.json`; `GRE/3/19_version_history.md`; `GRE/AUDIT/36_domain_19_version_history_complete_structural_audit.md`
- Source version/ref: `Assembly-CSharp.dll metadata v39; TestAccount commit d1918c66c4a2d88656800515ef648124816680ec`
- Access date: `2026-12-02`

## Claim content

The GRE export declares VersionLockManager (#1108) with 12 fields, 23 methods, and 7 properties, including interfaces for remote/current minimum version, latest version, force-lock state, update availability, version-lock decisions, update popups, and store-page navigation.

## Evidence

- Type #1108 is named VersionLockManager. The complete structural audit records 12 fields, 23 methods, and 7 properties and lists RemoteMinGameVersion, CurrentMinGameVersion, RemoteForceLockEnabled, LatestGameVersion, UpdateAvailable, TryForceVersionLock, ShouldForceVersionLock, TryShowUpdateAvailablePopup, and OpenStorePage. JSON blob SHA 7a3617f564b7a7e4b301b1bc61fbb5da95aec8a3; audit blob SHA cb8e46413e61f2b236fa1d197cd0e112e59b0482.

## Limitations

- VERIFIED applies only to the declared interface and member names.
- The export does not provide live remote configuration values, current lock status, or exact lock-decision behavior.
- Method declarations do not establish server authority or update policy.
- Metadata format v39 is not a verified game release/build.
