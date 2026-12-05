# MyTower.app — Bots

**Source theme:** Bot upgrade tables and Standard/Plus progression  
**Inspection date:** 2026-12-05  
**Coverage:** Golden Bot and Thunder Bot directly inspected; not a complete Bot catalogue.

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

Tower Hub exposes individual pages for all five Bots. The pages are unofficial community references; their displayed verification dates and internal consistency matter. The detail pages inspected here show a last-verified date of 2026-07-29 (the search-indexed Amplify result separately surfaced 2026-11-01). These are Tower Hub records, not MyTower captures or official-game confirmation.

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
