# Project Changelog — SJI-PLAYER-REPORT-STANDARD-001

## 2026-12-07 — Initial authorized report standard
- Project Owner authorized this task folder under existing TestAccount/SJI-staging.
- Added report specification, template, field-mapping rules, calculation rules, validation checklist, README, checkpoint, progress, and changelog.
- Standardized the ten-section Samantha account report.
- Separated SDK extraction execution from report interpretation/calculation validation.
- No new branch, parser, SDK implementation, runtime, schema, CI, or player-data publication.

## 2026-12-07 — Owner-confirmed report format and creation workflow v1.1.0
- Project Owner confirmed the completed ten-section report presentation format.
- Aligned the specification and template to the actual report: Lifetime Resources; Tourney Preset; UW; UW+; Cards — Min Range; Workshop/Workshop+; Modules — Tourney; Core-influenced UW effects; module-influenced Workshop effects; Tournament Results and Farm Run History.
- Made Bots-Tourney a single combined table containing bot upgrade levels, Bot+ level, stat, and SDK value.
- Added explicit rules to complete all ten sections in one response, keep SDK extraction/catalog lookup/derived interpretation distinct, and show unsupported values as unverified rather than inventing them.
- Explicitly excluded unsolicited Raw JSON fields tables and explanatory raw-field footnotes.
- Documentation only. No parser, runtime, SDK, schema, CI, or player data changed.
