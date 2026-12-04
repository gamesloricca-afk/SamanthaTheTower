# SJI-PYTHON-PARSER-001 — Project Progress

**Current status:** Partial implementation complete; synthetic CI validation passed.

| Workstream | Status | Notes |
|---|---|---|
| Authorization and scope | COMPLETE | Explicit approval; TestAccount only |
| SDK behavior reference | COMPLETE | Version 0.14.1; pinned source commit |
| UTF-8/JSON reader | PASS | SDK-style normalization and root checks |
| Unsafe-key/collision guards | PASS | Explicit rejection |
| Size/depth limits | PASS | 25 MiB; 100 nesting levels |
| Number coercion | PASS | JSON-representable values |
| Unity List helper | PASS | Honors live _size |
| Battle History lookup | PASS | Case-insensitive and size-aware |
| Seven domain observations | IMPLEMENTED — RAW ONLY | Not typed SDK extractor outputs |
| Python unit tests | PASS | 9/9; Python 3.12.16 |
| SDK oracle parity | PASS | Normalized root + Battle History list |
| SJI staging regression | PASS | Run 47323129311 |
| ChatGPT upload runtime | NOT TESTED | Code must be made available to active Python session |
| Full typed extractor parity | NOT IMPLEMENTED | Catalog-heavy behavior remains |
| Game-version compatibility | UNVERIFIED | Not inferred from parse success |

## Guardrails
- Synthetic data only. Do not read/use files in `fixtures/player-saves/`.
- No raw player data in repository, CI logs, or artifacts.
- Player-Declared Authority remains decision authority.
- GitHub Actions is CI only, not Samantha runtime.
- Raw observations must not be called typed SDK extraction.
