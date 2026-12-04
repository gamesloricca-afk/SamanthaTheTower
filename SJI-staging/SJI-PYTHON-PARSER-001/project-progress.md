# SJI-PYTHON-PARSER-001 — Project Progress

**Current status:** Partial implementation committed; automated validation pending.

| Workstream | Status | Notes |
|---|---|---|
| Authorization and scope | COMPLETE | Explicit approval; TestAccount only |
| SDK behavior reference | COMPLETE | Version 0.14.1; pinned source commit |
| UTF-8/JSON reader | IMPLEMENTED | SDK-style normalization and root checks |
| Unsafe-key/collision guards | IMPLEMENTED | Explicit rejection |
| Size/depth limits | IMPLEMENTED | 25 MiB; 100 nesting levels |
| Number coercion | IMPLEMENTED | JSON-representable values |
| Unity List helper | IMPLEMENTED | Honors live _size |
| Battle History lookup | IMPLEMENTED | Case-insensitive and size-aware |
| Seven domain observations | IMPLEMENTED — RAW ONLY | Not typed SDK extractor outputs |
| Python unit tests | PENDING CI | Synthetic only |
| SDK oracle parity | PENDING CI | Normalized root + Battle History list |
| ChatGPT upload runtime | NOT TESTED | Code must be made available to active Python session |
| Full typed extractor parity | NOT IMPLEMENTED | Catalog-heavy behavior remains |
| Game-version compatibility | UNVERIFIED | Not inferred from parse success |

## Guardrails
- Synthetic data only. Do not read/use files in `fixtures/player-saves/`.
- No raw player data in repository, CI logs, or artifacts.
- Player-Declared Authority remains decision authority.
- GitHub Actions is CI only, not Samantha runtime.
- Raw observations must not be called typed SDK extraction.
