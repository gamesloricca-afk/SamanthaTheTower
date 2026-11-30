# 01 — Source Identity and Revalidation

## Input identity

| Field | Value |
|---|---|
| Uploaded filename | `global-metadata.dat` |
| Size | 11,069,036 bytes |
| SHA-256 | `8266355fab717d91b51482122b66551afc62502b0f62fd8527930962cbefe81c` |
| Metadata magic | `0xFAB11BAF` |
| Metadata format version field | `39` (`0x27`) |
| Game release/build | UNKNOWN |
| Review/access date | 2026-11-30 |
| Evidence level | Declarations and metadata |
| Runtime | NOT TESTED |

## Revalidation result

The SHA-256 was computed directly from the uploaded file and exactly matches the SHA-256 recorded in the existing GRE package and [GRE Audit 51](../../../../AUDIT/51_gre_package_structural_audit_closure.md).

This confirms that the uploaded file has the same binary identity as the source recorded by the existing GRE extraction package. It does not identify the game release/build, prove that the binary is current, or validate runtime behavior.

## Important version separation

Keep these dimensions separate:

- **Metadata format version:** 39.
- **Game release/build:** UNKNOWN.
- **SDK package/version:** separate external-source metadata; not established by this binary.
- **Source publication date:** not established by the binary itself.
- **Access/review date:** 2026-11-30.

Never label this source as game version 39.

## Binary handling

The uploaded binary is not copied into this repository folder. The repository's existing source record states that redistribution rights for the original binary are unknown. This folder stores identity, hash, analysis, and navigation information only.

## What the binary/existing extraction supports

- Presence of extracted type, field, method, property, parameter, token, and offset declarations.
- Names and structural records included in the matching GRE exports.
- Candidate decoded defaults only as candidates, with raw byte/offset traceability where recorded.
- Domain membership and cross-domain structural references as recorded by the extractor.

## What it does not establish

- Native method bodies, IL/native implementation, call graph, or execution trace.
- Runtime order, conditions, timing, stacking, caps, formulas, or exact upgrade prices from method names alone.
- Live game release/build.
- Correctness of inferred primitive decoding without independent type/use-site validation.
- Completeness of remote configuration, serialized assets, server-side values, or current live catalogs.

## Provenance references

- Existing source record: `GRE/EVIDENCE/sources/SRC-GRE-METADATA-V39.md`.
- Existing structural closure: `GRE/AUDIT/51_gre_package_structural_audit_closure.md`.
- Existing metadata manifest: `GRE/3/manifest.json`.
- Existing mechanism symbol map: `GRE/3/MECHANISMS.md`.
- Existing decoded candidate list: `GRE/3/IMPORTANT_CONSTANTS.md`.
