# UO-11 Golden Output — Expected Presentation

**Fixture:** `SYNTHETIC-CASES.json`  
**Locale:** `id-ID`  
**Nature:** synthetic presentation examples only; no player account or live SDK output.

## Mapping examples

| Case | Expected user-facing output | Required status/provenance |
|---|---|---|
| UO11-01 | **Example Label:** 7 | `VERIFIED`; retain `example.metric` and `synthetic://mapping/example-metric` |
| UO11-02 | **Ancestral 2 (candidate; raw ID 11)** | `DECODED_CANDIDATE`; never represent as verified |
| UO11-03 | **Unmapped identifier: 103** | `UNMAPPED`; no inferred name |

The candidate and unmapped examples are synthetic test data. They do not assert that ID 11 or 103 has that meaning in any particular game/export version.

## Raw value and display value

| Case | Raw value / type | Expected display |
|---|---|---|
| UO11-04 | `1234567.89` / number | `1.234.567,89` |
| UO11-05 | `"4.78q"` / string | `4.78q` |
| UO11-12 | `false` / boolean | `false` |

Formatting does not mutate the raw value or its type. The source-formatted string `4.78q` is preserved exactly.

## Field states

| Field | State | Expected display |
|---|---|---|
| `example.zero` | `ZERO` | `0` |
| `example.missing` | `MISSING` | Tidak ditemukan pada sumber |
| `example.empty` | `EMPTY` | Kosong |
| `example.unknown` | `UNKNOWN` | Belum diketahui |
| `example.unsupported` | `UNSUPPORTED` | Tidak didukung oleh reader/format |
| `example.notInspected` | `NOT_INSPECTED` | Belum diperiksa |

## Conflict, unit, and derived value

- **UO11-07:** `Konflik data: 71% (synthetic-source-A); 79% (synthetic-source-B)`. Both observations remain visible; neither is selected as the winner.
- **UO11-08:** `90 (unit unknown)`. No duration unit or conversion is inferred.
- **UO11-09:** `Derived Total: 15 (DERIVED; formula: a + b; inputs: example.a=6, example.b=9; unit: unitless)`.

## Coverage and reader disclosure

> Reader method: SYNTHETIC_FIXTURE. The counts in this fixture describe only the synthetic cases. Full SDK semantic coverage: not measured. Real account domains: not inspected. SDK version/commit: not applicable. No SDK execution is claimed.

## Expected conformance outcome

All twelve cases preserve the contract's required distinctions. This golden output is a presentation oracle for the listed synthetic cases; it is not evidence that an existing live UAP producer or report generator emitted this output.
