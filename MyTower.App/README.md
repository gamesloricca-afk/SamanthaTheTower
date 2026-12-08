# MyTower.app — Source Notes

**Purpose:** A structured, source-linked reference of important MyTower.app material for Samantha research. This is not a verbatim mirror and not canonical GKB content.

## Source identity

- Website: https://mytower.app/
- Help: https://mytower.app/help
- Source type: independent, fan-made tool for *The Tower: Idle Tower Defense*.
- Affiliation: MyTower states that it is not affiliated with The Tower or Tech Tree Games.
- Attribution: MyTower requests credit with a linkback when its data is used in another tool or resource. Keep the source links in this folder and provide a visible linkback.
- Inspection date: 2026-12-07.
- Scope status: expanded route and feature inventory with a completed external-reference catalogue for Workshop (48 base upgrades) and Workshop Enhancements (18 routes). The direct MyTower recheck attempted all 66 routes but yielded no readable numeric tables: 62 inaccessible and four page-shell-only. Historical indexed captures remain separately identified; the MyTower numeric audit is not complete.

## P1–P3 priority pass — 2026-12-07

[Priority-Roadmap.md](Priority-Roadmap.md) is the central status page for the 211-candidate Labs priority sequence: P1 34, P2 52 and P3 125. Cross-source identity reconciliation is complete for all 211 candidates: 205 have pinned SDK 0.14.1 per-level arrays, four remain SDK identity-only, and two remain explicit name/subject review cases. The Tower Hub wiki mapping is also recorded for all 211 candidates.

This closes only the **P1–P3 cross-source reconciliation queue** (211 → 0); it does **not** mean the P1–P3 capture priorities are fully complete. Direct MyTower routes remain inaccessible through the current page reader. The separate MyTower direct-page capture queue is still open: 18 MyTower tables remain complete, one remains partial, and 211 candidate routes remain uninspected. External SDK/Tower Hub references are not counted as MyTower observations. The Tower Hub fallback tables in Labs.md now cover 16 candidates (15 multi-level first-10 extracts and one complete one-level table); Health Mastery effect values are tracked separately.

## Current audit status — 2026-12-07

**Latest active work:** [Labs.md](Labs.md) and [LabIndex.md](LabIndex.md) — the pinned SDK 0.14.1 catalogue and Tower Hub comparison are cross-referenced; direct MyTower page capture remains partial. [Workshop.md](Workshop.md) remains a complete reference catalogue with unresolved direct MyTower numeric access.

| Area | Reference-side coverage | MyTower direct recheck (2026-12-07) | Status |
|---|---:|---:|---|
| Base Workshop | 48/48 upgrades catalogued (17 Attack, 18 Defense, 13 Utility) against versioned Tower Hub and pinned SDK references | 48 routes attempted: 46 inaccessible, 2 page shells without readable tables, 0 usable numeric tables | Reference catalogue complete; MyTower audit incomplete |
| Workshop Enhancements | 18/18 routes catalogued against Tower Hub v29.0.5 and SDK 0.14.1 source layers | 18 routes attempted: 16 inaccessible, 2 page shells without readable tables, 0 usable numeric tables | Reference catalogue complete; MyTower audit incomplete |
| Combined | 66/66 routes represented in the reference crosswalks | 66 attempted: 62 `TIDAK DAPAT DIAKSES`, 4 shell-only, 0 numeric tables extracted in this direct pass | No missing MyTower values have been inferred |

The main Workshop summary and crosswalk tables now include an explicit **“Akses langsung MyTower (2026-12-07)”** status column. The four shell-only routes are Base Workshop **Defense Absolute** and **Enemy Health Level Skip**, plus Enhancements **Attack Speed +** and **Coin Bonus +**. All other routes are marked **TIDAK DAPAT DIAKSES** for this direct retrieval pass. This records reader access, not route existence.

Earlier indexed MyTower evidence is retained separately: historical captures exist for 15/48 base upgrades and 5/18 enhancements. These captures are not upgraded to full level-by-level tables by the latest direct recheck.

