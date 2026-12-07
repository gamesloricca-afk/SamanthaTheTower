# MyTower.app — Bots

**Source theme:** Bot upgrade tables and Standard/Plus progression  
**Inspection date:** 2026-12-05  
**Coverage:** MyTower indexed Standard tables fully extracted for Golden Bot and Thunder Bot; direct browser opening of those app routes remains unavailable. Flame Bot, Amplify Bot and Bot Bot MyTower detail tables, plus all five Plus-mode numeric tables, remain NOT EXTRACTED. The cross-source catalogue for all five Bots is documented separately below.

## Bot detail page structure

The inspected Bot pages expose:
- Standard / Plus selection
- Use current progress
- Value mode
- Table / Graph display
- Per-stat level, value, medal cost, cumulative medals, and remaining medals
- Estimated coverage

Bot upgrades use medals in the inspected tables. Do not mix these medal costs with stone costs for Ultimate Weapons or gem costs for Labs/Cards.

## Golden Bot — visible table structure and initial levels

The page exposes four upgrade tracks plus estimated coverage:

| Track | Level 0 | Level 1 | Level 2 |
|---|---:|---:|---:|
| Duration | 20.0 s | 20.5 s | 21.0 s |
| Cooldown | 120.0 s | 117.0 s | 114.0 s |
| Bonus | 2.00× | 2.20× | 2.40× |
| Range | 20 m | 22 m | 24 m |
| Estimated coverage | 3.0% | 5.5% | 8.0% |

The visible table shows 100 medals for each track at level 1 and 140 medals for each track at level 2. Cumulative costs and remaining medals are shown separately for each track.

Source: https://mytower.app/bots/Golden%20Bot

## Thunder Bot — visible table structure and initial levels

The page exposes Duration, Cooldown, Linger, Range, and Estimated coverage.

| Track | Level 0 | Level 1 | Level 2 | Level 3 |
|---|---:|---:|---:|---:|
| Duration | 5.0 s | 5.5 s | 6.0 s | 6.5 s |
| Cooldown | 120.0 s | 117.0 s | 114.0 s | 111.0 s |
| Linger | 20% | 23% | 26% | 29% |
| Range | 25 m | 28 m | 31 m | 34 m |
| Estimated coverage | 9.3% | 13.1% | 16.9% | 20.7% |

The visible table shows 100 medals for each track at level 1, 140 at level 2, and 180 at level 3. Cumulative and remaining medals are shown separately per track.

Source: https://mytower.app/bots/Thunder%20Bot

## Reading the displayed fields

- Bot level is not a single scalar cost track: each stat has its own value and cumulative/remaining medal totals.
- Estimated coverage is displayed alongside upgrade tracks as a separate derived metric.
- Standard and Plus are distinct modes on the page. A full capture must keep them separate.
- Value mode and current-progress inputs may affect the table display.
- The indexed captures expose the selector for Standard/Plus, but the numeric snapshots transcribed above are the visible Standard table rows; no Plus values are transcribed here.

These are observations about MyTower's interface, not claims about the underlying game implementation. The coverage percentages are MyTower-displayed estimates and the calculation behind them was not exposed.

## Gaps

- MyTower direct detail tables for Flame Bot, Amplify Bot and Bot Bot remain NOT EXTRACTED; Tower Hub detail pages are supplemental and do not substitute for MyTower captures.
- Golden Bot and Thunder Bot Plus tables have not been extracted.
- The full level ranges, max values, and cumulative medal totals have not been captured.
- MyTower Flame Bot and Amplify Bot detail pages need direct inspection; Tower Hub pages are supplemental only.
- The calculation behind Estimated coverage is not documented by the inspected page output.


## Expanded Standard table limits and medal totals — 2026-12-05

The currently indexed Standard tables expose all track rows and each track's maximum level.

### Golden Bot — Standard

| Track | Maximum level | Maximum value | Total medals shown |
|---|---:|---:|---:|
| Duration | 30 | 35.0 s | 20,400 |
| Cooldown | 15 | 75.0 s | 5,700 |
| Bonus | 30 | 8.00× | 20,400 |
| Range | 20 | 60 m | 9,600 |

The page's displayed combined total is **56,100 medals**. Estimated coverage is displayed as its own column; the visible row progression starts at 3.0% (level 0), 5.5% (level 1), and 8.0% (level 2), then rises to 59.4% at the displayed maximum row. These are MyTower table outputs; the page excerpt does not describe the coverage algorithm.

### Thunder Bot — Standard

| Track | Maximum level | Maximum value | Total medals shown |
|---|---:|---:|---:|
| Duration | 20 | 15.0 s | 9,600 |
| Cooldown | 15 | 75.0 s | 5,700 |
| Linger | 20 | 80% | 9,600 |
| Range | 15 | 70 m | 5,700 |

The page's displayed combined total is **30,600 medals**. Estimated coverage starts at 9.3% (level 0), 13.1% (level 1), and 16.9% (level 2), then reaches 73.2% at the last row where the page still displays coverage (level 15). Higher Linger levels remain visible while the coverage cells are not displayed.

### Plus mode status

The selector exposes Standard and Plus, but the indexed capture returned the Standard table. No Plus numeric rows, maximums, or costs are transcribed in this section. Do not assume Plus shares Standard track limits, cost progressions, or coverage calculations.

Sources:
- https://mytower.app/bots/Golden%20Bot
- https://mytower.app/bots/Thunder%20Bot
## Bot cross-references surfaced outside the Bot detail pages — 2026-12-05

The Bot detail catalogue is still incomplete, but MyTower's own Path and Help pages establish additional named Bot systems and model relationships.

### Bot names and lab tracks visible in Lab EHP

The Lab EHP page lists these Bot research candidates:
- Flame Bot — Cooldown
- Thunder Bot — Cooldown
- Golden Bot — Cooldown
- Amplify Bot — Cooldown
- Flame Bot — Burn Stack
- Thunder Bot — Linger Time
- Golden Bot — Duration
- Amplify Bot — Duration
- Bot Bot — Cooldown
- Bot Bot — Duration

The EHP page marks these entries as **not ranked / no modeled EHP effect** in that objective. This does not mean they have no damage, economy, or other gameplay value.

Source: https://mytower.app/paths/lab-ehp

### Amplify Bot and Bot Bot in the Lab Damage model

The Lab Damage page states that Amp Bot contribution is evaluated using its uptime and the portion of the field covered by its Range, with additional value when Bot Bot is active with it. Amp Bot+ and Flame Bot+ are evaluated on the same uptime/coverage basis.

This is a declared MyTower model rule. It does not disclose the complete underlying Bot stat tables or a formula for Estimated coverage.

Source: https://mytower.app/paths/lab-damage

### Bot Plus interaction documented by Help

The Ultimate Weapons Help article says Amplify Bot's Echoing Shot (Bot+) repeats Smart Missile and Inner Land Mine hits on enemies in its aura. It also says Echoing Shot can repeat Death Wave tags on enemies in the aura.

Keep this Help-derived interaction separate from Bot page table values. The individual Amplify Bot and Plus detail pages have not yet been directly inspected in this pass.

Source: https://mytower.app/help/ultimate-weapons

### Still unresolved

- Direct Flame Bot and Amplify Bot detail URLs and their complete Standard/Plus tables.
- Golden Bot and Thunder Bot Plus numeric tables.
- MyTower Bot Bot direct detail page and full numeric Standard/Plus table; Tower Hub's Bot Bot page is captured, but its track descriptions conflict with the pinned SDK and its own medal overview.
- Exact Bot path routes and full candidate ranking contract.
- Estimated coverage calculation and its dependence on Range, duration, cooldown, and battlefield geometry.

Do not create guessed Bot routes or infer missing Plus values from Standard tables.


## Standard Bot tables — selected intermediate checkpoints — 2026-12-05

The currently indexed Standard tables for Golden Bot and Thunder Bot expose the intermediate rows, not only the first levels and maximums. The following checkpoints preserve representative progression without copying every row. All values are the page's displayed Standard mode; Plus remains a separate, unextracted table.

### Golden Bot — Standard checkpoints

| Level | Duration | Cooldown | Bonus | Range | Estimated coverage |
|---:|---:|---:|---:|---:|---:|
| 0 | 20.0 s | 120.0 s | 2.00× | 20 m | 3.0% |
| 5 | 22.5 s | 105.0 s | 3.00× | 30 m | 15.6% |
| 10 | 25.0 s | 90.0 s | 4.00× | 40 m | 28.2% |
| 15 | 27.5 s | 75.0 s | 5.00× | 50 m | 44.9% |
| 20 | 30.0 s | — | 6.00× | 60 m | 59.4% |
| 30 | 35.0 s | — | 8.00× | — | — |

The table's visible per-level medal cost sequence begins 100, 140, 180, 220, 260, and continues in 40-medal increments through level 30. This is a transcription of the displayed rows; it is not asserted as a general cost rule for other bots or Plus mode.

