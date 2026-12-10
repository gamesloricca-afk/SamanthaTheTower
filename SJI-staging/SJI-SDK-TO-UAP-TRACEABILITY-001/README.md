# SJI-SDK-TO-UAP-TRACEABILITY-001

**Status:** READ-ONLY TRACE COMPLETE — FIELD COVERAGE PARTIAL; NO UAP GENERATOR ACCEPTANCE  
**Branch:** TestAccount  
**Owner domain:** SJI  
**Scope authorization:** Project Owner approved read-only SDK → UAP traceability, without parser or runtime implementation.  
**Execution boundary:** No source code, schema, parser, workflow, fixture, player save, or existing artifact was modified.

## Purpose

Trace each of the 16 presentation sections in the AUDIT UAP contract to the existing TowerSDK 0.14.1 extraction envelope, the seven invoked typed extractors, additional SDK root fields, catalog/crosswalk work, and Samantha-derived or manually supplied information.

This is a documentation-only evidence map. It does not implement a UAP producer, validate every game semantic, execute a new SDK run, or establish end-to-end acceptance.

## Main finding

The pinned runner emits the raw envelope:

- `sdk`
- `source`
- `compatibilityStatus`
- `sourceAuthority`
- `sdkRoot`
- `extracts`

The current runner's `extracts` contains exactly seven invoked domains:

1. `workshop`
2. `modules`
3. `cards`
4. `labs`
5. `perks`
6. `relics`
7. `battleHistory`

The full `sdkRoot` is also preserved and is the documented source for many other UAP areas. Therefore, the 16-section chat UAP is **not** equivalent to the seven typed extractor outputs. Several sections require root-field interpretation, SDK catalog resolution, additional reader calls not present in the current runner, derived calculations, or explicit manual declarations.

## Deliverables

- [SDK-TO-UAP-MAPPING.md](SDK-TO-UAP-MAPPING.md) — section-by-section mapping for all 16 UAP sections.
- [PROVENANCE-COVERAGE-GAPS.md](PROVENANCE-COVERAGE-GAPS.md) — evidence classes, boundaries, open gaps, and acceptance conditions.
- [project-changelog.md](project-changelog.md)
- [project-checkpoint.md](project-checkpoint.md)
- [project-progress.md](project-progress.md)

## Evidence baseline

| Item | Reference |
|---|---|
| Repository branch under audit | `TestAccount` |
| TestAccount tree HEAD observed | `52fd3c433f94d69110aa278b35e7b49c5de760fd` |
| SJI branch HEAD observed | `320675bd8e167c38f10211a5ebaf5013e7cb7146` |
| AUDIT branch HEAD observed | `70398e6ed7194afd81c005e7cb394797f84ca0e4` |
| SDK | `thetowersdk@0.14.1` |
| SDK source commit | `9a95672578fa064d71ddd54fad2ce5027a310b3a` |
| Existing raw extraction test artifact | Loricca TowerSDK UAP 0.14.1; inspected for structural keys/types only |
| SDK compatibility declaration | `UNVERIFIED_GAME_VERSION` |
| Source authority declaration | `SUPPORTING_ONLY` |

The published Loricca test artifact was not reproduced in these documents. No player-specific values, identifiers, or account conclusions are recorded here.

## Conclusion

There is a real TowerSDK extraction path and a preserved raw SDK envelope. There is also substantial static mapping/catalog/formula work. However, there is no demonstrated automatic, semantically accepted producer for all 16 UAP sections. The current evidence supports a **partial traceability map**, not a claim of complete SDK-generated UAP.

## Non-goals and authorization boundary

This task did not:

- add or change a parser, adapter, SDK invocation, schema, runtime, or workflow;
- execute SDK against any player file;
- read Tr3, Tom, or VX player fixtures;
- modify SJI, AUDIT, GKB, SDE, SOP, or main;
- publish player-specific data;
- reconcile or merge the 16-section UAP, 18-area SJI logical profile, and 10-section Player Report into a new schema.

Any implementation, live player test, schema reconciliation, or runtime acceptance requires a separate scope and explicit authorization.