**Reference provenance**
- TheTowerSDK: `thetowersdk@0.14.1`, release commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`; raw cost arrays, effective-paths helpers, and progression definitions/tests remain distinct source layers.
- Tower Hub: newer Enhancement snapshot is explicitly v29.0.5 and last verified 2026-11-01. Older 2026-07-29 page snapshots are retained as dated version variants rather than merged.
- Neither SDK declarations nor community reference tables are automatically treated as verified in-game behavior or as MyTower page values.

**Repository state:** these MyTower.App reference updates are maintained on `TestAccount`. They are staging/reference material; no canonical `GKB` publication is implied.

Continue the Workshop audit only when readable MyTower page tables or user-provided captures become available; keep inaccessible values unknown and preserve each source's provenance.

## Documents

| Document | Theme |
|---|---|
| [Inventory.md](Inventory.md) | Route/feature inventory, coverage status, source confidence, unresolved routes |
| [Data.md](Data.md) | Data tables, costs, labs, workshop, spawns, battle conditions, unlock tables |
| [Cards.md](Cards.md) | Card rarity, star progression, copies, gem cost, Mastery levels |
| [Bots.md](Bots.md) | Bot upgrade tables, medal costs, standard/Plus values, estimated coverage |
| [Workshop.md](Workshop.md) | Workshop and Enhancement cost-table structure and sample rows |
| [Vault.md](Vault.md) | Vault node categories, key costs, levels, and integration notes |
| [Labs.md](Labs.md) | MyTower-only direct lab/Mastery page snapshots, page inputs, and source caveats |
| [LabIndex.md](LabIndex.md) | First-party lab discovery candidates from MyTower's Lab EHP path; not yet a complete page-table extraction |
| [SDK-Lab-Catalog-0.14.1.md](SDK-Lab-Catalog-0.14.1.md) | Complete pinned TheTowerSDK 0.14.1 lab level reference (234 runtime records; external software data) |
| [LabBacklog-Crosswalk-2026-12-07.md](LabBacklog-Crosswalk-2026-12-07.md) | 211-candidate MyTower ↔ SDK ↔ Tower Hub name, cap, category and capture-priority crosswalk |
| [Priority-Roadmap.md](Priority-Roadmap.md) | Central P1–P3 priority definitions, completion ledger and non-overlapping backlog accounting |
| [Modules.md](Modules.md) | Module names and mechanics referenced by Help and calculator pages; catalogue gaps |
| [Relics.md](Relics.md) | Relic stat groupings and integrations referenced by paths and Help; catalogue gaps |
| [UltimateWeapons.md](UltimateWeapons.md) | UW unlock prices and per-weapon upgrade tables |
| [Tools.md](Tools.md) | Calculators, planners, simulators, visualizers, model inputs |
| [Paths.md](Paths.md) | Ranked upgrade paths, ROI logic, assumptions, path inputs |
| [Farm.md](Farm.md) | Cross-run tracker, run metadata, reported metrics |
| [Profile.md](Profile.md) | Player profile, public build sharing, profile comparison |
| [Help.md](Help.md) | Help documentation, UW mechanics, formulas, numeric rules, caveats |

## Reading rules

1. These notes preserve important claims and terminology from the cited MyTower pages; they are not a substitute for checking the live source.
2. Do not treat a calculator output, heuristic, or model assumption as verified in-game behavior.
3. Preserve page URLs and the date inspected. Recheck pages before using values as current.
4. Where the source does not establish a point, record it as **not established by inspected source** rather than filling it from general knowledge.
5. Distinguish direct MyTower page content from community announcements or third-party descriptions.
6. Numeric examples are snapshots of the page's displayed state and inputs, not universal constants unless the source explicitly says so.
7. This folder is staging/reference material on `TestAccount`; it is not a publication to canonical `GKB`.

## Primary source

- [MyTower.app](https://mytower.app/)
- [MyTower Help](https://mytower.app/help)
- [MyTower Changelog](https://mytower.app/changelog)
- [MyTower Terms](https://mytower.app/terms)


## Additional source inspection — 2026-12-05

A second indexed-page pass expanded direct observations for Gem Calculator, Advanced Enemy Stats, Farm Tracker, Lab Damage/EHP/Stone EHP/ILM+ Paths, Workshop Utility upgrades and Enhancements, Mastery pages, and the Tournament Heat data tab. See the corresponding documents and the latest section in Inventory.md.

The site remains a fan-made third-party source. Current page snapshots and interface labels are not independent game verification. The complete route catalogue, Help article index, and interactive calculator algorithms remain open.


## Continued inspection — 2026-12-05

A further route pass expanded existing reference files without creating new folders:
- Tools.md: Perk Monte Carlo configuration surface (Trials, Seed, target wave, Intro Sprint, perk lab values, 34-perk priority/bans section, Generate) and explicit limits on what its indexed output reveals.
- Labs.md: Demon Mode Mastery and Range Mastery, each shown as a 9-level page with their own value progression and the displayed default cost/time/gem snapshot.
- Bots.md: clarified that the captured Golden Bot and Thunder Bot numeric rows are Standard values; Plus tables remain unextracted.
- Workshop.md: added Coins / Kill Bonus, Enemy Level Skip +, Coin Bonus +, and cross-checks of Cash Bonus + and Free Utility Upgrade.
- Inventory.md: added these routes and recorded that guessed enemy/fleet/milestone Data slugs could not be confirmed from the current page reader.

The new snapshots remain MyTower-source observations. The Monte Carlo implementation, Bot coverage algorithm, Workshop cost formulas, complete Data route catalogue, and many interactive/save-dependent states remain unverified or unenumerated.


## Further inspection — 2026-12-05

A focused recheck of Data and Bots expanded existing documents:
- Data.md: Elite Spawns Single/Double Spawn threshold matrix, T1–T24 tier cell ranges, and the complete set of condition names/heat columns visible in Tournament Heat.
- Bots.md: Golden Bot Standard maximum levels and 56,100 displayed total medals; Thunder Bot Standard maximum levels and 30,600 displayed total medals. Plus tables and coverage formulas remain unverified.
- Inventory.md: expanded direct-route coverage and corrected literal line-break/duplicate-row formatting.

No new folders or branches were created. All observations are MyTower page snapshots; they are not independent verification of in-game mechanics. The Data route manifest, fleet/milestone pages, Bot Plus mode, and other Bot pages remain open.
## Additional Attack/Defense, Bot, and Mastery recheck — 2026-12-05

Existing domain notes were expanded in place:
- Workshop.md: direct Attack Critical Chance and Rend Armor Mult pages; Defense Absolute, Lifesteal, and Thorns pages; selected values, costs, and visible maximums.
- Bots.md: Bot names/lab tracks surfaced through Lab EHP, Bot uptime/coverage assumptions in Lab Damage, and Echoing Shot (Bot+) interactions described by Help. Direct Flame/Amplify Bot detail tables and Plus values remain open.
- Paths.md: distinction between objective-specific "not ranked" entries and zero/global value; Bot uptime and coverage model.
- Labs.md: Berserker Mastery value table and displayed default cost snapshot.
- Inventory.md: new direct route records and Bot/Mastery cross-references.

This pass exceeds ten distinct source findings across Workshop page limits and cost tables, Mastery value progression, Bot candidate tracks, Bot uptime/coverage treatment, and the Echoing Shot interaction. All numeric details remain MyTower page snapshots; the path and Help statements remain MyTower model/documentation claims, not independent game verification.

No new folder or branch was created. Changes remain on TestAccount.
## Ultimate Weapons Help recheck — 2026-12-05

The current indexed Ultimate Weapons Help page was reopened and a further 22+ distinct mechanics details were added to Help.md and UltimateWeapons.md. This pass expands the reference with weapon trigger/target rules, projectile behavior, tagging and damage-pool rules, mine persistence, kill eligibility, poison lifetime, capture exclusions, Spotlight coverage geometry, MVN cooldown offsets, switch behavior, and perk-granted UW limitations.

The findings are third-party MyTower Help statements. They are preserved as external-unverified documentation claims and are not treated as independently verified game mechanics. No folder or branch was added; existing files on TestAccount were updated in place.


## Standard Bot progression recheck — 2026-12-05

Bots.md now includes intermediate Standard-mode checkpoints for Golden Bot and Thunder Bot (Duration, Cooldown, Bonus/Linger, Range, and Estimated coverage), in addition to the previously captured initial and maximum values. The indexed tables show distinct level caps by track and a visible per-level medal-cost sequence. Plus-mode numeric rows and the Estimated coverage calculation remain unverified; no Plus values were inferred from Standard.


## Ultimate Weapon Help — unlock and timing rules — 2026-12-05

Help.md and UltimateWeapons.md were expanded with the nine-position UW/UW+ unlock price sequences, the stat-assembly order and named clamps, and additional cooldown behavior: overshoot carry, activation-start cadence, version-29.1 fresh-run readiness exception, weapon-specific retrigger rules, Galaxy Compressor reduction/exclusion, tournament duration floors, and saved-run continuation. These are MyTower Help statements and remain external-unverified rather than canonical game verification.

## Chrono Field and Berserker recheck — 2026-12-05

A direct MyTower page recheck added 25 Chrono Field upgrade-table row snapshots (ordinary Upgrades tab) to UltimateWeapons.md, covering levels 0–12 across Duration/Slow/Cooldown and Duration levels 13–24. The full page's additional Duration checkpoints through level 35, distinct track caps, and combined 9,946-stone remaining cost are also recorded. Plus values were not inferred.

Cards.md now records Berserker's Viking Funeral Mastery name, 750-stone Mastery cost, and its displayed level 0–9 values (30–300). Inventory.md indexes both source routes.

These are third-party MyTower page snapshots, not independently verified game mechanics. Existing files only were edited on TestAccount.

## Poison Swamp table extraction — 2026-12-05

A direct MyTower Poison Swamp page recheck added 50+ discrete table data points to UltimateWeapons.md: complete visible opening rows for Damage/Duration/Cooldown, plus the indexed higher Damage rows 17–35, including per-level and cumulative stone costs and remaining totals. Displayed caps and total track costs are recorded; missing levels 6–16 and the separate Plus table remain gaps.

This is a third-party page snapshot, not independent game verification.


## Death Wave Cells Bonus lab table — 2026-12-05

Labs.md now records the directly indexed 20-level Death Wave Cells Bonus table: level value, per-level and cumulative coin costs, and per-level gem costs (100 displayed numeric data points across five fields), plus the page's remaining-to-max summary. This is one MyTower page snapshot with configurable speedup/lab-speed/relic/discount/Gold Box inputs; it is not an official-game verification or a formula for other labs.

Source: https://mytower.app/labs/Death%20Wave%20Cells%20Bonus


## Spotlight Coin Bonus lab table — 2026-12-05

Labs.md now records the directly indexed 20-level Spotlight Coin Bonus table: level, multiplier value, per-level and cumulative coin costs, and per-level gem costs (100 displayed numeric data points across five fields), together with the page's remaining-to-max summary and input-state caveat. The Help article's separate effect description is also distinguished from the cost table.

Source: https://mytower.app/labs/Spotlight%20Coin%20Bonus


## Ultimate Weapon numeric reference — 2026-12-05

UltimateWeapons.md adds 100 structured numeric field entries from MyTower Help: slot-based unlock and Plus-unlock costs with cumulative totals (45 cells), five stated mechanic fields for each of the nine weapons (45 cells), and 10 global operational entries. Ranges/grouped values remain a single field when presented that way by the source. Lab/Plus endpoints and base weapon values are explicitly distinguished; no missing per-level stone-cost rows are interpolated.

Source: https://mytower.app/help/ultimate-weapons


## Three additional Mastery lab tables — 2026-12-05

Labs.md now contains complete indexed 9-level snapshots for Free Upgrades Mastery, Energy Net Mastery, and Berserker Mastery. Each table retains 13 fields per level, for 351 displayed field entries total. Their Value tracks are kept distinct; shared coin/time/gem columns are the source's default 1× speed and 1.000× Gold Box snapshot, not a universal formula.

Sources:
- https://mytower.app/labs/Free%20Upgrades%20Mastery
- https://mytower.app/labs/Energy%20Net%20Mastery
- https://mytower.app/labs/Berserker%20Mastery


## Two further Mastery lab tables — 2026-12-05

Labs.md adds complete indexed 9-level snapshots for Range Mastery (117 displayed fields) and Demon Mode Mastery (108 displayed fields). The Demon Mode page excerpt has one fewer column; no absent next-level coins/hour values were inferred.

Sources:
- https://mytower.app/labs/Range%20Mastery
- https://mytower.app/labs/Demon%20Mode%20Mastery


## Four more complete lab tables — 2026-12-05

Labs.md now includes complete indexed rows for Ban Perks (8 levels), Perk Option Quantity (2), Generator Effect Bans (3), and More Round Stats (1). This batch adds 179 displayed field entries across 14 level rows. Generator Effect Bans' source table has 12 columns per row; the other tables retain 13. No missing fields or levels were extrapolated.

These remain third-party MyTower default-input snapshots (1× total speed, 1.000× Gold Box bonus), not official-game verification.

Sources:
- https://mytower.app/labs/Ban%20Perks
- https://mytower.app/labs/Perk%20Option%20Quantity
- https://mytower.app/labs/Generator%20Effect%20Bans
- https://mytower.app/labs/More%20Round%20Stats


## MyTower-only lab research

The previous mixed-source lab milestone has been reset. The active lab dataset now uses only MyTower pages and MyTower's own Lab EHP path for discovery.

- Direct MyTower tables retained in `Labs.md`: 18 lab/mastery tables, 134 level rows, plus a separate 9-row Berserker Mastery value summary.
- First-party discovery candidates in `LabIndex.md`: 230 unique names surfaced by the MyTower Lab EHP path (34 analyzed + 196 other before deduplication).
- New direct-page finding: Enemy Health Level Skip is shown as a 20-level page; only the first 5 rows are currently available in the readable search extract, so it remains partial.
- Completion status: **not complete**. Every remaining candidate still requires direct MyTower page inspection and complete row/column extraction.

### Lab documentation scope

Lab data in this project is sourced only from `mytower.app`. `Labs.md` contains direct MyTower page table snapshots. `LabIndex.md` records the first-party discovery inventory visible on MyTower's Lab EHP path and tracks which individual pages still need extraction. Do not substitute TheTowerSDK, Tower Hub, Tower Companion, or other community sources for missing MyTower page data.


## MyTower copy task — progress checkpoint — 2026-12-05

**Requested destination:** `TestAccount/MyTower.App/` (the repository's existing directory uses this exact capitalization).

**Repository inspection:** the active `TestAccount` HEAD at the start of this checkpoint was `3bcedd2cfd273233d8e4d52a30ac78fdcedac6d0`. The directory already contains the 17 reference documents listed above; this task continues that existing collection rather than creating a parallel folder.

**Source review:** the existing README, Inventory, Data, Profile, Farm, and Tools notes were reviewed. They document public MyTower routes and page snapshots inspected on 2026-12-05, but explicitly leave substantial coverage gaps (including remaining Lab pages, full Workshop/Enhancement tables, Bot Plus tables, full Data route coverage, and several tool/profile schemas).

**Access limitation:** the public MyTower homepage is reachable, but the available text reader returned no readable page content for `https://mytower.app/`. No authenticated MyTower session, account export endpoint, or bulk-download interface was available in this task context. Therefore, no new live-site rows or account data are claimed as copied in this checkpoint.

