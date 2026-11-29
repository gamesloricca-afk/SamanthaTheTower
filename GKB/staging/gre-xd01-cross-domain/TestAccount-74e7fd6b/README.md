# GRE XD-01 cross-domain candidate staging

- Source branch: `TestAccount`
- Source snapshot commit: `74e7fd6b24fdc4e140328f9d3d08c3eb05d2b94f`
- Target integration branch: `gkb/xd-01-cross-domain-candidates`
- Status: `PENDING_REVIEW`
- Canonical publication: NOT AUTHORIZED / NOT PERFORMED

This package stages three declaration-only candidates for the existing GKB GRE review pipeline.

## Contents

- `candidate-claims/gre-staging.json`: source-linked GRE candidate envelope.
- No decision log is included: all candidates remain pending human review.
- No canonical domain claim files are included.
- No typed graph relationships are asserted.

## Candidate list

| Source claim ID | Domain candidate | Metadata identity |
|---|---|---|
| GRE-XD01-MAIN-SUBSYSTEM-REFERENCES | game-fundamentals | Main #618 |
| GRE-XD01-GLOBAL-PRESET-APPLICATION-INTERFACES | strategies-and-build-interactions | GlobalPresetManager #392 |
| GRE-XD01-MODULE-BENEFIT-ACCESSOR-INTERFACES | modules | ModuleManager #703 |

## Review constraints

- Candidate intake status is `EXTERNAL-UNVERIFIED`; the canonical verification status must be set only by an explicit reviewer decision.
- The recorded GRE metadata SHA-256 is preserved as source metadata; the original binary was not available for independent recomputation.
- Game version is unknown. Metadata format v39 is not a game release version.
- Duplicate domain appearances are not independent corroboration.
- `PlayerData` remains excluded because it describes account/save data and belongs to the SJI boundary.
- No `GATES`, `SCALES`, `CAPS`, `INDEPENDENT_OF`, `SEPARATE_PURCHASE_FROM`, `DERIVED_FROM`, `MEMBER_OF`, or `APPLIED_BEFORE` edge is asserted.

The PR regression workflow should run the existing GRE candidate triage and produce a human-review packet. Passing structural triage does not establish mechanics truth and does not publish canonical claims.
