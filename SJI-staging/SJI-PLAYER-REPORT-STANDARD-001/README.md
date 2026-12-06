# SJI-PLAYER-REPORT-STANDARD-001

**Status:** Approved documentation standard  
**Branch:** TestAccount · **Owner:** SJI

## Purpose
Standardize the agreed 10-section Samantha account report so a short request such as “Buat laporan Samantha” is sufficient. Do not ask the player to repeat the section order or display rules.

## Required workflow
1. Execute the pinned TowerSDK public reader against the uploaded save in the current supported runtime.
2. Preserve the returned UAP exactly; inspect both sdkRoot and extracts.
3. Resolve names and effects using catalogs/source from the matching SDK version.
4. Separate SDK extraction success from Samantha's interpretation and derived calculations.
5. If SDK execution is blocked or fails, disclose it; never substitute a different parser while claiming SDK output.
6. Keep player data private. Repository publication requires separate artifact-specific authorization.

## Canonical documents
- REPORT-SPECIFICATION.md — fixed 10-section content and display rules
- REPORT-TEMPLATE.md — report skeleton
- FIELD-MAPPING.md — exact SDK path verification procedure
- CALCULATION-RULES.md — module effects and derived values
- REPORT-VALIDATION-CHECKLIST.md — completion gate

## Report order
1. Lifetime Resources
2. Active Configuration
3. UW
4. UW+
5. Cards
6. Workshop / Workshop+
7. Modules
8. UW effects influenced by Core
9. Workshop effects influenced by modules
10. Battle History

## Project records
- project-changelog.md
- project-checkpoint.md
- project-progress.md

## Non-goals
No new runtime, parser, SDK fork, automatic upload hook, persistent cross-session storage, schema, CI, or game-mechanics implementation is included.