**Input file noted:** a separate `loricca.json` attachment was supplied in the conversation. Its top-level fields identify it as a *The Tower* account/save export (including ExportVersion, ExportedAt, VersionNumber, DataVersion, and player progression values); it is not a MyTower website data dump. It has not been inserted into this public-source reference folder, and player-specific save/profile data must remain separate from general MyTower reference material.

**Status:** repository and existing progress inspected; live-source extraction is **BLOCKED pending readable MyTower page/export access**. Existing notes remain intact. No canonical GKB publication is implied by this MyTower reference task.

**Next action:** provide either (a) the exact MyTower page URLs or exported data files to copy, or (b) an authenticated browser session with the required pages already accessible. Continue appending source-linked observations to the relevant existing topic files and update Inventory.md/this log as each route is completed. Preserve the MyTower attribution/linkback requirement above.

## Help section copy — progress checkpoint — 2026-12-05

Requested source: https://mytower.app/help

- Rechecked the Help-specific work area and the existing Help.md notes.
- The exact Help landing page did not expose readable content through the available public reader; its complete article catalogue could not be enumerated.
- The indexed child article https://mytower.app/help/ultimate-weapons was accessible and rechecked. Its major subject sections and the existing captured notes were compared; the file already contains the detailed article material recorded in the earlier extraction.
- Help.md now records this checkpoint and explicitly distinguishes the accessible Ultimate Weapons article from the inaccessible/unverified top-level catalogue.
- Inventory.md records the Help landing route and article coverage status.

**Status:** partial Help-source revalidation; not a complete copy of the /help landing page or all Help articles. No unseen article content was inferred. Source claims remain third-party MyTower documentation, not official-game verification. Continue when the rendered index/article links are accessible.

## User-supplied Help article list — coverage update — 2026-12-05

The requested Help scope is now explicit: /help, /help/ultimate-weapons, /help/perks, /help/enemies-and-waves, /help/tower-stats, /help/builds, and /help/glossary. The exact URLs for all seven routes are tracked in Help.md and Inventory.md.

The available public reader returned indexed article text only for Ultimate Weapons; the direct reader could not open the landing page or the other five child articles. Existing Ultimate Weapons notes remain the only article content rechecked in this pass. The other five child articles and the index are **identified but not copied**. No content was fabricated from route names or outside sources.

Next: secure readable page text/rendered access for the remaining six routes, then copy into the existing topic files and mark each route complete only after source comparison.


## Ultimate Weapons Help — internal-link audit — 2026-12-05

