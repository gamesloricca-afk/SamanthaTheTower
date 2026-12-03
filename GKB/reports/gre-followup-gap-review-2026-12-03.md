# GRE → GKB follow-up gap review — 2026-12-03

## Scope and provenance

- Canonical repository/branch: `gamesloricca-afk/SamanthaTheTower` / `GKB`
- GKB HEAD inspected: `ea8d6b681104aef060210e5c15c6872d9b8e2b4f`
- GRE source: `TestAccount` / `d1918c66c4a2d88656800515ef648124816680ec`
- SDK: `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- This is a follow-up review and gap register. It does not change claim status, select conflict winners, or replace ingestion infrastructure.

## Canonical publication status D05–D20

The 16 primary/follow-up publisher reports inspected show 91 GRE records with publisher status `CREATED`:
D05 4; D06 5; D07 4; D08 8; D09 9; D10 9; D11 4; D12 5; D13 19; D14 3; D15 1; D16 6; D17 3; D18 2; D19 4; D20 5.

Sixteen later retry records were `SKIPPED_DUPLICATE` (D07: 3; D08: 5; D09: 8). These retries do not add to canonical growth. The canonical tree contains the corresponding GRE claim files. No new claims were added by this follow-up review.

## Integrity audit snapshot

The file `GKB/reports/gre-domain-20-integrity-audit.json` has blob SHA `fc5c5d6bb0002e85ff3c7ac2a88a5ab6474ec1e0`. Despite its filename, its findings span the canonical GKB domains; it is not a D20-only audit.

- Findings: 12,426
- Errors: 0
- Warnings: 7,427
- Informational findings: 4,999
- Check results: JSON readability 0 issues; claim schema 0; claim-ID uniqueness 0; domain/storage mapping 0; self/duplicate references 0; canonical storage layout 0.
- Warnings: provenance completeness 7,314; claim-subject duplicate review 78; date/version context 6; reference resolution 7; conflict-group consistency 22.
- Informational findings: date/version context 4,997; conflict-group note differences 2.

The audit status is `PASSED_WITH_WARNINGS`, not warning-free.

## Actionable review findings

### A. D02 unresolved claim references — OPEN

`CLM-D02-SDK-EN-090` references four source-specific claims that are present as GRE evidence records but are not canonical files:
- `CLM-D02-FAN-001` — Fandom says 90% Fleet Thorns resistance; source page could not be directly opened and its V27-era caveat remains.
- `CLM-D02-REDDIT-001` — Reddit comment says 90%; indexed excerpt is dated 2025-09-17 and has no controlled test/version.
- `CLM-D02-TOWERHUB-001` — Tower Hub says 85% and current-health basis; page last verified 2026-07-29.
- `CLM-D02-DEV-001` — official V28.3 patch-note wording says 10% effective changed to 15% effective and uses remaining health; it does not label the figure as resistance.

The GRE evidence files explicitly record these source statements and their limitations:
- `GRE/EVIDENCE/claims/CLM-D02-FAN-001-fandom-fleet-thorns-resistance.md`
- `GRE/EVIDENCE/claims/CLM-D02-REDDIT-001-reddit-fleet-thorns-resistance.md`
- `GRE/EVIDENCE/claims/CLM-D02-TOWERHUB-001-towerhub-fleet-thorns-resistance.md`
- `GRE/EVIDENCE/claims/CLM-D02-DEV-001-v28-3-fleet-thorns-effectiveness.md`
- Conflict record: `GRE/EVIDENCE/conflicts/CNF-D02-EN-001-fleet-thorns-resistance.md`

The D02 canonical publisher workflow currently pins a different approved batch (EN-001 through EN-006) and a historical source snapshot. It does not authorize these four evidence-claim IDs. The four references were therefore not silently removed, and no new canonical records were written outside the existing pipeline. Next action: create/review an append-only D02 staging decision batch through the established review flow, then use a compatible existing publisher path. Preserve the 85%, 90%, and V28.3 effectiveness statements independently.

### B. D20 GRE-005 classification reconciliation — REVIEW REQUIRED

The append-only decision log `GKB/staging/gre-import/decisions-d20-experimental-community.jsonl` records `CLM-D20-GRE-005` as `APPROVE` with note `SAME_SUBJECT_REVIEW`, links it to `CLM-D20-SDK-001` and `CLM-D20-SDK-002`, and keeps its decoded enum candidates `EXTERNAL-UNVERIFIED`.

The canonical claim preserves those related claims. The D20 publisher report's duplicate-guard metadata reports `NEW_CANDIDATE`. This is a workflow classification mismatch, not evidence that the GRE enum values are verified or that the claim should be deleted. Preserve the append-only decision history; reconcile the report/decision interpretation in a later review record rather than rewriting history.

The pinned SDK file `src/knowledge/compartments/dissonance.ts` defines `DISSONANCE_TYPES` as Attack, Defense, Utility, UltimateWeapon and `DISSONANCE_TYPE_ENUM.None = 0`, Attack=1 through UltimateWeapon=4. The same source marks the reference model as lacking independent validation. This corroborates the existence of an SDK model, not live-game runtime behavior.

### C. Missing publication dates — retain as unknown

The integrity audit reports 112 provenance warnings on D05–D20 GRE claims, all for missing `publicationDate`. The source package does not provide a reliable publication date for the extracted metadata export. Do not invent one. Keep the known retrieval date, pinned commit, metadata format v39, and explicit limitation; metadata v39 is not a game version.

### D. Same-subject warnings — review, do not auto-merge

The 78 `CLAIM_SUBJECT_DUPLICATES` findings are review prompts, not duplicate verdicts. Many group source-scoped assertions, version/context variants, or separate properties under a shared broad subject (for example, enemy categories and UW subjects). Do not merge or delete claims based only on normalized subject equality. Review groups individually and classify them using the canonical reconciliation vocabulary.

### E. Conflict-group consistency — review metadata, preserve propositions

The 22 conflict-group warnings (plus two informational note-difference findings) include D05 records `CLM-D05-UW-106` and `CLM-D05-UW-121` linking to targets that do not carry the same conflict ID. These links may be source/related-claim references rather than members of the same conflict group. Do not copy conflict IDs to targets without checking the original propositions and evidence. The D09 slot-8 conflict and D13 perk-wave conflict have different notes across their member claims; that is informational and does not itself invalidate the preserved source statements.

### F. SDK / source-context limitations

- SDK v0.14.1 commit and package version are pinned; its knowledge graph records `readAgainstVersion v28.3.0` in relevant review batches. Do not assign v28.3.0 as the applicable game version unless a claim's own source establishes it.
- GRE metadata format v39 does not establish a game build.
- No native method bodies/IL or version-matched runtime trace was found in the reviewed GRE exports.
- The SDK's Dissonance reference model labels independent validation as not recorded. Its tests verify internal SDK model/catalog consistency; they are not independent live-game verification.
- The uploaded player save export was inspected only as private, user-provided context. It is not copied into this public repository and is not used as universal mechanic proof.

## Conflict register — preserve as open

The reviewed open differences include:
- D02 Fleet Thorns 85% vs 90% source statements and V28.3 effectiveness wording.
- D04 Damage Reduction order relative to Defense Absolute; SDK helpers/prose and community sources differ in scope/order.
- D04 / D17 Protector Thorns 30% vs 60%.
- D09 module sub-effect slot 8 level 241 vs 242 and distinct code-model vs community-guide merge progression.
- D13 perk wave requirement multiply vs add.
- D14 relic Lab Speed total 79% vs 92%; 305 historical vs 321 current SDK template counts; contradicted published-total reconciliation.
- D17 free-upgrade 0.9075 cap: SDK internal review found matching values in `TOWER_HARD_CAPS` and `freeUpgrades` node summary; canonical status remains EXTERNAL-UNVERIFIED.
- D19 patch-note dataset 246 records vs SDK prose comment 232.
- D20 Dissonance Echo “lower tiers” prose vs “all other tiers” model scope.

No conflict winner is selected in this report.

## Canonical result and next actions

- D05–D20 GRE additions remain 91 persisted claims.
- Net new canonical claims from this follow-up review: 0.
- No claim status was upgraded, downgraded, deleted, or rewritten.
- No schema, pipeline, or `main` branch changes were made.
- This report records the current gaps for the next controlled review cycle.

Priority order:
1. Resolve the four D02 missing target references through the existing review/publisher process.
2. Reconcile D20 GRE-005's review classification discrepancy without rewriting the append-only decision log.
3. Review D05 conflict-group metadata against the original source claims.
4. Review the 78 same-subject groups and retain legitimate multi-source/version claims.
5. Improve provenance only where dated primary evidence exists; otherwise preserve unknown publication dates and game versions.
6. Obtain version-matched native implementation or reproducible in-game tests for the open mechanics conflicts.
