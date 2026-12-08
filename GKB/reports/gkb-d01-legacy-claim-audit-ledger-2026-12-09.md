# GKB D01 Legacy Claim Audit Ledger — Full Population Review

- Work ID: GKB-D01-LEGACY-CLAIM-AUDIT-LEDGER-001
- Authorization: Explicit owner authorization, 2026-12-09
- Branch: GKB
- Audit input: Owner-uploaded `GKB-game-fundamentals-claims.zip`
- Status: **STRUCTURAL AND PROVENANCE REVIEW COMPLETE FOR ALL 2,340 CANONICAL RECORDS; MANUAL SEMANTIC AND OWNER DISPOSITIONS REMAIN OPEN**
- Location: Existing `GKB/reports/` only
- Canonical claim write boundary: Read-only

## 1. Population reconciliation

The uploaded archive contained 2,362 JSON files. All 2,362 parsed as valid JSON.

| Population | Count | Treatment |
|---|---:|---|
| Canonical `GKB-GAME-FUNDAMENTALS-0001` through `2340` | 2,340 | Full audit population |
| `CLM-D01-GF-001` and `002` | 2 | Separate namespace; not canonical D01 IDs |
| `CLM-D01-SDK-GF-001` through `020` | 20 | Separate namespace; not canonical D01 IDs |
| Total JSON files | 2,362 | All parsed |

Every canonical ID from 0001 through 2340 is present exactly once. There are no missing canonical IDs, no repeated canonical claim IDs, and no identical-file SHA-256 duplicates within the canonical population. The earlier apparent 20 duplicate IDs came from grouping by the numeric suffix and mixing the `GF`, `SDK-GF`, and `GKB-GAME-FUNDAMENTALS` namespaces. No files were deleted, merged, or changed.

## 2. Structural audit — all 2,340 canonical records

| Check | Result |
|---|---:|
| Valid JSON documents | 2,340 / 2,340 |
| Exact canonical IDs present | 2,340 / 2,340 |
| Domain equals `game-fundamentals` | 2,340 / 2,340 |
| Non-empty subject and claim | 2,340 / 2,340 |
| Classification populated | 2,340 / 2,340 |
| Verification status populated | 2,340 / 2,340 |
| Provenance is an array | 2,340 / 2,340 |
| `relatedClaims`, `relationships`, `limitations` are arrays | 2,340 / 2,340 |
| `sourceRecord` object absent | 4 |

The four records without a `sourceRecord` object are:

- `GKB-GAME-FUNDAMENTALS-0367`
- `GKB-GAME-FUNDAMENTALS-0368`
- `GKB-GAME-FUNDAMENTALS-0369`
- `GKB-GAME-FUNDAMENTALS-0370`

These four still contain populated provenance, source name, source reference, evidence, and retrieval date. The gap is in the source-record decision/review envelope, not in the provenance array itself. Their current cited Milestones page lists the corresponding Tier 17 and Tier 18 Wave 60 rewards; no canonical claim was modified to fill the missing envelope.

## 3. Provenance and metadata audit

The 2,340 canonical claims contain 2,350 provenance entries: 2,330 claims have one entry and 10 claims have two entries. The entries reference 20 distinct source URLs across five source-name labels.

| Provenance field / context | Claims with a gap |
|---|---:|
| `sourceName` | 0 |
| `sourceReference` | 0 |
| `evidence` | 0 |
| `retrievedAt` | 0 |
| `sourceVersion` | 2,057 |
| `publicationDate` | 2,060 |
| `applicableGameVersion` | 2,090 |

All 2,340 records retain `verificationStatus: EXTERNAL-UNVERIFIED`. No claim was promoted.

Missing `sourceVersion`, `publicationDate`, and `applicableGameVersion` are distinct metadata gaps. A page's “last verified” date is not silently substituted for a publication date; an SDK package version, Git commit, metadata format, or `readAgainstVersion` is not silently substituted for the applicable game version. The CSV records the observed gaps without inventing values.

## 4. Record groups with completed value/source checks

| Group | Count | Result |
|---|---:|---|
| SDK README claims 0001–0002 | 2 | Claim text checked against the pinned SDK README |
| Gameplay claims 0003–0012 | 10 | Claim text checked against the cited Gameplay page |
| Gameplay, Game Speed, Tiers, and Milestones claims 0013–0052 | 40 | All 40 claim texts checked against current retrieved source text; qualifications retained for 0026 and 0046; Milestones snapshot revalidated for 0047–0050 |
| Coin Bonus table costs, levels 1–10 (1291–1300) | 10 | Values and cumulative totals match the cited Tower Hub table |
| Formula-derived enhancement multipliers | 1,040 | All recalculated values match the stated 1.00x base plus 0.01x per level |
| SDK Coin Bonus costs, levels 11–300 (2051–2340) | 290 | Every per-level cost and cumulative sum matches the pinned SDK data file |

The 1,040 formula-derived records comprise Coin Bonus levels 11–300 (290), Cash Bonus levels 1–400 (400), Free Upgrades levels 1–100 (100), Cash Bonus levels 401–600 (200), and Free Upgrades levels 101–150 (50).