The full indexed text of https://mytower.app/help/ultimate-weapons was rechecked for link references. Twenty-two named references were inventoried in Help.md (including same-article section references). The search-index text does not expose anchor href attributes, so no exact article anchor URL could be recovered from that source alone.

Three related MyTower URLs were independently surfaced and tested:
- Battle Conditions data: https://mytower.app/data/battle-conditions?tab=tournament-heat — indexed content found; direct reader inaccessible.
- Chrono Field input: https://mytower.app/uws/Chrono%20Field — indexed content found; page shell opened with no readable lines.
- Poison Swamp input: https://mytower.app/uws/Poison%20Swamp — indexed content found; direct reader inaccessible.

No broken links have been confirmed. Reader extraction failure is not evidence of a broken destination. Remaining blocker: obtain the article's rendered DOM or another anchor-aware source to recover exact hrefs and test every link individually. See Help.md for the full label-by-label register.


## Builds Help — Cards anchor recheck — 2026-12-05

Rechecked https://mytower.app/help/builds#cards using exact-route/site searches and a direct open of the base route. The direct reader remained inaccessible, and searches did not surface indexed text for the Builds Help article or its Cards section. Search results did surface separate MyTower card-detail routes (Critical Chance, Intro Sprint, Health Regen, and Wave Accelerator), but those pages are not the requested Help section and are not used as substitutes. Cards.md remains based on its existing individually indexed card snapshots.

**Status:** no additional Builds Help content extracted; no new section hrefs recovered; route not classified as broken. Continue with rendered HTML/DOM or another anchor-aware capture source.


## External reference supplements — 2026-12-05

The folder now keeps the requested supporting sources in separate, source-specific documents rather than blending their rows into MyTower-origin snapshots:

