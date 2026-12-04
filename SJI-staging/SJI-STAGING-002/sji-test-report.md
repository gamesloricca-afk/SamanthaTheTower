# SJI-STAGING-002 test report

## Execution status
**Not yet executed in a native Node.js 20+ runtime.** This report intentionally does not convert earlier isolated-harness results into a claim that `npm test` passed.

## Prior baseline (from the preceding read-only inspection)
| Measure | Result |
|---|---:|
| Existing player saves parsed | 4/4 |
| Exact registered version tuple | 4/4 |
| Root fields checked per save | 437 |
| Unknown / missing root fields per save | 0 / 0 |
| Array contracts checked per save | 38 |
| Structural errors per save | 0 |
| Nested contract checks | 239, 102, 61, 60 |
| Cross-reference checks | 0 |
| Status | VALID_WITH_WARNINGS |

The warning was `SCHEMA_REGISTRY_NOT_VERIFIED`. The earlier run used an isolated JavaScript harness with the committed parser, manifest, and registry; it was not `npm test` or GitHub Actions CI.

## Native run
Run:
```sh
npm test
npm run validate:players
```

Update this report only with aggregate output. Do not include raw player JSON, player identifiers beyond the fixture labels already present in the runner, or account field values.

## Interpretation
A passing run confirms regression behavior against the current structural contract only. It does not establish live-game semantic correctness, complete nested validation, cross-reference validation, production readiness, or tenant isolation.