The 290 SDK cost records were compared against `TheTowerSDK` file `src/data/workshop/enhancement-costs.json` at commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. The per-level values and cumulative sums match for all 290 levels. Ten of these records also cite a Fandom page as secondary corroboration; that secondary page could not be independently re-opened during this audit. The primary pinned SDK data was accessible and matched.

### 4.1 Current-source semantic review — claims 0013–0052

Forty claims were compared individually with the current retrieved Tower Hub pages. Gameplay claims 0013–0034 match the current Gameplay text (page last verified 2026-07-29, sections Tower, Enemies, and Currencies). Game Speed claims 0035–0042 match the current Game Speed page (last verified 2026-11-01). Tier claims 0043–0046 and 0051 match the current Tiers page (last verified 2026-11-19). Milestones claims 0047–0050 match the current Milestones page (last verified 2026-11-19).

Disposition details:
- 38 claims are recorded as `SOURCE_TEXT_MATCHED_CURRENT_RETRIEVAL`.
- Claim 0026 is source-text matched, but its subject remains under source-scope review against claim 0061; matching text does not settle the different page scopes.
- Claim 0046 is source-text matched for its stated Tier 16–21 subset. The current Tiers page describes the broader Tier 16–24 range, so 0046 remains explicitly scope-limited rather than being treated as a complete current range.
- Claims 0047–0050 were revalidated against the current Milestones page and removed from the stale-snapshot queue.

Source retrieval details: Gameplay https://www.tower-hub.com/wiki/system/gameplay (lines 22–52; page last verified 2026-07-29); Game Speed https://www.tower-hub.com/wiki/workshop/game-speed (lines 10–29; page last verified 2026-11-01); Tiers https://www.tower-hub.com/wiki/system/tiers (lines 10–24; page last verified 2026-11-19); Milestones https://www.tower-hub.com/wiki/guide/milestones (lines 9–13; page last verified 2026-11-19).

## 5. Source drift and record-level exceptions

### 5.1 Milestones snapshot freshness

There are 426 claims citing the Tower Hub Milestones page. Evidence on 419 of those records identifies the page as last verified on 2026-07-29, while the currently retrieved page identifies itself as last verified on 2026-11-19. The seven remaining records already cite the newer date.

This is a source-snapshot freshness issue, not proof that the 419 claims are false. Those 419 records are flagged for revalidation against the current page. In the CSV, 413 carry the direct snapshot-revalidation status; four additionally carry the missing-`sourceRecord` status and two additionally carry the duplicate-owner-review status.

Current source: https://www.tower-hub.com/wiki/guide/milestones

### 5.2 Same subject, different source scope — 0026 and 0061

Both records use subject `economy.coins.earning-sources`, but they are not interchangeable duplicates:

- 0026 attributes a broader list of sources to the Gameplay page.
- 0061 attributes a four-item list to the Currency page.

The two pages describe different source scopes. Preserve both as separate source-attributed claims pending an owner decision; do not merge them merely because the subject key matches.

Sources:
- https://www.tower-hub.com/wiki/system/gameplay
- https://www.tower-hub.com/wiki/currency/currency

### 5.3 Exact duplicate candidate — 0230 and 0231

These records have the same subject, claim text, provenance, and evidence; only `claimId` differs. They are an exact semantic duplicate candidate. Both remain intact and are flagged for owner disposition. No merge or deletion was performed.

### 5.4 Tier unlock claim scope — 0046

Claim 0046 records the 300-wave unlock threshold for Tiers 16–21 and cites a page snapshot last verified 2026-07-29. The currently retrieved Tiers page states that Tiers 16–24 require the preceding Tier's Wave 300 milestone and identifies its data as of v29.1.2. Claim 0046 is bounded to 16–21, so it is not automatically false, but it is no longer an exhaustive description of the current page's range. Revalidate/update scope only under a separate authorized claim edit.

Current source: https://www.tower-hub.com/wiki/system/tiers

## 6. Audit disposition and remaining work

All 2,340 canonical records have now received structural and provenance-field inspection. The remaining statuses are dispositions or follow-up work, not unread canonical records.

| Follow-up | Count |
|---|---:|
| Manual semantic review still pending | 945 |
| Milestones source-snapshot revalidation required | 415 |
| Missing `sourceRecord` envelope | 4 |
| Exact duplicate owner disposition | 2 |
| Same-subject source-scope disposition | 2 |
| Formula-derived multiplier checks completed | 1,040 |
| SDK cost and cumulative checks completed | 290 |
| Tower Hub level 1–10 cost table checks completed | 10 |

The manual semantic-review status is intentionally not treated as a game-truth verification. Tower Hub, TheTowerSDK, and Fandom are community sources, not official game authorities. All canonical verification statuses therefore remain `EXTERNAL-UNVERIFIED`.

## 7. Safeguards

- Canonical claim JSON files were read-only throughout this audit.
- No claim was edited, merged, deleted, promoted, or assigned an inferred game version.
- No new branch or folder was created.
- Only existing report files under `GKB/reports/` were updated.
- The CSV ledger contains one row for each of the 2,340 canonical claim IDs, including observed metadata flags, source references, computed Git blob SHA, and explicit audit/semantic-review dispositions.