| Document | Source | Scope |
|---|---|---|
| [TowerHub.md](TowerHub.md) | [Tower Hub](https://www.tower-hub.com/) | Tool inventory, v29 Enemy Stats example and Tier 1–24 comparison, Lab Calculator samples, Vault structure, bot comparison, assumptions and source limitations |
| [TheTowerSDK.md](TheTowerSDK.md) | [TheTowerSDK](https://github.com/TmRxJD/TheTowerSDK) | Package 0.14.1 identity/commit, public entry points, data catalogs, formula coverage, SDK enemy spawn/reward tables, save-reader boundaries and accuracy notes |

### Source separation

- MyTower-origin tables remain in the existing topic documents and retain their MyTower provenance.
- Tower Hub rows are community calculator/wiki snapshots, labelled with their page, version and inspected date. Account-derived metrics and model estimates are not universal constants.
- SDK tables are pinned to package 0.14.1 and commit 9a95672578fa064d71ddd54fad2ce5027a310b3a. SDK declarations/formulas are supporting evidence, not automatic proof of in-game behavior; approximations and explicitly unverified datasets remain labelled.
- Differences are not silently reconciled. Compare game version, calculator inputs, source method and scope before classifying a mismatch.

These two supplements expand the reference library only. They do not imply canonical GKB publication or a production application integration.


## Workshop source-reconciliation checkpoint — 2026-12-05

**Active document:** [Workshop.md](Workshop.md)  
**Branch:** `TestAccount`  
**Status:** **PARTIALLY RECONCILED — NOT COMPLETE**

Completed this pass in the active Workshop document:

1. Reopened the current GRE Workshop and Workshop Enhancements metadata notes (v39); recorded their structural-only evidence boundary.
2. Re-attempted four exact MyTower Workshop URLs. Their direct page bodies were **TIDAK DAPAT DIAKSES** through the available reader; existing indexed snapshots remain labelled as such.
3. Compared representative MyTower rows with pinned `thetowersdk@0.14.1` at commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. The checked Attack Speed, Multishot Chance, Health Regen, Land Mine Damage, Coins/Kill Bonus and selected Free Utility Upgrade rows align after accounting for the SDK's zero-based cost indexing and MyTower display rounding.
4. Opened Tower Hub's Workshop, Attack, Defense, Utility, Health, Health Regen, Land Mine, Coins Per Kill Bonus and Free Upgrades pages. Their page verification dates and limitations are recorded in Workshop.md.

**Initial unresolved differences (superseded by the revalidation section below):** the earlier pass misread the MyTower Free Utility Upgrade cap as 56 and relied on older Tower Hub/SDK runtime cap material for Health +. The corrected source comparison and version-layer detail are recorded in the subsequent **Workshop revalidation correction** section. Land Mine Damage's 200 is a level cap, not a maximum stat value; level 12 = 220 and the full 200-level line reaches 2,100%.

**Implementation:** Workshop.md was updated with source provenance, sample reconciliation, mismatch classifications, TIDAK DAPAT DIAKSES routes, and remaining gaps. No source data was silently replaced, and no canonical GKB claim was published.

**Next action within this same file:** obtain readable MyTower page/export evidence for the blocked routes; verify the Health + and Free Utility Upgrade cap context; then extend the comparison across the remaining base Workshop and all 18 Enhancements. Do not move to the next topic file until this review is complete.


## Workshop revalidation correction — 2026-12-05

This checkpoint supersedes the provisional conflict summary in the preceding Workshop checkpoint.

- **Free Utility Upgrade:** the full MyTower indexed table now exposes levels 0–99 and totals 4.05M coins / 506.57K cash. This agrees with Tower Hub's 99 purchased levels and the SDK base table's 100 rows (base row + 99 purchases). The earlier “MyTower maximum 56” note was an incorrect interpretation and is withdrawn.
- **Health + / enhancement caps:** MyTower and the newer Tower Hub v29.0.5 search extract show 600. The SDK auxiliary `enhancement-costs.json` also has 600 costs, but SDK 0.14.1 runtime `costs.ts` and `enhancement-ladders.test.ts` still pin 400. Tower Hub's opened HTML is an older 2026-07-29 snapshot and still says 400. Preserve this as a source-version/data-layer conflict.
- **Free Upgrades +:** MyTower and SDK auxiliary JSON show 150; SDK runtime/test says 100; Tower Hub newer v29 indexed extract says 150 while its opened older HTML says 100.
- The same SDK runtime/test and older Tower Hub HTML are stale relative to the newer v29 cap data for Attack Speed (100 vs 75), Orb Size (250 vs 200), Coin Bonus and Cells/Kill (300 vs 200), and the twelve standard ladders (600 vs 400). Enemy Level Skips remains 60.
- **Base Free Utility Upgrade** is distinct from **Free Upgrades + enhancement**. The former has 99 purchases; the latter is an enhancement ladder.

Updated in `Workshop.md` with source-by-source evidence, index/runtime distinctions, and corrected reconciliation. No SDK source, GRE source, or canonical GKB file was modified. Direct MyTower route opening remains **TIDAK DAPAT DIAKSES** where indicated; readable search-index extracts are separately labelled. Status remains **PARTIALLY RECONCILED — NOT COMPLETE**.

**Next action:** continue checking the remaining individual MyTower base-upgrade and 18 enhancement routes against the pinned SDK data and the latest Tower Hub pages before moving to the next file.


## Workshop comparison continuation — expanded base-upgrade pass — 2026-12-05

**Active file remains:** [Workshop.md](Workshop.md)  
**Tower Hub source notes:** [TowerHub.md](TowerHub.md)  
**Branch:** `TestAccount`  
**Status:** **PARTIALLY RECONCILED — NOT COMPLETE**

This continuation expanded the base-upgrade comparisons without moving to another topic:

- Reopened current Workshop, Tower Hub, and SDK source files before editing.
- Added a base-upgrade matrix to Workshop.md for Attack Speed, Critical Chance, Health, Health Regen, Defense Absolute, Lifesteal, Thorns, Multishot Chance, Land Mine Damage, Coins/Kill Bonus, Free Utility Upgrade, Recovery Amount, Max Recovery and Enemy Health Level Skip.
- Matched the representative values and purchase prices against SDK raw table `table.json`, using index L-1 for the cost of purchased level L and index L for the post-purchase value.
- Expanded TowerHub.md with the Workshop/Enhancement page inventory, base caps, versioned enhancement cap table and source limitations.
- Confirmed direct MyTower page opens still return **TIDAK DAPAT DIAKSES** for the tested exact URLs; existing indexed captures remain separately labelled and are not called live page reads.

**Important version conflict retained:** Tower Hub's opened HTML (page labels 2026-07-29) and SDK 0.14.1 runtime/test still contain older enhancement caps; newer Tower Hub v29.0.5 search-index text and SDK auxiliary JSON contain newer caps. MyTower indexed Health +, Coin Bonus + and Free Upgrades + values support the newer family, but SDK 0.14.1 runtime must not be represented as if it exports those newer caps.

**Implementation:** Workshop.md, TowerHub.md and this README checkpoint were updated on TestAccount. No canonical GKB claims or files were changed.

**Next action in the same file:** finish the remaining Workshop route inventory and capture missing MyTower tables, then inspect all 18 Enhancement pages and compare their full rows, unlock thresholds, caps and discounts. Do not proceed to another topic file until Workshop is fully reviewed.


## Audit continuation policy — supersedes earlier Workshop-only next-action note — 2026-12-06

The earlier note above that said not to proceed to another topic file until Workshop was fully reviewed is superseded by the current audit direction. If a MyTower.app route or table is inaccessible, do not block the whole audit on that source. Record the exact access limitation and its missing evidence, then continue with the next relevant MyTower.App document/domain using available MyTower captures, Tower Hub and the pinned TheTowerSDK as clearly separated references.

This does **not** mean filling MyTower gaps with third-party values. Maintain three evidence classes:
1. MyTower direct/indexed observation.
2. External reference (Tower Hub / TheTowerSDK, with version or commit).
3. Unresolved/inaccessible or source-conflicting item.

A domain can have a complete external reference catalogue and still remain incomplete as a MyTower page audit. The Workshop-specific reconciliation remains open; it no longer blocks audits of Labs, Bots, Vault or other domains.


## Workshop direct-access status update — 2026-12-07

Workshop.md was updated in the main numeric summary and crosswalk tables to show the direct MyTower access result for every route. The update covers all 48 base Workshop upgrades and all 18 Workshop Enhancements. The status is recorded at row level rather than inferred from the reference-side SDK or Tower Hub data.

- Base Workshop: 46 routes returned no accessible page body; Defense Absolute and Enemy Health Level Skip returned only a page shell/metadata.
- Enhancements: 16 routes returned no accessible page body; Attack Speed + and Coin Bonus + returned only a page shell/metadata.
- No usable numeric table was extracted from any of the 66 direct attempts.
- Historical indexed MyTower captures remain available as prior evidence and are not discarded.
- Reference tables remain clearly separated from MyTower observations. The SDK's newer cost-array/effective-paths layer and older progression-definition/test layer remain a documented source-layer discrepancy; dated Tower Hub snapshots remain version variants.

This update changes the documentation/access ledger only. It does not assert that MyTower routes are absent, does not fill inaccessible MyTower values from external sources, and does not publish claims to canonical GKB.


## Cross-source completion checkpoint — 2026-12-07

The SDK/Tower Hub reference comparison has been expanded across the MyTower.App files:
- [Modules.md](Modules.md): all 73 pinned SDK substat definitions are now represented (72 chart-mirrored + one SDK data-only entry), with source anomalies and known Tower Hub differences retained.
- [Relics.md](Relics.md): all 305 pinned SDK relic templates are transcribed; Tower Hub's 332 rows now include 16 explicit SDK matches (orders 306–321) and 11 named Tower Hub-only rows (322–332); the full 305:332 join remains pending.
- [UltimateWeapons.md](UltimateWeapons.md): all nine ordinary UW upgrade tracks and all nine UW+ ladders have reference-side caps, aggregate costs and Tower Hub links; Inner Land Mines retains a 10-stone aggregate discrepancy.
- [Vault.md](Vault.md): the legacy SDK API tree is separated from the versioned generated v29.0.0 three-tree reference; the generated reference and Tower Hub v29.0.1 agree on 116 nodes, 1,368 levels and 72,987 total Keys, while SDK verification remains explicitly false.
- [Data.md](Data.md): added the pinned SDK's 30-key Battle Condition index, tournament heat-effectiveness table, ELS Reduction alias/cap logic and an internal SDK comment inconsistency; the MyTower heat table remains separately sourced.
- [Inventory.md](Inventory.md): refreshed file-by-file audit matrix distinguishes reference-side coverage from direct MyTower capture gaps.

These additions complete several **reference-side catalogues**, not the MyTower page capture itself. No SDK/Tower Hub values have been relabelled as MyTower observations. See each domain file for source version, retrieval date and unresolved discrepancies.

## Tower Hub follow-up — wiki inventory and relic delta — 2026-12-07

A follow-up source pass added the Tower Hub wiki index snapshot to [TowerHub.md](TowerHub.md), matched Tower Hub orders 306–321 to 16 pinned SDK 0.14.1 relic templates, and transcribed orders 322–332 as 11 Tower Hub-only names in [Relics.md](Relics.md).

Important scope distinctions:
- Tower Hub's opened wiki index lists 234 reference pages across 11 categories. These are page-link counts, not counts of game items or numeric tables.
- The Cards category's 35 linked pages include system pages; they are not 35 card items.
- Tower Hub currently shows 199 labs tracked on its home page, while earlier source surfaces separately list 230 wiki labs and 217 calculator labs. These scopes are not merged.
- The previous nominal 16-row arithmetic residual is now identified as Tower Hub orders 306–321, which match 16 SDK templates. The 11 rows 322–332 are absent by name from the SDK. An exhaustive 305:332 join remains pending. The older 288-row Tower Hub HTML snapshot remains preserved separately from the later 332-row v29.2.1 search-index result.

No Tower Hub values were represented as direct MyTower observations or SDK declarations. The remaining MyTower page-capture gaps are unchanged.


## Relics aggregate comparison update — 2026-12-07

The current Tower Hub v29.2.1 indexed Relics page exposes aggregate totals that are now cross-referenced against the pinned SDK 0.14.1 literal totals in [Relics.md](Relics.md). The captured rows include Damage 144% vs SDK 116%, Damage / Meter 98% vs 83%, Critical Factor 120% vs 107%, and Bot Range 12m vs 10m; Lab Speed and Super Critical Chance match in the visible extract. These are dated source deltas, not direct MyTower values or independent game verification. The full Tower Hub aggregate table and the 332-to-305 relic identity join remain incomplete.


## Modules reference update — 2026-12-07

Modules.md now captures additional Tower Hub sub-module rules and explicit hard-cap notes from the page last verified 2026-10-28. This does not close the full Tower Hub row extraction gap (only 10 of each family's 17/17/13/26 rows are exposed in the current text capture) or any direct MyTower module-page capture gap.


## Bots mechanics source audit — 2026-12-07

Bots.md and TheTowerSDK.md now record the pinned SDK's formula fixtures and implementation details for cooldown/duration/uptime, Bot Bot amplification, Bot+ effect axes, bot range/roaming and save selected-level handling. The SDK tests are regression checks against bundled v29.0.0 fixtures, not an independent live-game capture. A fresh direct page-open retry failed for all five MyTower Bot routes; existing indexed Standard tables remain available only for Golden and Thunder, with no Plus numeric tables captured. The MyTower-only Bot page audit is still incomplete.


## Cards reference snapshot update — 2026-12-07

Cards.md now records the Cells card's mastery progression and the source-version difference between Tower Hub's newer 32-card indexed result and its older opened 31-card HTML page. The SDK 0.14.1 Cells template agrees with the +2 to +14 card values and Cells+ 1.05×–1.32× mastery values. The direct MyTower card route retry returned access errors; the MyTower-only catalogue and mastery capture remains incomplete.


## Bot save provenance correction — 2026-12-07

A raw reinspection of the attached save JSON corrected the previous Bot Bot cooldown-selected-field absence note. Bots.md now records the field as present while intentionally omitting its personal numeric value, consistent with the Profile.md privacy boundary.



## Ultimate Weapons ILM source-version refresh — 2026-12-07

UltimateWeapons.md now distinguishes Tower Hub's older opened 30-level ILM damage table from its later v29.0.5 35-level indexed table and the pinned SDK 0.14.1 35-level ladder. The latter two totals differ by 10 stones on Damage; no source was selected as winner, and the MyTower direct table remains unextracted.


## Ultimate Weapons direct-page retry — 2026-12-07

The seven remaining individual UW pages were retried: five were inaccessible to the current reader and two returned page shells without readable lines. No new numeric upgrade rows were extracted. The existing MyTower direct numeric coverage remains Chrono Field and Poison Swamp only (2/9), with all UW+ numeric tables still open. The Help article is readable but does not replace individual per-level stone-cost tables. This is an access limitation, not evidence that the routes are absent. SDK 0.14.1 and Tower Hub values remain separate supporting references; no missing MyTower values were inferred.


## Ultimate Weapons — reference fallback populated — 2026-12-07

The inaccessible MyTower individual pages were supplemented with complete per-level ordinary and UW+ upgrade ladders for all nine weapons from pinned TheTowerSDK 0.14.1 (commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`). Tower Hub indexed aggregates dated 2026-11-01 were cross-checked (v29.0.5 only where explicitly stated): eight ordinary UW totals match, all nine UW+ totals match, and ILM ordinary total remains disputed (SDK 23,042 vs Tower Hub 23,032). The full tables and provenance are in [UltimateWeapons.md](UltimateWeapons.md). These fallback values are not presented as MyTower observations or official-game verification.


### Labs timing audit addendum — 2026-12-07

The active Labs review has localized two known cross-source timing discrepancies without merging source versions: Death Wave Cells Bonus now has a first-level comparison between MyTower, pinned SDK 0.14.1 and a separate generated v29.2.0 SDK wiki; Generator Effect Bans has a level-2 duration conflict (SDK 0.14.1 is 37d 12h longer than Tower Hub). Details and provenance are in [Labs.md](Labs.md#version-aware-review-of-material-lab-time-discrepancies--2026-12-07). Direct MyTower coverage remains 18 complete + 1 partial; no candidate count is reduced by external references.


## Farm Tracker and Tools comparison update — 2026-12-07

[Farm.md](Farm.md) now compares MyTower's Farm Tracker against TheTowerSDK 0.14.1's BattleHistory reader and Tower Hub's Run Tracker. The SDK source exposes normalized BattleHistory entries and report fields; its run-tracker demo uses illustrative sample rows, while its game-stat coins/hour helper averages the three best eligible runs. Tower Hub states that its tracker separates Farming, Tournament and Dissonant runs. MyTower's complete metric schema, aggregation formulas, tags, archive/share behavior and storage remain unknown.

[Tools.md](Tools.md) now maps the current Tower Hub tool directory to the closest MyTower tool families and clarifies that the SDK calculator registry is not a MyTower implementation catalogue. No Tower Hub or SDK output is relabelled as a MyTower observation.


## Folder-wide source audit register — 2026-12-07

A first-pass coverage register now accounts for all 24 files in this folder (22 Markdown files and two SDK JSON reference artifacts). The 23 non-Profile files are in scope; `Profile.md` is excluded from content inspection under the personal-data privacy boundary. It distinguishes reference-side coverage (SDK/Tower Hub) from MyTower page capture, records known source conflicts, and lists per-file remaining work in [Inventory.md](Inventory.md#folder-wide-source-comparison-register--first-pass-2026-12-07). `Profile.md` is excluded from content inspection under the repository's personal-data privacy boundary. This is an inventory checkpoint, not a declaration that every row-level comparison is complete.


## Enemy and tier source refresh — 2026-12-07

Data.md and TowerHub.md now compare the current Tower Hub Enemies and Tiers indexed references with the pinned SDK 0.14.1 enemy/tier source layer. Tower Hub's Tier 16–24 enemy waves are labelled v29.1.2 defaults, server-overridable, with only Tier 18 checked against real runs; its Tiers page lists 24 tiers and static farming Battle Conditions from Tier 14. The current text extract does not expose every table row. MyTower Tournament Heat remains 17 directly indexed condition rows with incomplete full-table coverage; no external value has been relabelled as MyTower evidence.


## UW Help cross-source note — 2026-12-07

Help.md now records a version-pinned comparison of MyTower's UW timer/damage explanation with Tower Hub's UW overview and SDK 0.14.1's Effective Paths code. A potential wording ambiguity in the super-critical multiplier is preserved rather than silently normalized: SDK and Tower Hub explicitly include Critical Chance in that term, while MyTower Help says the same average form applies without spelling out the conditional factor.


## Paths planner comparison — 2026-12-07

Paths.md now separates MyTower's own greedy Lab Damage Path from the SDK Effective Paths formula layer, Tower Hub's own Tower Advisor, and the separately listed community Effective Paths tool. Tower Hub's public summary confirms ROI-ranked UW/lab advice but does not expose enough detail to reproduce its ranking algorithm.


## Modules formula check — 2026-12-07

Modules.md now records that Tower Hub and SDK 0.14.1 apply Core UW Damage [x] substats additively to the weapon's own damage multiplier (`base + substat`), not as a multiplier of that stat. This is distinct from the Core module main-effect multiplier; the remaining Tower Hub Core rows and MyTower module pages are still incomplete.


## Vault source conflict — 2026-12-07

Vault.md now records a Tower Hub internal aggregate discrepancy: the dedicated Vault wiki/Planner and SDK generated tree show 72,987 Keys / 65 Harmony levels, while Tower Hub's Glossary states 73,022 Keys / 67 Harmony levels. SDK generated Vault data remains explicitly unverified in-game; the 35-Key difference is unresolved and no values are inferred.


## Vault node-cost appendix completion — 2026-12-07

Vault.md now contains all 116 SDK-generated v29.0.0 node entries and all 1,368 per-level Key-cost rows, with group unlock costs and dependencies. This completes the pinned SDK cost-reference table, not the MyTower direct page capture or every per-level effect description. The generated SDK data remains explicitly unverified in-game; Tower Hub's internal 72,987 vs 73,022 total conflict remains documented.


## Vault revision and reference table update — 2026-12-07

Vault.md now includes all 116 SDK v29.0.0 nodes / 1,368 level-cost entries, the Tower Hub Glossary aggregate conflict, and a version boundary between the current three-tree indexed Vault page and the older two-tree HTML snapshot (last verified 2026-07-29). MyTower direct page capture remains four node examples; reference-side completion does not imply MyTower page completeness.


## Labs selected backlog fallback tables — 2026-12-07

[Labs.md](Labs.md) now records Tower Hub first-10-level tables for 10 multi-level P1 candidates plus the complete one-level Chrono Field Damage Reduction table. The first-10 coin costs and effect values agree with pinned TheTowerSDK 0.14.1 at displayed precision; Tower Hub durations are often minute-rounded. These additions improve external reference coverage but do not change MyTower's 18 complete + 1 partial direct tables or the 211-candidate MyTower capture backlog. Source verification dates and table caps are preserved in Labs.md and the LabBacklog crosswalk.


## Labs P1 fallback expansion — second pass — 2026-12-07

The Tower Hub fallback reference set now covers 15 MyTower backlog candidates: 11 P1, 2 P2 and 2 P3; 14 multi-level tables have their first 10 rows transcribed and one one-level table is complete. The second pass adds Defense Absolute, Defense %, Dissonant Echo - Defense and Recovery Package Max. The Recovery Package Max evidence is search-index text only; other sources preserve their opened-page or indexed/HTML snapshot dates. MyTower direct coverage and the 211-candidate capture backlog are unchanged.


## Labs MyTower route-search retry — 2026-12-07

A site-restricted search retry for 10 P1 names surfaced only the Lab EHP discovery page, not individual detail tables. Account-derived states were excluded from the repository. The direct MyTower table count remains 18 complete + 1 partial; the 211-candidate backlog is unchanged.


## Labs SDK identity-only exceptions — 2026-12-07

The four SDK identity-only candidates are now named explicitly in Labs.md and the crosswalk: Overcharge Exponent Reducer, Commander Radius, Saboteur Attack Speed and Global Presets. The SDK research index has identity/cap data but no per-level cost/time arrays for them. Presets/Card Presets and Overcharge Enemy Attack/Damage remain separate identity/subject review cases; no values or equivalences were inferred.


## Workshop SDK reference arrays completed — 2026-12-07

The folder now stores exact pinned TheTowerSDK 0.14.1 copies of the complete base Workshop table data (48 tables, 31,155 level-indexed rows) and all 18 Workshop Enhancement price arrays (8,360 level costs):
- [SDK-Workshop-Catalog-0.14.1.json](SDK-Workshop-Catalog-0.14.1.json)
- [SDK-Workshop-Enhancement-Costs-0.14.1.json](SDK-Workshop-Enhancement-Costs-0.14.1.json)

These are external SDK reference artifacts, not MyTower captures. See [Workshop.md](Workshop.md) for source blobs, array indexing, the 47-runtime + raw-only Death Defy distinction, and the limits on treating SDK values as game verification.


## Cards level and mastery ladders completed on the reference side — 2026-12-07

[Cards.md](Cards.md) now contains all 7 card levels and all 10 mastery effect levels (M0–M9) for 32 SDK card records, plus the shared 9-level Mastery Lab time/coin schedule from Tower Hub's opened HTML snapshot. This closes the SDK reference-array gap, not the MyTower route-capture gap. The older Tower Hub HTML snapshot has 31 cards; the newer indexed result and pinned SDK contain 32 including Cells. Full provenance and version separation are recorded in Cards.md.


## Tower Hub index revalidation — 2026-12-07

[TowerHub.md](TowerHub.md) now records the current 239-page Wiki index and distinguishes article/category counts from game-object counts in the Tier List Maker. In particular, "Cards 37" on the wiki navigation is not the in-game card count; the item catalogue and Tier List Maker show 32 cards. The current retrieved version anchors include Relics v29.2.1 (332), Tiers v29.1.2 (24), Labs wiki 230 labs / 6,037 levels, Module Sub-Module Effects 73 rows, and Vault 116 nodes / 72,987 Keys (with the separate glossary discrepancy retained). No MyTower data is inferred from these sources.


## Modules unique-effect reference matrix completed — 2026-12-07

[Modules.md](Modules.md) now records all 28 SDK unique module templates with rarity values at Epic, Legendary, Mythic and Ancestral, plus the SDK effect descriptions. The table is pinned to `thetowersdk@0.14.1` and is external reference data, not MyTower-observed page content. The Tower Hub vs SDK Critical Chance substat mismatch remains preserved separately.


## Modules unique-effect matrix QA — 2026-12-07

The new 28-module SDK matrix in [Modules.md](Modules.md) has been checked for unresolved template placeholders and percentage formatting. Multiverse Nexus rarity offsets and Gilded Sniper's 10%–40% chance description are now rendered explicitly; the underlying SDK numeric rarity values remain unchanged.


## Modules Tower Hub visible rows captured — 2026-12-07

[Modules.md](Modules.md) now contains all 40 Tower Hub rows exposed in the retrieved first-10-per-family page body. The remaining 33 Tower Hub rows (7 Cannon, 7 Armor, 3 Generator, 16 Core) are explicitly marked as not exposed; SDK values are not substituted into Tower Hub columns. The Tower Hub/SDK Critical Chance discrepancy remains unresolved.


## Folder-wide comparison ledger — 2026-12-07

The current full file-by-file status is recorded in [Inventory.md](Inventory.md). All 23 non-Profile files in this folder have been included in the audit register; `Profile.md` remains excluded to avoid copying private account/save data. This pass adds complete SDK reference ladders for Cards and unique Modules, exact SDK Workshop base/Enhancement JSON tables, the 40 visible Tower Hub module substat rows, and the Tower Hub-to-SDK relic join for orders 306–321. The principal remaining gaps are still MyTower direct page captures, the 33 Tower Hub module rows not exposed in the retrieved page body, the full Relics 305:332 join, and the incomplete MyTower Farm schema / Help article coverage.

**No source substitution:** SDK and Tower Hub data remain labelled as external reference values. They do not count as MyTower observations, and no missing MyTower value has been inferred from them.


## Tower Hub run-upload field disclosure — 2026-12-07

[Farm.md](Farm.md) now records the current Tower Hub Privacy-page upload-field disclosure (last 10 Battle Reports, selected account/build context, tournament results and lifetime totals). It is explicitly separated from the Run Tracker's undocumented internal row schema and from MyTower's still-unknown live record schema; no fields are inferred into MyTower.


## Module substat discrepancy QA — 2026-12-07

[Modules.md](Modules.md) now compares the exact Tower Hub-visible first 10 rows in each family against the pinned SDK 0.14.1 raw literals. In addition to the previously recorded Critical Chance mismatch, it records the Cannon Critical Factor Epic value difference, Common Multishot Chance availability/value difference, Legendary Golden Tower cooldown difference, the raw SDK Chrono Field Duration literal (`43s` vs Tower Hub `+4s`), and the unresolved Damage / Meter unit/scale comparison. The remaining 33 Tower Hub rows remain unobserved; no SDK values are copied into Tower Hub columns and no source is selected as authoritative.


## Workshop reference-artifact integrity recheck — 2026-12-07

[Workshop.md](Workshop.md) records a fresh JSON parse of both pinned SDK Workshop artifacts on `TestAccount`: the base catalogue parses as 48 table objects / 31,155 level-keyed records, and the Enhancement cost file parses as 18 arrays / 8,360 prices. This confirms file structure and documented counts only; it is not a gameplay validator or a MyTower parity result.


## P1–P3 MyTower route-check disposition — 2026-12-07

The Owner has declared the remaining 211 P1–P3 MyTower route checks complete and stated that no further checking is required. The available page reader could not access the representative detail routes. The active route-check backlog is therefore **closed by Owner disposition (211 → 0 open)**. This does not mean the 211 detail tables were captured: the evidence inventory remains 18 complete + 1 partial direct MyTower tables, with 211 routes lacking direct table capture. Do not re-check unless the Owner explicitly requests reopening. See [Priority-Roadmap.md](Priority-Roadmap.md) and [LabBacklog-Crosswalk-2026-12-07.md](LabBacklog-Crosswalk-2026-12-07.md).


## Enemy Types and Enemy Effects Help transcription — 2026-12-08

[Help.md](Help.md#enemy-types-and-enemy-effects--owner-provided-help-transcription) now contains the full owner-provided transcription attributed to https://mytower.app/help/enemies.md: enemy multipliers, per-enemy effect interactions and Ultimate-condition exceptions, and the quick immunity matrix. [Data.md](Data.md#enemy-types-and-enemy-effects--help-reference-copy) links to that reference.

**Provenance:** the text was supplied by the repository owner; the live URL was not independently readable in this pass. It is labelled USER-PROVIDED / EXTERNAL-UNVERIFIED, not a direct MyTower capture or verified game behavior. The /help/enemies-and-waves route remains a separate route with its prior access status. No new file was created and no canonical GKB publication is implied.

## Tower Stats Help notes — 2026-12-08

[Help.md](Help.md#tower-stats--condensed-owner-provided-notes) now contains the owner-provided condensed Tower Stats summary attributed to https://mytower.app/help/tower-stats.md. [Data.md](Data.md#tower-stats--help-reference) indexes it. The summary preserves the supplied attack and defense formulas, numbers, hit-resolution order, frame-rate caveats and related links.

**Provenance:** USER-PROVIDED / EXTERNAL-UNVERIFIED. The live URL was not independently retrieved during this update. This is not a direct page capture or independent gameplay verification. No SDK/Tower Hub values were substituted, no game-version applicability was inferred, and no canonical GKB publication is implied.


## Glossary Help transcription — 2026-12-08

[Help.md](Help.md#glossary--owner-provided-transcription) now includes the owner-provided Glossary transcription from https://mytower.app/help/glossary, and [Data.md](Data.md#glossary--help-reference) indexes it. It preserves notation conventions and the supplied short forms across game mechanics, modules, resources, builds and site terminology.

**Provenance:** USER-PROVIDED / EXTERNAL-UNVERIFIED. The live URL was not independently retrieved; this is not a direct page capture or gameplay verification. Account/save-dependent outputs remain out of scope for static reference notes.


## Ultimate Weapons Help update — The Dome / Preservation — 2026-12-08

[Help.md](Help.md#the-dome-and-300-ultimate-weapons-update--owner-provided-help-transcription) now records the repository-owner-supplied updated Ultimate Weapons article. Existing detailed notes for the nine earlier weapon families were reconciled rather than duplicated; the update adds The Dome / Preservation mechanics, hit-block formula, stat ranges and caps, Core substats, reset exceptions, Saboteur behavior, wave-skip and switch rules, and the tenth ordinary/Plus unlock prices. [Data.md](Data.md#the-dome--ultimate-weapons-help-update) indexes the addition.

**Provenance:** USER-PROVIDED / EXTERNAL-UNVERIFIED. The live page was not independently retrieved in this update. The stated 30.0 introduction and other version references remain claims made by the supplied source, not independently verified game behavior. No SDK/Tower Hub values were substituted and no canonical GKB publication is implied.



## Perks Help update — 2026-12-08

[Help.md](Help.md#perks--owner-provided-help-transcription--2026-12-08) now records the owner-provided Perks article notes: pick timing, offer generation, perk groups and eligibility, labs, auto-pick, priority and bans, First Perk Choice, stacking, special perks, tournaments and testing tools. [Data.md](Data.md#perks--help-reference-update) indexes the reference.

**Provenance:** USER-PROVIDED / EXTERNAL-UNVERIFIED. The live Help page was not independently retrieved in this update. No external values were substituted, no new files were created, and no canonical GKB publication is implied.


## Owner-provided Help references — Enemies and Waves and full Tower Stats — 2026-12-08

[Help.md](Help.md#enemies-and-waves--detailed-owner-provided-help-summary--2026-12-08) now contains a detailed structured summary of the owner-provided Enemies and Waves article text, covering wave timing, enemy scaling, spawn mechanics, bosses, protectors, elites, fleets, skips, conditions and Simulator testing.

[Help.md](Help.md#tower-stats--detailed-owner-provided-help-summary--2026-12-08) expands the earlier condensed Tower Stats notes with attack/defense formulas, targeting, crits, range, DPM, projectiles, Rend, orbs, mines, thorns, knockback, shockwave, frame rate, health, mitigation order, Defense %, wall, lifesteal, packages, life savers and eHP/eRec. [Data.md](Data.md#enemies-and-waves--help-reference-update--2026-12-08) indexes both.

Provenance: both article texts were supplied by the repository owner on 2026-12-08; live pages were not independently retrieved. USER-PROVIDED / EXTERNAL-UNVERIFIED; no game version is inferred. Protector Thorns and Damage Taken order remain unresolved source-specific reports. No canonical GKB publication is implied.

## Enemy mechanics — cross-category index

The new [Enemies and Mechanics](Files/Enemies-Mechanics.md) reference consolidates all 13 enemy types and 30 interaction mechanics into one per-enemy matrix with baseline and enemy-specific Ultimate-condition notes.

| Category | Mechanics | Category reference |
|---|---|---|
| Tower | Tower shots, Knockback, Rend Armor, Thorns, Shockwave push, Land Mines | [Tower stats](Files/Tower-Stats.md) |
| Cards | Orbs, Death Ray, Nuke, Plasma Cannon, Energy Net, Land Mine Stun, Slow Aura | [Cards](Files/Cards.md) |
| Ultimate Weapons | Chain Lightning, Smart Missiles, Death Wave, Chrono Field, Inner Land Mines, Inner Mine Stun, Poison Swamp, Swamp Stun, Black Hole, The Dome | [Ultimate Weapons](UltimateWeapons.md) |
| Bots | Flame Bot, Thunder Bot stun, Thunder Bot slow, Amplify Bot | [Bots](Files/Bots.md) |
| Guardian | Guardian Attack, Guardian Ally, Guardian Bounty | [Unified enemy mechanics](Files/Enemies-Mechanics.md#guardian) |

**Indexing rule:** category files provide the category context; Files/Enemies-Mechanics.md is the canonical source for per-enemy ✓ / ◐ / ✕ statuses and enemy-Ultimate exceptions. The • symbol is only a source detail marker. Golden Tower, Golden Bot, Bot Bot, chips, and module effects are outside the supplied 30-mechanic matrix and must not be assigned matrix statuses.
