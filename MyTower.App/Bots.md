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

- Other Bot detail routes have not been enumerated.
- Golden Bot and Thunder Bot Plus tables have not been extracted.
- The full level ranges, max values, and cumulative medal totals have not been captured.
- Flame Bot and Amplify Bot detail pages need direct inspection.
- The calculation behind Estimated coverage is not documented by the inspected page output.
