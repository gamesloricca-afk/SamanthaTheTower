# Claim — Auxiliary Research history, timing-step, logger and notification declarations

- Claim ID: `CLM-D08-GRE-008`
- Domain: 08 — Research
- Subject: Auxiliary Research history, timing-step, logger and notification declarations
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED` (GRE metadata declarations only)
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39-D08`
- Source version/ref: `TestAccount`; GRE metadata format v39
- Publication/update date: UNKNOWN
- Access date: 2026-12-01

## Claim content

The inspected GRE metadata declares five auxiliary Research types: `CompletedLab` (#526) with completion date, lab number and level fields; `Step` (#528) with before/after timestamps, research levels, remaining research and boost seconds, speed multiplier, elapsed seconds and processed research seconds; `LabClockLogger` (#529) with session state and `BeginSession`, `LogStep`, and `FlushToConsoleIfNeeded` methods; `LabFloating` (#531) with lab notification UI fields and `EnqueueLab`/`ShowNew` methods; and `LabFloatingNotification` (#532) with research text and Gold Box notification fields.

## Evidence

- Exact source: `GRE/1/08_research.json`, type records #526, #528, #529, #531 and #532; JSON blob SHA `945812fbf0e41de7239e1800cd5bef5c765c7c56`.
- Structural audit: `GRE/AUDIT/38_domain_08_research_complete_structural_audit.md`, complete 15-type inventory.
- The complete field, method, parameter and property records are preserved in `GKB/staging/gre-domain-08-research/gre-structural-inventory.json`.

## Limitations

- These are type/member declarations only; no native method bodies or runtime call graph are present.
- The `Step` member names do not establish how time steps are applied, how boost stacking works, or how progress is rounded.
- The logger declarations do not establish when logging is enabled or whether logging affects gameplay.
- The floating UI declarations do not establish notification trigger conditions or player-visible behavior.
- Compiler-generated closure/coroutine types are preserved in the structural inventory but are not treated as independent gameplay claims.
- GRE metadata format v39 is not a verified game release/build.

## Related records

- Related claim IDs: `CLM-D08-GRE-002`, `CLM-D08-GRE-003`, `CLM-D08-GRE-005`
- Conflict ID(s): none.
- Relationship(s): none asserted.
