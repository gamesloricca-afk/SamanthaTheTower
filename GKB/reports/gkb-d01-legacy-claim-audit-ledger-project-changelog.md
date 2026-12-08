# GKB-D01 Legacy Claim Audit Ledger — Project Changelog

## 2026-12-09 — Full-population review

- Completed structural and provenance-field inspection for all 2,340 canonical D01 claim records.
- Parsed all 2,362 JSON files from the owner-provided archive; zero JSON parse failures.
- Reconciled 22 additional files as separate `CLM-D01-GF` / `CLM-D01-SDK-GF` namespaces, not canonical D01 duplicates.
- Rebuilt the existing CSV ledger with populated per-claim fields, provenance flags, source references, source-record decisions, SHA-1 Git blob identifiers, and audit dispositions.
- Confirmed zero missing source names, source references, evidence strings, or retrieval dates across the canonical population.
- Recorded metadata gaps: sourceVersion missing in 2,057 claims; publicationDate missing in 2,060; applicableGameVersion missing in 2,090.
- Recorded four missing `sourceRecord` envelopes (0367–0370).
- Recalculated 1,040 formula-derived enhancement multipliers; all matched.
- Checked 10 Tower Hub Coin Bonus level 1–10 cost rows.
- Matched all 290 TheTowerSDK Coin Bonus costs and cumulative totals for levels 11–300 against the pinned source commit.
- Flagged 419 Milestones claims for evidence-snapshot revalidation due to the current page's newer last-verified date.
- Preserved 0026/0061 as distinct source-scope claims and 0230/0231 as an exact duplicate candidate pending owner disposition.
- Kept every canonical claim `EXTERNAL-UNVERIFIED`; no claim JSON was edited, merged, deleted, or promoted.
- Updated only existing files in `GKB/reports/`; no new branch or folder was created.