### Thunder Bot — Standard checkpoints

| Level | Duration | Cooldown | Linger | Range | Estimated coverage |
|---:|---:|---:|---:|---:|---:|
| 0 | 5.0 s | 120.0 s | 20% | 25 m | 9.3% |
| 5 | 7.5 s | 105.0 s | 35% | 40 m | 28.2% |
| 10 | 10.0 s | 90.0 s | 50% | 55 m | 52.4% |
| 15 | 12.5 s | 75.0 s | 65% | 70 m | 73.2% |
| 20 | 15.0 s | — | 80% | — | — |

The visible per-level medal cost sequence begins 100, 140, 180, 220, 260, and continues in 40-medal increments through each track's maximum. The Cooldown and Range tracks stop at level 15; Duration and Linger continue to level 20. Coverage is no longer displayed for rows above the level-15 coverage maximum.

### Snapshot boundaries

- A dash means the page does not display a value for that track/coverage cell at that level; it is not a zero value.
- The page displays Estimated coverage as a separate derived field. Its calculation is not exposed in these tables.
- The checkpoints above are not a substitute for the full table when exact level-by-level planning is needed.
- No numeric Plus rows were recovered in this pass. Do not extrapolate Plus values from Standard progression.

Sources:
- https://mytower.app/bots/Golden%20Bot
- https://mytower.app/bots/Thunder%20Bot


## Tower Hub cross-reference — external community snapshot (v29)

Tower Hub's bot reference provides a five-bot comparison not covered by the two MyTower detail pages currently captured. Keep these values source-labelled; do not insert them into the MyTower Standard tables as though they came from MyTower.

| Bot | Tower Hub base → max effect | Tower Hub medals to max |
|---|---:|---:|
| Golden Bot | x2 → x8 coins | 56,100 |
| Amplify Bot | x3.5 → x15.5 damage | 54,420 |
| Flame Bot | 20% → 95% damage reduction | 46,300 |
| Bot Bot | x1.05 → x2 effect multiplier | 44,440 |
| Thunder Bot | 20% → 80% linger slow | 30,600 |

