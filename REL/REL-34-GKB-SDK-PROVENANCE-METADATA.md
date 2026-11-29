# REL-34 — SDK Package Provenance and Controlled Metadata Correction

**Branch:** `TestAccount`  
**Date:** 2026-11-29  
**State:** RECORDED  
**Scope:** GKB provenance metadata only

## Finding

The Domain 04 canonical publication completed with 12 created claims and no publisher rejections. The integrity audit reported zero structural errors, but six warnings on the new claims indicate that an SDK version is present without the separate `sdkPackage` field.

The SDK source is pinned as `thetowersdk@0.14.1`. The package identifier and package version should remain separate:
- `sdkPackage`: `thetowersdk`
- `sdkVersion`: `thetowersdk@0.14.1`

Other audit warnings identify source metadata or applicable game versions that were not stated in the source records. Those values must remain unknown; do not infer or fabricate them.

## Recommendation

1. Update the GRE-to-canonical normalizer so SDK-backed provenance records populate `sdkPackage: "thetowersdk"` and keep `sdkVersion: "thetowersdk@0.14.1"` separate.
2. Add a regression assertion for both fields.
3. Do not directly overwrite the 12 published Domain 04 claims. The canonical publisher currently rejects overwrites by design.
4. If existing canonical metadata must be corrected later, design a separate, explicitly reviewed correction/migration path that preserves the prior value and an audit trail.
5. Keep source versions, publication dates, and applicable game versions null when the source does not provide them.

## Boundaries

- This recommendation does not change any published claim or verification status.
- It does not alter the open Damage Reduction conflict.
- It does not rank fan-made sources or select a winner.
- It does not authorize bulk metadata rewrites.

## Acceptance Criteria

- Future SDK-backed imports contain both `sdkPackage` and `sdkVersion` as separate fields.
- Tests verify the package identifier and version independently.
- Existing canonical records remain unchanged until a controlled correction path is explicitly approved and implemented.