Source: [Tower Hub — Bots](https://www.tower-hub.com/wiki/bot). Its unlock-cost list is 150 / 300 / 600 / 900 / 1,200 medals, and it describes a 25-level cooldown lab at −1 second per level.

Cross-check: the Tower Hub max-medal totals for Golden Bot (56,100) and Thunder Bot (30,600) match the corresponding MyTower Standard page totals recorded above. This is a numeric agreement between two community tools, not official-game verification. Amplify Bot, Flame Bot and Bot Bot remain Tower Hub-only in this reference set; their MyTower direct pages are still open. Keep Thunder Bot Standard/Linger and Titan Shock Bot+ as distinct tracks.

See [TowerHub.md](TowerHub.md) for source context and [TheTowerSDK.md](TheTowerSDK.md) for pinned SDK data surfaces.


## TheTowerSDK bot progression reference — pinned 0.14.1 data

**Source:** TheTowerSDK `src/data/bots/data.ts` at commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. This is a version-pinned software catalog of stat ladders and cost arrays, not an independent observation of current in-game behavior. Values below are SDK catalog definitions; do not overwrite the MyTower or Tower Hub snapshots above.

### Base bot stat definitions

| Bot | Stat | Level 0 | Per level | Max level | SDK max |
|---|---|---:|---:|---:|---:|
| Flame | Damage Reduction | 20% | +3 percentage points | 25 | 95% |
| Flame | Cooldown | 75 s | −3 s | 15 | 30 s |
| Flame | Damage | 50× | +8× | 30 | 290× |
| Flame | Range | 30 m | +4 m | 15 | 90 m |
| Thunder | Duration | 5 s | +0.5 s | 20 | 15 s |
| Thunder | Cooldown | 120 s | −3 s | 15 | 75 s |
| Thunder | Linger | 20% | +3 percentage points | 20 | 80% |
| Thunder | Range | 25 m | +3 m | 15 | 70 m |
| Golden | Duration | 20 s | +0.5 s | 30 | 35 s |
| Golden | Cooldown | 120 s | −3 s | 15 | 75 s |
| Golden | Bonus | 2× | +0.2× | 30 | 8× |
| Golden | Range | 20 m | +2 m | 20 | 60 m |
| Amplify | Duration | 20 s | +0.5 s | 30 | 35 s |
| Amplify | Cooldown | 120 s | −3 s | 15 | 75 s |
| Amplify | Bonus | 3.5× | +0.4× | 30 | 15.5× |
| Amplify | Range | 25 m | +2 m | 18 | 61 m |
| Bot Bot | Duration | 20 s | +0.5 s | 30 | 35 s |
| Bot Bot | Cooldown | 120 s | −3 s | 15 | 75 s |
| Bot Bot | Bonus | 1.05× | +0.05× | 19 | 2× |
| Bot Bot | Range | 20 m | +2 m | 20 | 60 m |

The SDK defines a shared base medal ladder `[0, 100, 140, 180, ...]` through level 30, but each stat has its own maximum. A shared cost array length is **not** the same as a stat's purchasable level cap. Flame Bot has a fixed 3-second duration in the SDK and no Duration stat or Duration lab.

### Bot+ progression catalog

| Bot | Bot+ stat | Level 0 | Per level | Max level | SDK max | Unlock cost |
|---|---|---:|---:|---:|---:|---:|
| Flame | Wildfire | 1.5× | +0.1× | 20 | 3.5× | 1,250 stones |
| Thunder | Titan Shock | 5% | +1 percentage point | 20 | 25% | 1,250 stones |
| Golden | Bonus Cell | 1.25× | +0.05× | 25 | 2.5× | 1,250 stones |
| Amplify | Echoing Shot | 3× | +1× | 9 | 12× | 1,250 stones |
| Bot Bot | Maximum Power | 1.25× | +0.05× | 20 | 2.25× | 1,250 stones |

Plus costs use a shared sequence for most bots; Amplify Bot Echoing Shot is an exception with 100 + 200 per subsequent level. Bot+ is a stone unlock/upgrade track, not the medal-funded base Bot track. The SDK also defines Bot synchronicity unlock at 1,500 stones and additional slot costs separately.

### Bot research tracks declared by SDK

| Bot | Research | Max level | Total adjustment shown by SDK |
|---|---|---:|---:|
| Flame | Cooldown | 25 | −25 s |
| Flame | Burn Stack | 5 | +5 |
| Thunder | Cooldown | 25 | −25 s |
| Thunder | Linger Time | 20 | +20 |
| Golden | Duration | 20 | +10 s |
| Golden | Cooldown | 25 | −25 s |
| Amplify | Duration | 20 | +10 s |
| Amplify | Cooldown | 25 | −25 s |
| Bot Bot | Duration | 20 | +10 s |
| Bot Bot | Cooldown | 25 | −25 s |

### Cross-source reconciliation notes

- Tower Hub's Golden Bot and Thunder Bot base endpoints and total medal costs agree with the MyTower snapshots already recorded above.
- SDK base endpoints for Amplify (15.5×), Flame damage reduction (95%), Bot Bot (2×) and Thunder Linger (80%) align with the Tower Hub comparison table's stated endpoints. This is a cross-source agreement among third-party/community-derived references, not official verification.
- Tower Hub's five-bot comparison describes Thunder's 20%→80% as linger slow; do not confuse this with Thunder Bot+ Titan Shock (5%→25%) in SDK.
- SDK's Bot+ values are not present in the captured Tower Hub/MyTower base tables. Preserve them as separate Bot+ records.
- SDK describes Flame's base stat named `Damage` as 50×→290×; its own comment cautions this relates to the Bot+ Enflamed amplification duration in practice. Do not relabel it as ordinary burn DPS without source support.

Source file links at pinned SDK commit:
- https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/bots/data.ts
- https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/bots/types.ts


### Remaining direct-page gaps after SDK cross-reference — 2026-12-05

Candidate MyTower detail routes for Flame Bot, Amplify Bot and Bot Bot were attempted through the available direct-page reader, but each returned an access error. This is a reader limitation, not proof that the routes are missing or broken. No page table was extracted and no MyTower values were inferred from SDK/Tower Hub.

| Candidate route | Result | Data status |
|---|---|---|
| /bots/Flame%20Bot | Direct reader inaccessible | NOT EXTRACTED |
| /bots/Amplify%20Bot | Direct reader inaccessible | NOT EXTRACTED |
| /bots/Bot%20Bot | Direct reader inaccessible | NOT EXTRACTED |

The current Bot domain now has source-labelled Tower Hub comparison data and a complete SDK 0.14.1 stat/Bot+ catalog transcription. It is not complete as a MyTower route audit: Golden/Thunder have MyTower Standard snapshots; Plus tables and these three candidate detail routes remain open. The Thunder Bot Linger research representation differs by source: Tower Hub states +13 s, MyTower displays 3.5→13.0, and SDK metadata records +20 without a unit. Do not interpret the SDK field as seconds or collapse the claims.


## MyTower Bot research tables — cross-reference to Labs.md

MyTower's Bot research pages are captured in [Labs.md](Labs.md), which is the source of truth for the full level-by-level cost/time/gem tables. The Bot-specific rows relevant to this document are summarized here to connect each research track to its Bot without duplicating the complete tables.

| Bot | MyTower research page | Levels | Displayed effect values | Default-snapshot total coins | Default-snapshot gems |
|---|---|---:|---|---:|---:|
| Flame Bot | [Burn Stack](https://mytower.app/labs/Flame%20Bot%20-%20Burn%20Stack) | 5 | 3, 4, 5, 6, 7 | 567.07T | 29,443 |
| Thunder Bot | [Linger Time](https://mytower.app/labs/Thunder%20Bot%20-%20Linger%20Time) | 20 | 3.5 → 13.0; first four values 3.5, 4.0, 4.5, 5.0 | 664.84T | 84,558 |

These are MyTower-displayed lab tables, not official-game verification. Coin/time/gem values depend on the page's speed, discount, relic and speedup inputs. The full 5-row and 20-row tables, including cumulative costs and per-level times, remain in Labs.md; do not copy them here or let the two documents drift.

### Research cross-source reconciliation

| Research | MyTower page | TheTowerSDK 0.14.1 metadata | Tower Hub guidance | Assessment |
|---|---|---|---|---|
| Flame Bot — Burn Stack | 5 levels; values 3→7 | Burn Stack max level 5; +5 | Tier guide states Flame Bot stacks up to +7 | Endpoints and level cap agree numerically; the precise semantic unit should follow the game/UI label |
| Thunder Bot — Linger Time | 20 levels; displayed values 3.5→13.0 | Linger Time max level 20; metadata says +20 | Tier guide states up to +13 s | MyTower's displayed endpoint and Tower Hub's stated endpoint numerically agree at 13; SDK's +20 metadata differs. The sources may describe different units/representations; do not treat +20 as seconds or overwrite the MyTower table without a versioned in-game check |
| Bot cooldown labs | MyTower Lab EHP path lists Flame, Thunder, Golden, Amplify and Bot Bot cooldown candidates | SDK declares cooldown research metadata per Bot | Tower Hub guide states four standard Bot cooldown labs, each up to −25 s | Bot Bot presence differs between the MyTower candidate list and Tower Hub's four-lab guide; retain source-specific scope |

**Important correction to the earlier shorthand:** SDK's `maxValue: '+20'` is catalog metadata without a unit in that field. It is not evidence for “+20 seconds”. The MyTower Linger Time page and Tower Hub guide display a 13.0 / +13 s endpoint respectively, but the exact mapping between those representations remains unresolved.

### Current Bot detail-page coverage

| Bot | MyTower detail-page status | Available evidence |
|---|---|---|
| Golden Bot | Standard table captured; Plus numeric table not captured | MyTower Standard; Tower Hub; SDK catalog |
| Thunder Bot | Standard table captured; Plus numeric table not captured | MyTower Standard and Linger Time lab; Tower Hub; SDK catalog |
| Flame Bot | Direct detail route not extracted | MyTower Burn Stack lab; Tower Hub comparison; SDK catalog |
| Amplify Bot | Direct detail route not extracted | MyTower Lab Damage / Help references; Tower Hub comparison; SDK catalog |
| Bot Bot | Direct detail route not extracted | MyTower Lab EHP / Lab Damage references; Tower Hub comparison; SDK catalog |

A direct-reader access error is a capture limitation, not proof that a route is absent or broken. Keep the missing MyTower Standard/Plus tables marked NOT EXTRACTED until the page contents can be inspected.


## Tower Hub — dedicated Bot detail pages (source-specific snapshot, 2026-12-05)

Tower Hub exposes individual pages for all five Bots. The pages are unofficial community references; their displayed verification dates and internal consistency matter. The current indexed Golden, Amplify, Flame and Thunder pages each show last verified 2026-11-01; the opened Bot Bot detail page still shows 2026-07-29. The current indexed Thunder page explicitly labels its enemy interaction description v29.1.2. These are Tower Hub records, not MyTower captures or official-game confirmation.

| Bot | Upgrade tracks and Tower Hub endpoints | Medal total | Bot labs / milestone unlocks |
|---|---|---:|---|
| Golden | Duration 20→35 s (30 × +0.5); Cooldown 120→75 s (15 × −3); Bonus 2×→8× (30 × +0.2); Range 20→60 m (20 × +2) | 56,100 | Cooldown T5 W80; Duration T10 W50 |
| Amplify | Duration 20→35 s (30 × +0.5); Cooldown 120→75 s (15 × −3); Bonus 3.5×→15.5× (30 × +0.4); Range 25→61 m (18 × +2) | 54,420 | Cooldown T5 W90; Duration T10 W50 |
| Thunder | Stun Duration 5→15 s (20 × +0.5); Cooldown 120→75 s (15 × −3); Linger 20→80% (20 × +3 percentage points); Range 25→70 m (15 × +3) | 30,600 | Cooldown T5 W70; Linger Time T10 W60; Linger duration 3.5→13.0 s across 20 lab levels |
| Flame | Damage Reduction 20→95% (25 × +3 percentage points); Cooldown 75→30 s (15 × −3); Damage 50×→290× (30 × +8×); Range 30→90 m (15 × +4) | 46,300 | Cooldown T5 W60; Burn Stack T10 W50 |
| Bot Bot | Detail page says Duration 20→35 s (30 × +0.5); Cooldown 120→75 s (15 × −3); Bonus starts 1.05×; Range 25→61 m (18 × +2) | Overview: 44,440 | Cooldown and Duration T6 W90 |

Dedicated pages:
- [Golden Bot](https://www.tower-hub.com/wiki/bot/golden-bot)
- [Amplify Bot](https://www.tower-hub.com/wiki/bot/amplify-bot)
- [Thunder Bot](https://www.tower-hub.com/wiki/bot/thunder-bot)
- [Flame Bot](https://www.tower-hub.com/wiki/bot/flame-bot)
- [Bot Bot](https://www.tower-hub.com/wiki/bot/bot-bot)
- [All Bots overview](https://www.tower-hub.com/wiki/bot)

### Detail-page mechanics worth preserving

- **Flame Bot:** Tower Hub describes Damage Reduction as separate from Defense %, outside the 98% Defense % cap, and applied after Defense Absolute. Burn Stack adds one stack per hit at each lab level; the page says stacks cap at 10, level 1 needs 10 hits to cap, and level 5 needs 2 hits. This is Tower Hub's mechanic description, not a verified MyTower or SDK statement.
- **Thunder Bot:** the older detail page says stun and linger are 50% effective against Bosses and Elites. A newer search-indexed page labelled v29.1.2 instead says Bosses, Elites and Fleets are never stunned; while inside range they move at half speed and post-field linger slow works at 25% strength. Preserve these as versioned/source variants until the exact game version is independently checked.
- **Golden Bot:** the page warns that cooldown lab levels permanently change possible sync points with Golden Tower, Black Hole and Death Wave; lab research is not medal-respeccable. It gives T5 W80 for Cooldown and T10 W50 for Duration.
- **Amplify Bot:** the page identifies its cooldown lab at T5 W90 and duration lab at T10 W50; it also flags cooldown research as a synchronization trade-off.
- **Bot Bot:** the page describes it as a support multiplier that only benefits other Bots inside its radius; its two labs are listed at T6 W90.

### Bot Bot source conflict — do not normalize silently

The Bot Bot dedicated page is internally inconsistent and differs from the pinned SDK catalog:

| Field | Tower Hub Bot Bot detail page (last verified 2026-07-29) | TheTowerSDK 0.14.1 catalog | Assessment |
|---|---|---|---|
| Base Range | 25 m | 20 m | Conflict |
| Range levels / max | 18 levels / 61 m | 20 levels / 60 m | Conflict |
| Bonus progression | Narrative says 30 levels and +0.5; its visible cost table starts 1.05, 1.10, 1.15… (i.e. +0.05 per row) | 19 levels / +0.05 / 2.00× max | Tower Hub narrative appears inconsistent with its own row values; SDK's 19-level endpoint is consistent with 1.05→2.00 by +0.05 |
| Duration | 30 levels, 20→35 s | 30 levels, 20→35 s | Agreement |
| Cooldown | 15 levels, 120→75 s | 15 levels, 120→75 s | Agreement |

The Tower Hub all-Bots overview reports Bot Bot costs **44,440 medals**, which agrees with the SDK catalog's 19-level Bonus and 20-level Range tracks, not the dedicated page's 30-level Bonus and 18-level Range descriptions. The dedicated page's described track caps do not reconcile with the 44,440-medal total on the overview page; that combined mismatch is not a reliable basis to revise the SDK-derived track caps. Keep the older page text as a preserved source conflict; do not rewrite it as though it said 19/20.

### Medal strategy and model limitations

Tower Hub's [Medals Guide](https://www.tower-hub.com/wiki/guide/medals-guide) recommends Golden first (Range/Bonus before Cooldown), Amplify next (Range then Bonus), then Thunder, with Flame later. Its [Golden Bot upgrade-path analysis](https://www.tower-hub.com/wiki/guide/golden-bot-upgrade-path) recommends beginning a Bot Bot investment block around 45k–55k medals depending on extra Bot Range, and matching Bot Bot Cooldown to Golden Bot. This is community strategy based on its own model and a limited account test, not a universal objective claim; preserve it as SENTIMENT / strategy guidance, not as a mechanic.

Tower Hub's [Events page](https://www.tower-hub.com/wiki/system/events) says Bot+ requires all five Bots, costs 1,250 stones to unlock each ability, and then uses medals for upgrades. This agrees with the SDK's separate Bot+ track framing. Do not combine Bot+ stone unlock cost with base Bot medal totals.

### Relationship to existing MyTower and SDK sections

- MyTower Standard snapshots for Golden and Thunder remain in the earlier sections above. MyTower Plus numeric tables are still NOT EXTRACTED.
- Tower Hub dedicated pages supplement the base-stat summary; they do not fill MyTower Standard/Plus table gaps.
- TheTowerSDK 0.14.1 tables below remain pinned software-catalog data. Tower Hub's older Bot Bot detail text is not grounds to alter SDK values.
- No Bot has been promoted to official-game VERIFIED status by these community sources.


---

## Complete five-Bot progression matrix — cross-source reconciliation (2026-12-05)

This section consolidates all five base Bots, all five Bot+ abilities, and the Bot research tracks in one place. It is a **source-separated reference matrix**, not a claim that all five MyTower detail pages were directly captured. Numeric base ladders are transcribed from the pinned TheTowerSDK 0.14.1 catalog and cross-checked against Tower Hub's five dedicated pages/overview where available. MyTower snapshots are identified separately below.

### A. Base Bot upgrade tracks — all five Bots

**Level convention:** level 0 is the base value; the maximum level shown is the number of purchasable upgrades after level 0. For each track, the displayed ladder is linear in the SDK catalog: `base + per-level increment × purchased level`. Cooldown increments are negative. Percentage-point increments are not relative-percent multipliers.

| Bot | Stat / track | Level 0 | Per level | Max level | Max from base upgrades | Medal cost for this track |
|---|---|---:|---:|---:|---:|---:|
| Flame Bot | Damage Reduction | 20% | +3 percentage points | 25 | 95% | 14,500 |
| Flame Bot | Cooldown | 75 s | −3 s | 15 | 30 s | 5,700 |
| Flame Bot | Damage | 50× | +8× | 30 | 290× | 20,400 |
| Flame Bot | Range | 30 m | +4 m | 15 | 90 m | 5,700 |
| Thunder Bot | Duration (stun) | 5 s | +0.5 s | 20 | 15 s | 9,600 |
| Thunder Bot | Cooldown | 120 s | −3 s | 15 | 75 s | 5,700 |
| Thunder Bot | Linger (slow) | 20% | +3 percentage points | 20 | 80% | 9,600 |
| Thunder Bot | Range | 25 m | +3 m | 15 | 70 m | 5,700 |
| Golden Bot | Duration | 20 s | +0.5 s | 30 | 35 s | 20,400 |
| Golden Bot | Cooldown | 120 s | −3 s | 15 | 75 s | 5,700 |
| Golden Bot | Bonus (coins) | 2× | +0.2× | 30 | 8× | 20,400 |
| Golden Bot | Range | 20 m | +2 m | 20 | 60 m | 9,600 |
| Amplify Bot | Duration | 20 s | +0.5 s | 30 | 35 s | 20,400 |
| Amplify Bot | Cooldown | 120 s | −3 s | 15 | 75 s | 5,700 |
| Amplify Bot | Bonus (damage) | 3.5× | +0.4× | 30 | 15.5× | 20,400 |
| Amplify Bot | Range | 25 m | +2 m | 18 | 61 m | 7,920 |
| Bot Bot | Duration | 20 s | +0.5 s | 30 | 35 s | 20,400 |
| Bot Bot | Cooldown | 120 s | −3 s | 15 | 75 s | 5,700 |
| Bot Bot | Bonus (other Bot effects) | 1.05× | +0.05× | 19 | 2× | 8,740 |
| Bot Bot | Range | 20 m | +2 m | 20 | 60 m | 9,600 |

**Base upgrade medal totals (stat tracks only; Bot unlock medals excluded):**

| Bot | Track medal sum | Cross-check |
|---|---:|---|
| Golden Bot | **56,100** | Tower Hub overview and dedicated page both report 56,100; MyTower Standard snapshot reports 56,100 |
| Amplify Bot | **54,420** | Tower Hub overview and dedicated page report 54,420 |
| Flame Bot | **46,300** | Tower Hub overview and dedicated page report 46,300 |
| Bot Bot | **44,440** | Tower Hub overview reports 44,440; SDK track caps sum to 44,440; dedicated-page narrative conflicts (see section D) |
| Thunder Bot | **30,600** | Tower Hub overview and dedicated page both report 30,600; MyTower Standard snapshot reports 30,600 |

The shared base medal price sequence in the SDK is 100, 140, 180, 220, 260 … (increments of 40 per purchased level). The cost of a track with n purchased levels is therefore the sum of the first n entries in that sequence; the per-track totals above are calculated from the SDK's actual shared cost array and each stat's own max level. **Do not use the shared 31-entry array length as the max level for every stat.** For example, Flame Cooldown and Range stop at level 15 even though Flame Damage continues to level 30.

**Base Bot unlock costs are separate from upgrade totals.** The sequential unlock slots cost 150, 300, 600, 900 and 1,200 medals (3,150 medals if all five are unlocked in that order). The cost attaches to the next unlock slot, not permanently to a particular named Bot; it must not be added to an individual Bot's track total without knowing unlock order.

**Flame duration exception:** The SDK defines `FLAME_BOT_FIXED_DURATION_SECONDS = 3`. Flame Bot has no medal Duration track and no Duration lab; do not add a fictitious 20→35 s row to Flame Bot.

### B. Bot+ abilities — separate stone unlock and medal upgrade tracks

Bot+ is not part of the base Bot medal total. The SDK catalog defines a one-time **1,250-stone unlock cost for each Bot+ ability**. Tower Hub's Events page says Bot+ becomes available after all five base Bots have been bought. The following medal costs are the sums of the Bot+ cost arrays, not base Bot costs.

| Bot | Bot+ ability | Level 0 | Per level | Max level | Max value | Medal cost to max | One-time unlock |
|---|---|---:|---:|---:|---:|---:|---:|
| Flame Bot | Wildfire | 1.5× | +0.1× | 20 | 3.5× | 11,500 | 1,250 stones |
| Thunder Bot | Titan Shock | 5% | +1 percentage point | 20 | 25% | 11,500 | 1,250 stones |
| Golden Bot | Bonus Cell | 1.25× | +0.05× | 25 | 2.5× | 17,500 | 1,250 stones |
| Amplify Bot | Echoing Shot | 3× | +1× | 9 | 12× | 8,100 | 1,250 stones |
| Bot Bot | Maximum Power | 1.25× | +0.05× | 20 | 2.25× | 11,500 | 1,250 stones |

Most Bot+ tracks use the SDK shared medal sequence 100, 150, 200, 250 …; **Amplify Bot / Echoing Shot is the exception** and uses 100, 300, 500, 700 … (100 + 200 per subsequent level). The SDK catalog's separate Bot+ cost arrays are the basis for the totals above.

Keep these abilities distinct:
- Wildfire is Flame Bot's Enflamed amplification, not the base Flame Damage stat.
- Titan Shock is Thunder Bot+; it is not Thunder's base Linger slow.
- Bonus Cell is an Elite-cell bonus, not Golden Bot's base coin Bonus.
- Echoing Shot is Amplify Bot+; do not substitute it for the base damage Bonus.
- Maximum Power boosts other Bots' Bot+ abilities; it is not the base Bot Bot Bonus multiplier.

### C. Bot research matrix — all ten Bot lab tracks declared by SDK

| Bot | Research | Max level | SDK total adjustment | Tower Hub milestone shown | MyTower evidence in current notes |
|---|---|---:|---:|---|---|
| Flame Bot | Cooldown | 25 | −25 s | T5 W60 | Candidate listed by MyTower Lab EHP; direct lab table not captured in this file |
| Flame Bot | Burn Stack | 5 | +5 (unit not encoded in SDK metadata) | T10 W50 | Direct MyTower table: displayed values 3, 4, 5, 6, 7; 5 levels |
| Thunder Bot | Cooldown | 25 | −25 s | T5 W70 | Candidate listed by MyTower Lab EHP; direct lab table not captured in this file |
| Thunder Bot | Linger Time | 20 | +20 (unit not encoded in SDK metadata) | T10 W60 | Direct MyTower table: displayed values 3.5→13.0; 20 levels |
| Golden Bot | Duration | 20 | +10 s | T10 W50 | Listed by MyTower Lab EHP; no complete direct lab table transcribed here |
| Golden Bot | Cooldown | 25 | −25 s | T5 W80 | Listed by MyTower Lab EHP; no complete direct lab table transcribed here |
| Amplify Bot | Duration | 20 | +10 s | T10 W50 | Listed by MyTower Lab EHP; no complete direct lab table transcribed here |
| Amplify Bot | Cooldown | 25 | −25 s | T5 W90 | Listed by MyTower Lab EHP; no complete direct lab table transcribed here |
| Bot Bot | Duration | 20 | +10 s | T6 W90 | Listed by MyTower Lab EHP; Tower Hub Bot Bot detail page lists this unlock |
| Bot Bot | Cooldown | 25 | −25 s | T6 W90 | Listed by MyTower Lab EHP; Tower Hub Bot Bot detail page lists this unlock |

Research caveats:
1. **Thunder Linger Time is an unresolved representation conflict.** MyTower's lab table shows a 20-level progression from 3.5 to 13.0. Tower Hub's current Thunder detail says +0.5 s per level, +13 s total. The pinned SDK's `maxValue: '+20'` has no unit in the metadata and is not evidence for +20 seconds. Keep all three source statements; do not convert SDK +20 into seconds.
2. **Flame Burn Stack labels differ by representation.** MyTower displays values 3–7; Tower Hub describes each lab level as adding one stack per hit, with a 10-stack cap; SDK stores only `+5` and max level 5. These are not safely interchangeable units. Preserve the exact source label.
3. Tower Hub's general Bot overview says every Bot has a 25-level cooldown lab, while its Tier Guide summarizes four standard Bot cooldown labs and omits Bot Bot. Its dedicated Bot Bot page and the pinned SDK both list Bot Bot Cooldown and Duration. Keep the narrower guide statement separate from the more specific Bot Bot records.
4. Lab milestone unlocks above are Tower Hub page statements, not independently verified game facts. MyTower Lab EHP's appearance of a candidate means it is listed in that objective's path; it does not establish its effect or ranking in other objectives.

The full MyTower cost/time/gem rows for Flame Burn Stack and Thunder Linger Time remain in [Labs.md](Labs.md). Do not duplicate those long tables here or infer the missing Bot lab costs from a different Bot's page.

### D. Bot Bot conflict register — retain both source versions

The Bot Bot detail page is internally inconsistent and differs from the pinned SDK:

| Field | Tower Hub dedicated Bot Bot page (last verified 2026-07-29) | TheTowerSDK 0.14.1 at pinned commit | Tower Hub overview |
|---|---|---|---|
| Base Range | 25 m | 20 m | Not specified |
| Range progression | +2 m × 18 levels → 61 m | +2 m × 20 levels → 60 m | Not specified |
| Bonus progression | Narrative: 30 levels, +0.5; visible rows 1.05, 1.10, 1.15… (+0.05) | 19 levels, +0.05 → 2.00× | 1.05×→2× |
| Duration | 20→35 s, 30 × +0.5 | 20→35 s, 30 × +0.5 | Not specified |
| Cooldown | 120→75 s, 15 × −3 | 120→75 s, 15 × −3 | General overview says 25-level cooldown lab |
| All four base tracks | Page does not provide a consistent total for its stated caps | **44,440 medals** from stat-specific caps | **44,440 medals** |

The SDK's 19-level Bonus (8,740 medals) and 20-level Range (9,600 medals) combine with Duration (20,400) and Cooldown (5,700) to produce exactly 44,440 medals. That agrees with Tower Hub's overview total and overview endpoint. It does **not** erase the dedicated page's older 25 m / 18-level Range and contradictory 30-level / +0.5 Bonus narrative. Keep that older page as a source/version conflict; do not present it as reconciled.

### E. MyTower direct-page coverage — what is and is not complete

| Bot | MyTower base detail page | MyTower Standard numeric coverage in current notes | MyTower Plus numeric table |
|---|---|---|---|
| Golden Bot | Route surfaced and indexed | Initial rows, max limits/totals and selected intermediate checkpoints recorded | NOT EXTRACTED |
| Thunder Bot | Route surfaced and indexed | Initial rows, max limits/totals and selected intermediate checkpoints recorded | NOT EXTRACTED |
| Flame Bot | Candidate route known; direct detail capture inaccessible in prior pass | NOT EXTRACTED | NOT EXTRACTED |
| Amplify Bot | Candidate route known; direct detail capture inaccessible in prior pass | NOT EXTRACTED | NOT EXTRACTED |
| Bot Bot | Candidate route known; direct detail capture inaccessible in prior pass | NOT EXTRACTED | NOT EXTRACTED |

Routes: [Golden](https://mytower.app/bots/Golden%20Bot), [Thunder](https://mytower.app/bots/Thunder%20Bot), [Flame](https://mytower.app/bots/Flame%20Bot), [Amplify](https://mytower.app/bots/Amplify%20Bot), [Bot Bot](https://mytower.app/bots/Bot%20Bot).

This matrix fills the **cross-Bot stat catalogue** using the pinned SDK and Tower Hub. It does not claim that the missing MyTower tables were extracted. In particular, no Plus values have been inferred from base values or from the SDK.

### F. Source and verification boundary

- **TheTowerSDK:** `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`, source `src/data/bots/data.ts` and `src/data/bots/types.ts`. The catalog contains the exact stat ladders, per-stat caps, base and Bot+ cost arrays, unlock costs, and lab metadata. This is version-pinned software/catalog evidence, not proof by itself of live-game behavior.
- **Tower Hub:** five dedicated Bot pages and the all-Bots overview; unofficial community reference. Its current indexed Flame, Amplify and Thunder pages show last verified 2026-11-01; the opened Bot Bot page showed 2026-07-29. The medal strategy and calculator outputs remain account/model-specific community guidance.
- **MyTower:** direct Standard snapshots exist for Golden and Thunder in this document; plus tables and the other three Bot detail tables remain NOT EXTRACTED. MyTower's separate Lab Damage, Lab EHP and Help references are not substitutes for the missing detail tables.
- **Verification status:** none of the community/SDK-only rows in this matrix is promoted to official-game VERIFIED. Preserve each source's version, unit, route and limitations when reusing these values.

**Next Bot-domain priority:** recover the missing MyTower detail tables (Flame, Amplify, Bot Bot, plus Golden/Thunder Plus) from a readable page/rendered capture; until then this matrix is a complete five-Bot cross-source catalog but the MyTower-only page audit remains partial.


---

## User-provided save export — Bot preset snapshot (2026-11-15)

**Source:** uploaded `loricca.json` save export. Raw metadata: `ExportedAt=2026-11-15T15:58:34.115Z`, `VersionNumber=1262`, `DataVersion=32`. `VersionNumber` is retained as the export's raw field; this document does not infer a named game patch from it.

This is account-state evidence (`USER-PROVIDED`), not a MyTower page capture and not a universal Bot-stat table. The save has `CurrentBotPreset=0` and names preset 0 **Farm**, preset 1 **Tourney**. The SDK 0.14.1 save reader maps each raw four-number Bot row from save order `[secondary, range, cooldown, primary]` into display order `[primary, cooldown, secondary, range]`. The decoded values below use that exact mapping; they are upgrade **levels**, not the displayed stat values.

| Bot | Farm preset: unlocked / active | Farm levels in display order | Tourney preset: unlocked / active | Tourney levels in display order | Bot+ level in Tourney |
|---|---|---|---|---|---:|
| Flame Bot | No / No | Damage Reduction 0; Cooldown 0; Damage 0; Range 0 | Yes / No | Damage Reduction 0; Cooldown 0; Damage 0; Range 0 | 0 |
| Thunder Bot | No / No | Duration 0; Cooldown 0; Linger 0; Range 0 | Yes / No | Duration 0; Cooldown 0; Linger 0; Range 1 | 0 |
| Golden Bot | Yes / Yes | Duration 3; Cooldown 11; Bonus 27; Range 20 | Yes / No | Duration 0; Cooldown 0; Bonus 1; Range 0 | 0 |
| Amplify Bot | No / No | Duration 0; Cooldown 0; Bonus 0; Range 0 | Yes / Yes | Duration 13; Cooldown 15; Bonus 5; Range 18 | 9 |
| Bot Bot | No / No | Duration 0; Cooldown 0; Bonus 0; Range 0 | Yes / Yes | Duration 0; Cooldown 0; Bonus 0; Range 0 | 0 |

### Bot cooldown research selected in the same save

These are root-level selected research fields, not per-preset Bot upgrade levels:

| Bot | Save field | Saved selected level |
|---|---|---:|
| Flame Bot | `FlameBotLevelCooldownSelected` | 0 |
| Thunder Bot | `ThunderBotLevelCooldownSelected` | 0 |
| Golden Bot | `GoldenBotLevelCooldownSelected` | 5 |
| Amplify Bot | `AmplifyBotLevelCooldownSelected` | 25 |
| Bot Bot | `BotBotLevelCooldownSelected` | Present in raw export; numeric value intentionally not copied |

**Correction from raw-file reinspection (2026-12-07):** the original note that `BotBotLevelCooldownSelected` was absent was incorrect; the attached raw JSON does contain the field. Its numeric value is intentionally not copied into this repository because Profile.md's privacy boundary says not to copy personal account data into Samantha repository files. Treat the earlier absence statement as superseded.

### Save-data interpretation cautions

- `Levels` and `SelectedLevels` are identical in the five Bot rows inspected. The decoded display-order levels above therefore agree for both arrays in this export.
- The raw `PlusUnlocked` flag is `true` in every Bot preset row, including rows where that Bot's `Unlocked` flag is `false`. This combination is internally surprising; do not use `PlusUnlocked` alone to claim that every Bot+ is actually unlocked.
- The only nonzero Bot+ level in this export is Amplify Bot, Tourney preset, `PlusLevel=9`. Other Bot+ levels are 0; that alone does not prove the ability is unavailable or locked.
- Farm is the selected preset in this save. Golden Bot is the only Bot marked both unlocked and active in Farm. Tourney has all five base Bots marked unlocked; Amplify Bot and Bot Bot are marked active there.
- These rows describe one uploaded account export at one point in time. They do not establish maximum levels, current live-game state after the export date, or general Bot behavior.

### Provenance and reconciliation

- Classification: `USER-PROVIDED` account snapshot, with the save-array interpretation cross-referenced against TheTowerSDK 0.14.1.
- SDK source: `src/save/bots/read.ts` at commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`, specifically `remapBotLevelsFromGameSaveOrder`, `readUserBotDataRow`, and the v28+ per-Bot preset reader.
- SDK types: `src/save/bots/types.ts`, which separates `unlocked`, `active`, `levels`, `selectedLevels`, `plusUnlocked`, and `plusLevel`.
- This account snapshot supplements the five-Bot catalog above. It does not resolve the MyTower detail-page gaps or any Tower Hub / SDK Bot Bot conflicts.


---

## MyTower indexed full Standard tables — complete rows captured (2026-12-05)

The MyTower search index now exposes the complete Standard tables for Golden Bot (levels 0–30) and Thunder Bot (levels 0–20), including per-stat medal cost, cumulative cost, remaining cost and Estimated coverage. The direct page reader still cannot open the app routes; these are full indexed page captures, not a successful interactive page session. The page itself exposes Standard/Plus selection, but the extracted rows below are the Standard view.

**Shared per-track medal cost by purchased level:** level 0 = no purchase; level 1 = 100; level 2 = 140; level 3 = 180; then +40 per next level. Cumulative and remaining costs are per stat track, not shared across all four tracks. A dash means MyTower does not display a value for that stat at that level; it does not mean zero.

### Golden Bot — MyTower Standard, all levels

| Level | Duration | Cooldown | Bonus | Range | Estimated coverage |
|---:|---:|---:|---:|---:|---:|
| 0 | 20.0 s | 120 s | 2.00× | 20 m | 3.0% |
| 1 | 20.5 s | 117 s | 2.20× | 22 m | 5.5% |
| 2 | 21.0 s | 114 s | 2.40× | 24 m | 8.0% |
| 3 | 21.5 s | 111 s | 2.60× | 26 m | 10.6% |
| 4 | 22.0 s | 108 s | 2.80× | 28 m | 13.1% |
| 5 | 22.5 s | 105 s | 3.00× | 30 m | 15.6% |
| 6 | 23.0 s | 102 s | 3.20× | 32 m | 18.1% |
| 7 | 23.5 s | 99 s | 3.40× | 34 m | 20.7% |
| 8 | 24.0 s | 96 s | 3.60× | 36 m | 23.2% |
| 9 | 24.5 s | 93 s | 3.80× | 38 m | 25.7% |
| 10 | 25.0 s | 90 s | 4.00× | 40 m | 28.2% |
| 11 | 25.5 s | 87 s | 4.20× | 42 m | 30.8% |
| 12 | 26.0 s | 84 s | 4.40× | 44 m | 33.3% |
| 13 | 26.5 s | 81 s | 4.60× | 46 m | 35.8% |
| 14 | 27.0 s | 78 s | 4.80× | 48 m | 40.3% |
| 15 | 27.5 s | 75 s | 5.00× | 50 m | 44.9% |
| 16 | 28.0 s | — | 5.20× | 52 m | 49.4% |
| 17 | 28.5 s | — | 5.40× | 54 m | 52.0% |
| 18 | 29.0 s | — | 5.60× | 56 m | 53.8% |
| 19 | 29.5 s | — | 5.80× | 58 m | 56.6% |
| 20 | 30.0 s | — | 6.00× | 60 m | 59.4% |
| 21 | 30.5 s | — | 6.20× | — | — |
| 22 | 31.0 s | — | 6.40× | — | — |
| 23 | 31.5 s | — | 6.60× | — | — |
| 24 | 32.0 s | — | 6.80× | — | — |
| 25 | 32.5 s | — | 7.00× | — | — |
| 26 | 33.0 s | — | 7.20× | — | — |
| 27 | 33.5 s | — | 7.40× | — | — |
| 28 | 34.0 s | — | 7.60× | — | — |
| 29 | 34.5 s | — | 7.80× | — | — |
| 30 | 35.0 s | — | 8.00× | — | — |

| Golden Bot track | Max level | Max value | Track total medals |
|---|---:|---:|---:|
| Duration | 30 | 35.0 s | 20,400 |
| Cooldown | 15 | 75.0 s | 5,700 |
| Bonus | 30 | 8.00× | 20,400 |
| Range | 20 | 60 m | 9,600 |
| **All four tracks** | — | — | **56,100** |

### Thunder Bot — MyTower Standard, all levels

| Level | Duration | Cooldown | Linger | Range | Estimated coverage |
|---:|---:|---:|---:|---:|---:|
| 0 | 5.0 s | 120 s | 20% | 25 m | 9.3% |
| 1 | 5.5 s | 117 s | 23% | 28 m | 13.1% |
| 2 | 6.0 s | 114 s | 26% | 31 m | 16.9% |
| 3 | 6.5 s | 111 s | 29% | 34 m | 20.7% |
| 4 | 7.0 s | 108 s | 32% | 37 m | 24.4% |
| 5 | 7.5 s | 105 s | 35% | 40 m | 28.2% |
| 6 | 8.0 s | 102 s | 38% | 43 m | 32.0% |
| 7 | 8.5 s | 99 s | 41% | 46 m | 35.8% |
| 8 | 9.0 s | 96 s | 44% | 49 m | 42.6% |
| 9 | 9.5 s | 93 s | 47% | 52 m | 49.4% |
| 10 | 10.0 s | 90 s | 50% | 55 m | 52.4% |
| 11 | 10.5 s | 87 s | 53% | 58 m | 56.6% |
| 12 | 11.0 s | 84 s | 56% | 61 m | 60.8% |
| 13 | 11.5 s | 81 s | 59% | 64 m | 65.0% |
| 14 | 12.0 s | 78 s | 62% | 67 m | 69.2% |
| 15 | 12.5 s | 75 s | 65% | 70 m | 73.2% |
| 16 | 13.0 s | — | 68% | — | — |
| 17 | 13.5 s | — | 71% | — | — |
| 18 | 14.0 s | — | 74% | — | — |
| 19 | 14.5 s | — | 77% | — | — |
| 20 | 15.0 s | — | 80% | — | — |

| Thunder Bot track | Max level | Max value | Track total medals |
|---|---:|---:|---:|
| Duration | 20 | 15.0 s | 9,600 |
| Cooldown | 15 | 75.0 s | 5,700 |
| Linger | 20 | 80% | 9,600 |
| Range | 15 | 70 m | 5,700 |
| **All four tracks** | — | — | **30,600** |

**Coverage field note:** the percentage values above are reproduced as MyTower's displayed Estimated coverage. The underlying formula is not disclosed in the captured table. In particular, the non-uniform percentage increments should not be replaced with a linear estimate.

**Sources:** [MyTower Golden Bot Standard table](https://mytower.app/bots/Golden%20Bot) and [MyTower Thunder Bot Standard table](https://mytower.app/bots/Thunder%20Bot). The indexed pages show the Standard/Plus selector; this extraction contains Standard rows only. No Plus values are inferred.

### MyTower extraction status after this pass

| Bot | Standard full table | Plus table | Evidence boundary |
|---|---|---|---|
| Golden Bot | EXTRACTED — all 31 levels | NOT EXTRACTED | MyTower indexed Standard table; Tower Hub and SDK cross-check |
| Thunder Bot | EXTRACTED — all 21 levels | NOT EXTRACTED | MyTower indexed Standard table; Tower Hub and SDK cross-check |
| Flame Bot | NOT EXTRACTED | NOT EXTRACTED | Tower Hub and pinned SDK only for base catalog; MyTower Burn Stack lab is separate evidence |
| Amplify Bot | NOT EXTRACTED | NOT EXTRACTED | Tower Hub and pinned SDK only for base catalog; MyTower Path/Help references are not the detail table |
| Bot Bot | NOT EXTRACTED | NOT EXTRACTED | Tower Hub and pinned SDK only; dedicated Tower Hub page conflict retained |

The cross-source five-Bot stat and Bot+ matrices earlier in this document remain the complete available reference catalogue. The MyTower-only audit is still incomplete for the three missing Standard pages and all five Plus tables. Do not report the MyTower audit as complete until those exact tables are captured.


## MyTower Bot page accessibility recheck — 2026-12-05

A fresh access attempt was made for the three missing detail routes using the available page reader, followed by targeted public-index searches for each route and for Plus-mode table content.

| Candidate MyTower page | Direct page-reader result | Public indexed numeric table found in this pass | Final status |
|---|---|---|---|
| [Flame Bot](https://mytower.app/bots/Flame%20Bot) | Inaccessible; reader returned an access error | No MyTower Bot detail-table result surfaced | NOT ACCESSIBLE TO CURRENT READER; NOT EXTRACTED |
| [Amplify Bot](https://mytower.app/bots/Amplify%20Bot) | Inaccessible; reader returned an access error | No MyTower Bot detail-table result surfaced | NOT ACCESSIBLE TO CURRENT READER; NOT EXTRACTED |
| [Bot Bot](https://mytower.app/bots/Bot%20Bot) | Inaccessible; reader returned an access error | No MyTower Bot detail-table result surfaced | NOT ACCESSIBLE TO CURRENT READER; NOT EXTRACTED |

This result does **not** establish that the routes are absent, deleted, or broken for ordinary users. It establishes only that the current page-reading/search path could not retrieve their Bot tables. Other MyTower pages remain accessible through indexed captures, including the Golden and Thunder Standard tables and the Lab EHP / Lab Damage / Help references.

### Plus-mode accessibility

The indexed Golden and Thunder detail-page captures expose the Standard/Plus selector, but the returned content contains Standard numeric rows only. Targeted searches for Plus-mode numeric rows for Golden, Thunder, Flame, Amplify, and Bot Bot did not surface any MyTower Plus table capture in this pass.

| Bot | Plus selector visible in indexed detail capture | Plus numeric rows retrievable |
|---|---|---|
| Golden Bot | Yes | No — NOT ACCESSIBLE / NOT EXTRACTED |
| Thunder Bot | Yes | No — NOT ACCESSIBLE / NOT EXTRACTED |
| Flame Bot | No usable detail capture | No — NOT ACCESSIBLE / NOT EXTRACTED |
| Amplify Bot | No usable detail capture | No — NOT ACCESSIBLE / NOT EXTRACTED |
| Bot Bot | No usable detail capture | No — NOT ACCESSIBLE / NOT EXTRACTED |

No Plus values, caps, costs, or coverage figures have been estimated from Standard values, TheTowerSDK, or Tower Hub. Those sources remain separately labelled cross-references only.

### Domain audit disposition

- **Cross-source five-Bot catalogue:** documented from Tower Hub and pinned TheTowerSDK 0.14.1; source conflicts and provenance retained.
- **MyTower Standard tables:** fully extracted only for Golden Bot and Thunder Bot.
- **MyTower Standard tables for Flame, Amplify and Bot Bot:** cannot currently be accessed through the available reader; NOT EXTRACTED.
- **MyTower Plus tables for all five Bots:** numeric tables cannot currently be accessed through the available indexed capture; NOT EXTRACTED.
- **No route-existence conclusion:** reader errors are not proof that a route is missing or unavailable to a normal browser session.

**Disposition:** the remaining MyTower-only Bot audit is blocked by source accessibility. Keep these exact gaps visible; do not mark the MyTower table audit complete until readable page captures are available.


## SDK source-structure revalidation — 2026-12-06

The pinned TheTowerSDK 0.14.1 bot source was reopened and structurally checked against this document. It declares exactly five base Bots in `BOT_UPGRADES_DATA`: Flame, Thunder, Golden, Amplify and Bot Bot. Each has four base stat tracks, but individual stat caps differ; the 31-entry shared medal-cost array is only a common lookup ladder and does not mean every stat can be upgraded to level 30.

### Cost and unlock constants in SDK 0.14.1

| Mechanic | SDK value | Interpretation |
|---|---:|---|
| Base Bot unlock sequence | 150 / 300 / 600 / 900 / 1,200 medals | Ordered unlock costs; not the per-stat upgrade ladder |
| Base stat upgrade ladder | 100, 140, 180, 220 … 1,300 medals | Shared sequence through level 30; rows above a stat's own cap are not purchasable |
| Bot+ unlock | 1,250 stones per Bot | Separate unlock currency from base Bot medals |
| Standard Bot+ level cost | 100, 150, 200, 250 … 1,300 medals | Shared ladder for Wildfire, Titan Shock, Bonus Cell and Maximum Power |
| Amplify Bot+ Echoing Shot | 100, 300, 500 … 1,700 medals | Explicit exception; 9 levels, not the standard Bot+ ladder |
| Synchronicity unlock | 1,500 stones | Separate from Bot+ unlocks |
| Synchronicity extra slot costs | 0 / 0 / 1,500 / 1,500 / 1,500 stones | First two slots are included with unlock; total additional slot upgrades for five slots = 4,500 stones |

### Bot+ caps and stat labels

| Bot | Bot+ ability | Max level | Level 0 | Per level | SDK endpoint |
|---|---|---:|---:|---:|---:|
| Flame Bot | Wildfire | 20 | 1.5× | +0.1× | 3.5× |
| Thunder Bot | Titan Shock | 20 | 5% | +1 percentage point | 25% |
| Golden Bot | Bonus Cell | 25 | 1.25× | +0.05× | 2.50× |
| Amplify Bot | Echoing Shot | 9 | 3× | +1× | 12× |
| Bot Bot | Maximum Power | 20 | 1.25× | +0.05× | 2.25× |

SDK constants `BOT_PLUS_MAX_LEVEL_V29` are `[20, 20, 25, 9, 20]` in order Flame, Thunder, Golden, Amplify, Bot Bot. This agrees with the individual Bot+ table already recorded above. It does not provide MyTower Plus-mode numeric page evidence: MyTower's Standard/Plus selector and Bot+ in-game feature are not necessarily the same representation as the MyTower page's Plus selector. Keep the terminology/source context explicit.

### Bot source cautions confirmed

- Flame Bot has no Duration stat in the SDK; the SDK models a fixed 3-second duration. Do not invent a Flame Duration upgrade track.
- SDK's Flame Bot stat named `Damage` has 50× base and +8× per level to 290×; its source comment says this relates to Enflamed amplification duration in practice. Do not relabel it as burn DPS.
- Thunder base Linger is 20% + 3 percentage points per level to 80%; Titan Shock is a separate Bot+ effect from 5% to 25%.
- Bot Bot base Bonus is 1.05× + 0.05× per level to 2.00× at level 19; this is the pinned SDK version and must remain separate from the older Tower Hub dedicated-page narrative conflict.
- The base shared medal ladder contains levels 0–30, but each stat is clamped to its own maximum. Reading array length as an upgrade cap would overstate costs and progression.

### MyTower page capture status remains unchanged

| Capture dimension | MyTower evidence |
|---|---|
| Golden Bot Standard | Complete indexed table |
| Thunder Bot Standard | Complete indexed table |
| Flame Bot Standard | Not extracted |
| Amplify Bot Standard | Not extracted |
| Bot Bot Standard | Not extracted |
| Plus-mode numeric tables | 0/5 extracted |
| Bot+ source reference | SDK and Tower Hub only; not a substitute for MyTower page capture |

The Bot data model and source constants are now revalidated, but the direct MyTower capture backlog is still open.


## SDK mechanics implementation cross-check — pinned 0.14.1 / game fixture v29.0.0 — 2026-12-07

The pinned SDK source was reopened beyond the bot stat catalog. The implementation and its versioned facts fixture expose several additional model rules. These are **SDK implementation claims and regression-test targets**, not independent proof that the live game behaves identically. The tests compare implementation to the SDK's own `facts/v29.0.0` fixtures; passing or existing tests do not turn the fixture into an independent game capture.

### Cooldown, duration and uptime model

| Bot family | SDK model | Caps / caveat |
|---|---|---|
| Flame cooldown | `max(5, max(30, 75 − 3 × purchasedLevel) − cooldownLabLevel)` seconds | Base stat bottoms at 30s; cooldown lab has a 5s floor; Flame duration is fixed at 3s and has no Duration stat/lab |
| Thunder cooldown | `max(50, 120 − 3 × purchasedLevel − cooldownLabLevel)` seconds | Cooldown stat level 0–15; cooldown lab 0–25 |
| Golden / Amplify / Bot Bot cooldown | `max(50, 120 − 3 × purchasedLevel − cooldownLabLevel)` seconds | Same standard cooldown floor and lab cap |
| Thunder duration | `min(15, 5 + 0.5 × purchasedLevel)` seconds | 0–20; no Duration lab in the SDK fixture |
| Golden / Amplify / Bot Bot duration | `20 + 0.5 × purchasedLevel + 0.5 × durationLabLevel` seconds | Purchased duration 0–30; Duration lab 0–20 |
| Flame uptime | `3 / cooldownSeconds` | Uses fixed 3s duration |
| Other Bot uptime | `durationSeconds / cooldownSeconds` | Uses the corresponding duration and cooldown values |

These are SDK formula helpers in `src/mechanics/bots/compute.ts` and `src/mechanics/bots/amplification.ts`, cross-checked against the catalog by `tests/mechanics/bots-match-the-catalog.test.ts`. They are not MyTower's Estimated coverage calculation.

### Bot Bot base amplification model

The SDK's v29.0.0 fixture states that the base Bot Bot Bonus affects only three other base-Bot effects while an enemy is inside Bot Bot range:

- Amplify Bot damage bonus
- Golden Bot coin bonus
- Thunder Bot linger

It explicitly excludes Flame Bot damage reduction. The model is:

`instantaneous effect = base effect × (inside active Bot Bot range ? Bot Bot Bonus : 1)`

For an averaged estimate, the fixture expresses:

`expected effect = base effect × (1 + (Bot Bot Bonus − 1) × P)`

where `P` is the probability/fraction of enemy-instants inside Bot Bot's active radius. The SDK implementation estimates `P` from temporal overlap and a spatial term; it is not simply the bot's own uptime or its raw displayed range. Bot Bot's **Maximum Power** Bot+ is a different effect and must not be folded into this base Bonus calculation.

### Bot+ is not one shared multiplier on each Bot's base stat

The SDK maps Bot+ abilities to separate effect axes based on their descriptions:

| Bot | Bot+ | SDK effect axis / description | Not equivalent to |
|---|---|---|---|
| Flame | Wildfire | Extra damage amplification on enemies hit by Flame Bot | Flame's base Damage Reduction |
| Thunder | Titan Shock | Permanent enemy attack-speed decrease, scaled by enemy mass digit count in the fixture description | Thunder's base Linger slow |
| Golden | Bonus Cells | More Cells from Elites killed in Golden Bot range | Golden's base coin multiplier |
| Amplify | Echoing Shot | Tower Bullets count as multiple bullets; UW projectiles receive one-third of that boost | A flat multiplier on all damage sources |
| Bot Bot | Maximum Power | Boosts other Bots' Bot+ abilities | Bot Bot's base Bonus on the three effects above |

This is why the Bot+ unlock and medal tracks stay separate from the four base stat tracks. The SDK's planner additionally uses player-set weights for off-axis effects (e.g. cells versus coins, survivability versus damage); those weights are modelling choices, not game constants.

### SDK range and coverage model — keep separate from MyTower Estimated coverage

The SDK facts fixture describes the following model:

- Tower factor interpolates from 0.7 to 1.3 as internal tower max-distance moves from 3 to 12 world units (30m to 120m display scale).
- Bot effect radius: `(rangeStat / 10) × towerFactor × 0.5` world units.
- Bot roaming-disc radius: `1.3 × sqrt(towerMaxDistanceWorldUnits)`.
- Instantaneous spatial share of that roam disc: `clamp01((botWorldRadius / botRoamRadius)²)`.

The SDK source explicitly cautions that this last spatial share is **not** the probability that an enemy is in range: enemies are not uniformly distributed over the roam disc, and the Bot Bot must also be active. The full application fraction has temporal and spatial components. Do not substitute this SDK estimate for MyTower's displayed Estimated coverage; MyTower's coverage algorithm remains undisclosed in the captured pages.

The SDK fixture also identifies external range inputs: Singularity Harness adds to the five Range slots; Vault Bot Range is additive; the Vault cooldown-slider unlock permits selected cooldown levels and is not itself a stat multiplier. These remain SDK-side model inputs, not MyTower table observations.

### Source/test coverage and limitations

| SDK source | What it establishes | What it does not establish |
|---|---|---|
| `facts/v29.0.0/bots.json` | Five-bot grouping, 20 stat slots, stat names/caps/curves, Bot+ levels/cost formulas, Synchronicity unlock/slot costs, separate purchased and selected levels | Independent proof of live-game behavior beyond the SDK's versioned fixture provenance |
| `facts/v29.0.0/bot-formulas.json` | Benefit-slot mapping, cooldown/duration lab operations, uptime, Bot Bot amplification targets, range/roam model, Bot+ descriptions and external terms | MyTower's private/internal calculation implementation |
| `tests/data/bots-reference-values.test.ts` | SDK catalog curves and medal ladders are checked against the versioned fixture | Independent external validation; it is a regression test against bundled facts |
| `tests/mechanics/bot-formulas-match-the-game.test.ts` | SDK formula helpers are checked against the bundled formula fixture, including lab-slot mapping, uptime, Bot Bot amplification and geometry | A fresh APK/game capture performed in this documentation pass |
| `src/save/bots/read.ts` | Save reader distinguishes purchased `levels` from `selectedLevels`, remaps save order to display order, reads per-bot cooldown-selected lab keys, and supports three presets | The user's save values as universal bot constants |

### Tower Hub page snapshot date discrepancy

The opened Tower Hub HTML pages for Golden, Amplify, Thunder and Bot Bot currently show **Last verified 2026-07-29**. An earlier indexed capture recorded a later date for several Bot pages (2026-11-01). Preserve these as separate page/index snapshots; the opened HTML date does not overwrite the prior indexed capture. The opened Bot Bot page still has the internally conflicting 30-level / +0.5 Bonus narrative and 25m / 18-level Range, while its visible rows and overview totals align with the pinned SDK's 19-level / +0.05 Bonus and 20-level / 20m-base Range. No winner is selected for the older page conflict.

Sources at the pinned SDK commit:
- [Bot catalog](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/bots/data.ts)
- [Bot mechanics fixture](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/facts/v29.0.0/bot-formulas.json)
- [Bot stat fixture](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/facts/v29.0.0/bots.json)
- [Bot range model](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/mechanics/bots/effective-range.ts)
- [Bot geometry model](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/mechanics/bots/geometry.ts)
- [Bot save reader](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/save/bots/read.ts)
- [Tower Hub Bots overview](https://www.tower-hub.com/wiki/bot) · [Golden](https://www.tower-hub.com/wiki/bot/golden-bot) · [Amplify](https://www.tower-hub.com/wiki/bot/amplify-bot) · [Thunder](https://www.tower-hub.com/wiki/bot/thunder-bot) · [Bot Bot](https://www.tower-hub.com/wiki/bot/bot-bot)


## MyTower Bot direct-route retry — 2026-12-07

A new direct page-open attempt was made for all five MyTower Bot URLs. The current page reader returned an access error for every route; this does not prove the routes are missing or inaccessible in a normal browser session. Previously indexed MyTower content for Golden Bot and Thunder Bot remains valid as indexed table evidence, but this retry did not provide a fresh live page session or new Plus values.

| MyTower route | Direct page-open result | Existing indexed table evidence | Plus numeric rows |
|---|---|---|---|
| Golden Bot | Access error | Standard table remains captured | NOT EXTRACTED |
| Thunder Bot | Access error | Standard table remains captured | NOT EXTRACTED |
| Flame Bot | Access error | No Standard detail table captured | NOT EXTRACTED |
| Amplify Bot | Access error | No Standard detail table captured | NOT EXTRACTED |
| Bot Bot | Access error | No Standard detail table captured | NOT EXTRACTED |

**Capture status remains:** MyTower Standard numeric tables 2/5 (Golden, Thunder); Plus numeric tables 0/5. SDK/Tower Hub data do not fill those MyTower-only gaps.
