# MyTower.app — Relics (Observed References)

**Inspection date:** 2026-12-05  
**Coverage:** Relic fields and path integrations referenced by inspected pages. No complete Relic catalogue or standalone Relic table was recovered.

## Relic inputs surfaced by path pages

Lab Damage and Lab EHP show Relics + Vault as part of the imported build state. The Lab Damage page's displayed build snapshot includes:
- Tower Damage relics
- Attack Speed relics
- Critical Chance relics
- Crit Factor relics
- Super Crit Chance relics
- Super Crit Mult relics
- Ultimate Damage relics

Lab EHP shows defensive relic/vault inputs such as Tower Health relics and Defense % relics.

These are the relic stat groupings exposed in those path snapshots. They are not an exhaustive list of relics or proof of the complete set of relic effects.

## Direct interaction described in UW Help

The Ultimate Weapons Help page states that Ultimate Damage relics multiply the damage stats of Chain Lightning, Smart Missiles, Death Wave, Inner Land Mines, Poison Swamp, and Spotlight Bonus, in the page's stated stat-application order.

Source: https://mytower.app/help/ultimate-weapons

## Advanced Enemy Stats dependency

Advanced Enemy Stats autofill includes Relics alongside labs, Workshop Enhancements, Vault, and Generator module substats.

Source: https://mytower.app/tools/enemy-stats/advanced

## Limits

- Complete relic names, tiers, bonuses, unlock sources, and upgrade levels have not been enumerated.
- No standalone Relics data page was directly inspected.
- Do not infer individual relic values or the full relic list from the categories shown in the path snapshots.


## Relic catalogue cross-check — Tower Hub vs pinned TheTowerSDK — 2026-12-06

The MyTower pages inspected for this file expose relic *stat groups* as inputs to Path calculations, not a standalone complete relic catalogue. The reference sources provide broader catalogues, but they are not the same snapshot and must not be merged without a version boundary.

### Catalogue size and source-version difference

| Source | Source version/date | Relic count | Coverage / note |
|---|---|---:|---|
| Tower Hub Relics system page | v29.2.1; page last verified 2026-11-27 | 332 | Current reference page states 332 total relics |
| Tower Hub Event Relics page | v29.1.2 | 262 | 50 events and 262 event relics; this is the event-only collection, not all relic sources |
| TheTowerSDK | 0.14.1, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a` | 305 | `RELIC_TEMPLATES` parsed from `src/data/relics/data.ts`; older pinned snapshot |

SDK template composition:
- Unlock/source type: 195 Standard, 71 Premium, 24 Milestone, 9 Tournament, 6 Anniversary.
- Rarity labels in the pinned source: 151 Rare, 135 Epic, 19 `3-Legendary`.
- Total: 305 templates.

**Difference:** Tower Hub's 332 total exceeds the pinned SDK's 305 templates by 27. This is a version/snapshot mismatch until the exact relic IDs are compared against a matching SDK release. Do not fill those 27 entries by assumption, and do not call the SDK list current merely because its data file is complete for that commit.

### Relic acquisition channels

Tower Hub's Relics system page identifies six broad acquisition channels:
1. Tier milestone wave-4500 rewards.
2. Tournament placement.
3. Event completion.
4. Event rerun store purchases.
5. Guild store.
6. Years-of-gameplay / anniversary rewards.

Tower Hub's Event Relics page lists event-specific relics and the medal thresholds. Its current event catalogue is 50 events / 262 event relics as of v29.1.2. The Event page explains that the standard event track uses 350 medals for the first relic and 700 for the second; the premium track adds 550 and 1,100 medal relic thresholds. These are source-described thresholds and should be retained with the relevant event/pass context.

### SDK total-bonus data has an internal conflict

The pinned SDK `src/data/relics/data.ts` contains both:
- `RELIC_TEMPLATES`, used to represent individual relics and their stat bonuses; and
- separately transcribed `RELIC_MISC_TOTALS`, `RELIC_DAMAGE_TOTALS`, `RELIC_DEFENSE_TOTALS`, and `RELIC_UTILITY_TOTALS`.

The same SDK source explicitly warns that the published totals and template sum disagree:
- The comment says the published total Lab Speed row is 71% in the old table; the current literal `RELIC_MISC_TOTALS` in this pinned file records 79%.
- The source comment says summing all Lab Speed entries in `RELIC_TEMPLATES` yields 92%.
- The same comment warns not to reconcile by choosing one, because the totals are manually transcribed and have previously been wrong.

Thus there are at least three distinct values in the source history/comment context (71%, 79%, 92%). The 79% literal is not automatically the correct sum, and the 92% template sum is not automatically proof of the live game total. Preserve the SDK's own warning. The function `computeLabSpeedRelicBonusPercent()` calculates a player's owned Lab Speed relic total from that player's tracked relic map; that is a different question from the maximum catalogue total.

Tower Hub's current Relics page reports cumulative totals for v29.2.1; these must not be assumed to match the older SDK's manually transcribed total tables. Refresh the SDK comparison at a matching commit before using any aggregate relic total in calculations.

### MyTower evidence boundary

The current MyTower Relics notes only establish:
- Attack-side relic input groups shown in Lab Damage Path (Damage, Attack Speed, Critical Chance, Crit Factor, Super Crit Chance/Mult, Ultimate Damage).
- Defensive groups shown in Lab EHP Path (Health and Defense %).
- Ultimate Damage relic participation in UW damage assembly as described by MyTower Help.
- Relic import/autofill as an Advanced Enemy Stats dependency.

They do **not** establish:
- the full list of individual relic names;
- every relic's rarity, effect, source, medal/key/token requirement, or unlock condition;
- the complete aggregate bonus totals;
- all stacking rules by relic stat family.

Do not present Tower Hub or SDK catalogue values as if MyTower itself exposed them.

### Completeness and disposition

| Audit dimension | Status |
|---|---|
| MyTower relic stat groups referenced by inspected pages | Recorded |
| Tower Hub current total catalogue count | 332 recorded (v29.2.1) |
| Tower Hub event catalogue | 50 events / 262 event relics (v29.1.2) |
| SDK pinned individual relic templates | 305 recorded (0.14.1) |
| SDK vs Tower Hub count | 16 order rows now name-matched to SDK; 11 Tower Hub-only rows identified; full 305:332 join still pending |
| SDK aggregate Lab Speed totals | Internal inconsistency explicitly identified |
| MyTower individual relic detail pages | Not captured |
| Full MyTower relic catalogue and stacking table | Incomplete |

**Disposition:** the reference-side Relics comparison now has catalogue counts and a documented SDK internal-total warning. The MyTower-only Relics audit remains partial; no individual relic values or complete catalogue have been inferred from Path input groups.


## Complete pinned SDK relic template catalogue — 0.14.1 — 2026-12-07

The pinned SDK `src/data/relics/data.ts` was parsed at commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. The complete `RELIC_TEMPLATES` array contains **305 records**. This fills the SDK reference catalogue in this file; it does not claim these are all relics in the current game or that MyTower exposed these rows.

SDK source-type counts: Standard 195; Tournament 9; Milestone 24; Anniversary 6; Premium 71.

| SDK template ID | Relic | Bonus type | Value | Rarity | Source type | Event / acquisition label | Requirement |
|---|---|---|---|---|---|---|---|
| 1-Rare-1 | No Spoon | Defense Absolute | 2% | Rare | Into the Matrix | Standard | 350 Medals |
| 1-Rare-2 | Copper Badge | Damage | 3% | Rare | 4th in Copper | Tournament | 4th in Copper |
| 1-Rare-3 | Silver Badge | Coins | 5% | Rare | 4th in Silver | Tournament | 4th in Silver |
| 1-Rare-4 | T:I Flux | Coins | 2% | Rare | T1 W4500 | Milestone | 4500 Waves in T1 |
| 1-Rare-5 | T:II Lumin | Lab Speed | 1.5% | Rare | T2 W4500 | Milestone | 4500 Waves in T2 |
| 1-Rare-6 | T:III Pulse | Crit Factor | 2% | Rare | T3 W4500 | Milestone | 4500 Waves in T3 |
| 1-Rare-7 | T:IV Harmonic | Damage | 2% | Rare | T4 W4500 | Milestone | 4500 Waves in T4 |
| 1-Rare-8 | T:V Ether | Health | 2% | Rare | T5 W4500 | Milestone | 4500 Waves in T5 |
| 1-Rare-9 | 1st Tower Anniversary | Damage | 2% | Rare | 1 Year Played | Anniversary | Play for 1 year |
| 1-Rare-10 | 2nd Tower Anniversary | Crit Factor | 2% | Rare | 2 Years Played | Anniversary | Play for 2 years |
| 1-Rare-11 | 3rd Tower Anniversary | Damage / Meter | 2% | Rare | 3 Years Played | Anniversary | Play for 3 years |
| 1-Rare-12 | 4th Tower Anniversary | Health | 2% | Rare | 4 Years Played | Anniversary | Play for 4 years |
| 1-Rare-13 | 5th Tower Anniversary | Crit Factor | 2% | Rare | 5 Years Played | Anniversary | Play for 5 years |
| 1-Rare-14 | 6th Tower Anniversary | Damage / Meter | 2% | Rare | 6 Years Played | Anniversary | Play for 6 years |
| 1-Rare-15 | Dreamcatcher | Coins | 2% | Rare | Howling Wolf | Standard | 350 Medals |
| 1-Rare-16 | Bacteriophage | Damage | 2% | Rare | Viral Outbreak | Standard | 350 Medals |
| 1-Rare-17 | Ionized Plasma | Defense Absolute | 2% | Rare | Plasma Returns | Standard | 350 Medals |
| 1-Rare-18 | Ancient Tome | Lab Speed | 1.5% | Rare | Sands of Time | Standard | 350 Medals |
| 1-Rare-19 | Tower Latte | Damage / Meter | 2% | Rare | Autumn | Standard | 350 Medals |
| 1-Rare-20 | Spooky Bat | Crit Factor | 2% | Rare | Halloween | Standard | 350 Medals |
| 1-Rare-21 | Cherry | Defense Absolute | 2% | Rare | Cherry Blossom | Standard | 350 Medals |
| 1-Rare-22 | Game Joystick | Damage | 2% | Rare | Retro Arcade | Standard | 350 Medals |
| 1-Rare-23 | Honey Drop | Damage | 2% | Rare | Honey (2) | Standard | 350 Medals |
| 1-Rare-24 | Firework | Health | 2% | Rare | New Year | Standard | 350 Medals |
| 1-Rare-25 | Aurora Vortex | Health | 2% | Rare | Aurora (2) | Standard | 350 Medals |
| 1-Rare-26 | Dark Sight | Damage / Meter | 2% | Rare | Dark Strands | Standard | 350 Medals |
| 1-Rare-27 | Palm Tree | Lab Speed | 2% | Rare | Retrowave (2) | Standard | 350 Medals |
| 1-Rare-28 | Submarine | Crit Factor | 2% | Rare | Deep Blue Sea | Standard | 350 Medals |
| 1-Rare-29 | Alien Head | Coins | 2% | Rare | Aliens | Standard | 350 Medals |
| 1-Rare-30 | Warp Gate | Coins | 2% | Rare | Faster Than Light | Standard | 350 Medals |
| 1-Rare-31 | Barnacle | Health | 2% | Rare | Ocean Night | Standard | 350 Medals |
| 1-Rare-32 | Pizza | Damage | 2% | Rare | Invaders | Standard | 350 Medals |
| 1-Rare-33 | Refraction Array | Coins | 2% | Rare | Prismatic Lines | Standard | 350 Medals |
| 1-Rare-34 | Hook | Damage / Meter | 2% | Rare | Sunset Fishing | Standard | 350 Medals |
| 1-Rare-35 | Cobweb | Health | 2% | Rare | Cobweb | Standard | 350 Medals |
| 1-Rare-36 | Gale Winds | Coins | 2% | Rare | Eye of the Storm | Standard | 350 Medals |
| 1-Rare-37 | Clip Ons | Crit Factor | 2% | Rare | Into the Matrix (2) | Standard | 350 Medals |
| 1-Rare-38 | Rain Jacket | Health | 2% | Rare | Storm | Standard | 350 Medals |
| 1-Rare-39 | Rabies | Lab Speed | 2% | Rare | Viral Outbreak (2) | Standard | 350 Medals |
| 1-Rare-40 | Comet | Damage | 2% | Rare | Interstellar | Standard | 350 Medals |
| 1-Rare-42 | Anubis | Coins | 2% | Rare | Sands of Time (2) | Standard | 350 Medals |
| 1-Rare-43 | Lava Flow | Health | 2% | Rare | Volcano | Standard | 350 Medals |
| 1-Rare-44 | Abduction Room | Health | 2% | Rare | Abduction | Standard | 350 Medals |
| 1-Rare-45 | Acorn | Damage / Meter | 2% | Rare | Autumn | Standard | 350 Medals |
| 1-Rare-46 | Cauldron | Lab Speed | 2% | Rare | Halloween (2) | Standard | 350 Medals |
| 1-Rare-47 | Icicle | Damage | 2% | Rare | Snowstorm | Standard | 350 Medals |
| 1-Rare-48 | Koi Fish | Lab Speed | 2% | Rare | Cherry Blossom (2) | Standard | 350 Medals |
| 1-Rare-49 | Tea Ceremony | Health | 2% | Rare | Cherry Blossom (2) | Standard | 200 Medals |
| 1-Rare-50 | Lunar Cat Paw | Crit Chance | 1% | Rare | Meowy Night | Standard | 350 Medals |
| 1-Rare-51 | Confetti Ball | Free Attack Upgrade | 1% | Rare | New Year (2) | Standard | 350 Medals |
| 1-Rare-52 | Summit Starlight | Lab Speed | 2% | Rare | Howling Wolf (2) | Standard | 350 Medals |
| 1-Rare-53 | Falling Apple | Free Defense Upgrade | 1% | Rare | Gravity | Standard | 350 Medals |
| 1-Rare-54 | Power Glove | Damage | 2% | Rare | Retro Arcade (2) | Standard | 350 Medals |
| 1-Rare-55 | Coral Crown | Health Regen | 2% | Rare | Deep Blue Sea (2) | Standard | 350 Medals |
| 1-Rare-56 | Temporal Rift | Cash | 2% | Rare | What Time Is It? | Standard | 350 Medals |
| 1-Rare-57 | Hourglass | Coins | 2% | Rare | What Time Is It? | Premium | 550 Medals |
| 1-Rare-58 | Throne | Health | 2% | Rare | Guild Season 1 | Standard | 75 Tokens |
| 1-Rare-59 | Haunted Mirror | Wall Rebuild | 2s | Rare | Dark Strands (2) | Standard | 350 Medals |
| 1-Rare-60 | Whispering Web | Free Defense Upgrade | 1% | Rare | Dark Strands (2) | Premium | 550 Medals |
| 1-Rare-61 | Pulsar Core | Recovery Amount | 2% | Rare | Faster Than Light (2) | Standard | 350 Medals |
| 1-Rare-62 | Quantum Drive | Bot Range | 1m | Rare | Faster Than Light (2) | Premium | 550 Medals |
| 1-Rare-63 | Bloom Burst | Cash | 2% | Rare | Easter | Standard | 350 Medals |
| 1-Rare-64 | Mystic Bunny | Coins | 2% | Rare | Easter | Premium | 550 Medals |
| 1-Rare-65 | Fancy Wires | Health Regen | 2% | Rare | Guild Season 2 | Standard | 75 Tokens |
| 1-Rare-66 | Infinite Ruler | Free Utility Upgrade | 1% | Rare | Pi | Standard | 350 Medals |
| 1-Rare-67 | Pi Seal | Lab Speed | 2% | Rare | Pi | Premium | 550 Medals |
| 1-Rare-68 | UFO Beam | Knockback Force | 2% | Rare | Invaders (2) | Standard | 350 Medals |
| 1-Rare-69 | Abduction Signal | Crit Factor | 2% | Rare | Invaders (2) | Premium | 550 Medals |
| 1-Rare-70 | Honey Jar | Attack Speed | 1% | Rare | Honey (3) | Standard | 350 Medals |
| 1-Rare-71 | Heavenly Sweet | Health | 2% | Rare | Honey (3) | Premium | 550 Medals |
| 1-Rare-72 | Duck | Ultimate Damage | 2% | Rare | Koi Pond | Standard | 350 Medals |
| 1-Rare-73 | Grass | Free Defense Upgrade | 1% | Rare | Koi Pond | Premium | 550 Medals |
| 1-Rare-75 | Plasma Globe | Bot Range | 1m | Rare | Plasma Returns (2) | Standard | 350 Medals |
| 1-Rare-76 | Plasma Vortex | Damage | 2% | Rare | Plasma Returns (2) | Premium | 550 Medals |
| 1-Rare-77 | Floppy Disc | Free Utility Upgrade | 1% | Rare | Retrowave (3) | Standard | 350 Medals |
| 1-Rare-78 | Magic Cube | Crit Factor | 2% | Rare | Retrowave (3) | Premium | 550 Medals |
| 1-Rare-79 | Safe Path | Damage | 2% | Rare | Camping | Standard | 350 Medals |
| 1-Rare-80 | Shining Light | Crit Chance | 1% | Rare | Camping | Premium | 550 Medals |
| 1-Rare-81 | Fisherman Set | Defense Absolute | 2% | Rare | Sunset Fishing (2) | Standard | 350 Medals |
| 1-Rare-82 | Sunset Boat | Attack Speed | 1% | Rare | Sunset Fishing (2) | Premium | 550 Medals |
| 1-Rare-83 | World Domination | Health | 2% | Rare | Guild Season 4 | Standard | 75 Tokens |
| 1-Rare-84 | Model Training | Orb Speed | 2% | Rare | Into the Matrix (3) | Standard | 350 Medals |
| 1-Rare-85 | Gnosis | Free Defense Upgrade | 1% | Rare | Into the Matrix (3) | Premium | 550 Medals |
| 1-Rare-86 | Rlyeh | Free Attack Upgrade | 1% | Rare | Cthulhu | Standard | 350 Medals |
| 1-Rare-87 | Madness Induced | Crit Factor | 2% | Rare | Cthulhu | Premium | 550 Medals |
| 1-Rare-90 | Brunch | Knockback Force | 2% | Rare | Autumn (2) | Standard | 350 Medals |
| 1-Rare-91 | Dry Leaves | Free Attack Upgrade | 1% | Rare | Autumn (2) | Premium | 550 Medals |
| 1-Rare-92 | Blood Monster | Defense % | 1% | Rare | Guild Season 5 | Standard | 75 Tokens |
| 1-Rare-93 | VR | Thorns | 1% | Rare | Cyberpunk | Standard | 350 Medals |
| 1-Rare-94 | Holographic Ads | Lab Speed | 2% | Rare | Cyberpunk | Premium | 550 Medals |
| 1-Rare-95 | Good Hunting | Cash | 2% | Rare | Cobweb (2) | Standard | 350 Medals |
| 1-Rare-96 | Spider Vision | Orb Speed | 2% | Rare | Cobweb (2) | Premium | 550 Medals |
| 1-Rare-97 | Pinball | Defense Absolute | 2% | Rare | Retro Arcade (3) | Standard | 350 Medals |
| 1-Rare-98 | To Infinity | Health Regen | 2% | Rare | Retro Arcade (3) | Premium | 550 Medals |
| 1-Rare-101 | Star Path | Free Attack Upgrade | 2% | Rare | Guild Season 6 | Standard | 75 Tokens |
| 1-Rare-102 | Snow Globe | Recovery Amount | 2% | Rare | Snowstorm (2) | Standard | 350 Medals |
| 1-Rare-103 | Winter Gloves | Thorns | 1% | Rare | Snowstorm (2) | Premium | 550 Medals |
| 1-Rare-104 | Party Popper | Free Attack Upgrade | 1% | Rare | New Year (3) | Standard | 350 Medals |
| 1-Rare-105 | Champagne | Attack Speed | 1% | Rare | New Year (3) | Premium | 550 Medals |
| 1-Rare-106 | Happiness Balloons | Defense Absolute | 2% | Rare | Amusement Park | Standard | 350 Medals |
| 1-Rare-107 | Delicious Food | Cash | 2% | Rare | Amusement Park | Premium | 550 Medals |
| 1-Rare-109 | Solar Flare | Crit Chance | 1% | Rare | Aurora (3) | Premium | 550 Medals |
| 1-Rare-110 | Elemental Explosion | Rend Armor Mult | 2% | Rare | Guild Season 7 | Standard | 75 Tokens |
| 1-Rare-111 | Sudden Attack | Health Regen | 2% | Rare | Aliens (3) | Standard | 350 Medals |
| 1-Rare-112 | Alien Experiment | Bot Range | 1m | Rare | Aliens (3) | Premium | 550 Medals |
| 2-Epic-1 | Red Pill | Health | 5% | Epic | Into the Matrix | Standard | 700 Medals |
| 2-Epic-2 | Gold Badge | Crit Factor | 5% | Epic | 4th in Gold | Tournament | 4th in Gold |
| 2-Epic-3 | Platinum Badge | Lab Speed | 4% | Epic | 4th in Platinum | Tournament | 4th in Platinum |
| 2-Epic-4 | T:VI Nova | Defense Absolute | 5% | Epic | T6 W4500 | Milestone | 4500 Waves in T6 |
| 2-Epic-5 | T:VII Aether | Coins | 5% | Epic | T7 W4500 | Milestone | 4500 Waves in T7 |
| 2-Epic-6 | T:VIII Graviton | Damage / Meter | 5% | Epic | T8 W4500 | Milestone | 4500 Waves in T8 |
| 2-Epic-7 | T:IX Fusion | Health | 5% | Epic | T9 W4500 | Milestone | 4500 Waves in T9 |
| 2-Epic-8 | T:X Plasma | Damage / Meter | 5% | Epic | T10 W4500 | Milestone | 4500 Waves in T10 |
| 2-Epic-9 | Spirit Wolf | Crit Factor | 5% | Epic | Howling Wolf | Standard | 700 Medals |
| 2-Epic-10 | Neuron | Health | 5% | Epic | Viral Outbreak | Standard | 700 Medals |
| 2-Epic-11 | Plasma Arc | Lab Speed | 4% | Epic | Plasma Returns | Standard | 700 Medals |
| 2-Epic-12 | Space Sundial | Damage | 5% | Epic | Sands of Time | Standard | 700 Medals |
| 2-Epic-13 | Pumpkin | Lab Speed | 4% | Epic | Autumn | Standard | 700 Medals |
| 2-Epic-14 | Man Skull | Health | 5% | Epic | Halloween | Standard | 700 Medals |
| 2-Epic-15 | Sakura Lantern | Coins | 5% | Epic | Cherry Blossom | Standard | 700 Medals |
| 2-Epic-16 | Controller | Crit Factor | 5% | Epic | Retro Arcade | Standard | 700 Medals |
| 2-Epic-17 | Stinger | Crit Factor | 5% | Epic | Honey (2) | Standard | 700 Medals |
| 2-Epic-18 | Cheers | Defense Absolute | 5% | Epic | New Year | Standard | 700 Medals |
| 2-Epic-19 | Contained Ions | Defense Absolute | 5% | Epic | Aurora (2) | Standard | 700 Medals |
| 2-Epic-20 | Creepy Smile | Damage | 5% | Epic | Dark Strands | Standard | 700 Medals |
| 2-Epic-21 | Pixel Cube Heart | Health | 5% | Epic | Retrowave (2) | Standard | 700 Medals |
| 2-Epic-22 | The Kraken | Defense Absolute | 5% | Epic | Deep Blue Sea | Standard | 700 Medals |
| 2-Epic-23 | Alien Warp Drive | Damage / Meter | 5% | Epic | Aliens | Standard | 700 Medals |
| 2-Epic-24 | Star Ship | Lab Speed | 4% | Epic | Faster Than Light | Standard | 700 Medals |
| 2-Epic-25 | Wave | Crit Factor | 5% | Epic | Ocean Night | Standard | 700 Medals |
| 2-Epic-26 | Illuminati | Defense Absolute | 5% | Epic | Invaders | Standard | 700 Medals |
| 2-Epic-27 | Prismatic Shard | Damage / Meter | 5% | Epic | Prismatic Lines | Standard | 700 Medals |
| 2-Epic-28 | Fish | Defense Absolute | 5% | Epic | Sunset Fishing | Standard | 700 Medals |
| 2-Epic-29 | The Fly | Defense Absolute | 5% | Epic | Cobweb | Standard | 700 Medals |
| 2-Epic-30 | Flying House | Damage | 5% | Epic | Eye of the Storm | Standard | 700 Medals |
| 2-Epic-31 | Code Stream | Damage | 5% | Epic | Into the Matrix (2) | Standard | 700 Medals |
| 2-Epic-32 | Cloud Lightning | Crit Factor | 5% | Epic | Storm | Standard | 700 Medals |
| 2-Epic-33 | Outbreak | Defense Absolute | 5% | Epic | Viral Outbreak (2) | Standard | 700 Medals |
| 2-Epic-34 | Planetary Rings | Crit Factor | 5% | Epic | Interstellar | Standard | 700 Medals |
| 2-Epic-36 | Sphinx | Damage | 5% | Epic | Sands of Time (2) | Standard | 700 Medals |
| 2-Epic-37 | Ash Cloud | Defense Absolute | 5% | Epic | Volcano | Standard | 700 Medals |
| 2-Epic-38 | Crop Circle | Crit Factor | 5% | Epic | Abduction | Standard | 700 Medals |
| 2-Epic-39 | Scarf | Defense Absolute | 5% | Epic | Autumn | Standard | 700 Medals |
| 2-Epic-40 | Witch Hat | Damage | 5% | Epic | Halloween (2) | Standard | 700 Medals |
| 2-Epic-41 | Sleigh Bell | Health | 5% | Epic | Snowstorm | Standard | 700 Medals |
| 2-Epic-42 | Bonsai Tree | Coins | 5% | Epic | Cherry Blossom (2) | Standard | 700 Medals |
| 2-Epic-43 | Kimono | Coins | 5% | Epic | Cherry Blossom (2) | Standard | 500 Medals |
| 2-Epic-44 | Pet Cat | Attack Speed | 2% | Epic | Meowy Night | Standard | 700 Medals |
| 2-Epic-45 | Party Mask | Ultimate Damage | 5% | Epic | New Year (2) | Standard | 700 Medals |
| 2-Epic-46 | Mountain Goat | Health | 5% | Epic | Howling Wolf (2) | Standard | 700 Medals |
| 2-Epic-47 | 3 Body Solution | Super Critical Chance | 2% | Epic | Gravity | Standard | 700 Medals |
| 2-Epic-48 | Arcade Token | Bot Range | 2m | Epic | Retro Arcade (2) | Standard | 700 Medals |
| 2-Epic-49 | Angler Fish | Thorns | 2% | Epic | Deep Blue Sea (2) | Standard | 700 Medals |
| 2-Epic-50 | Dream Clock | Orb Speed | 5% | Epic | What Time Is It? | Standard | 700 Medals |
| 2-Epic-51 | Time Compass | Attack Speed | 2% | Epic | What Time Is It? | Premium | 1100 Medals |
| 2-Epic-52 | Crown | Crit Factor | 5% | Epic | Guild Season 1 | Standard | 150 Tokens |
| 2-Epic-53 | Shadow Puppet | Super Crit Mult | 5% | Epic | Dark Strands (2) | Standard | 700 Medals |
| 2-Epic-54 | Cursed Candle | Super Critical Chance | 2% | Epic | Dark Strands (2) | Premium | 1100 Medals |
| 2-Epic-55 | Light Speedometer | Enemy Attack Level Skip | 2% | Epic | Faster Than Light (2) | Standard | 700 Medals |
| 2-Epic-56 | Photon Blade | Damage | 5% | Epic | Faster Than Light (2) | Premium | 1100 Medals |
| 2-Epic-57 | Candy Core | Damage | 5% | Epic | Easter | Standard | 700 Medals |
| 2-Epic-58 | Magic Egg | Free Attack Upgrade | 2% | Epic | Easter | Premium | 1100 Medals |
| 2-Epic-59 | Mech Head | Bot Range | 2m | Epic | Guild Season 2 | Standard | 150 Tokens |
| 2-Epic-60 | Do While True | Orb Speed | 5% | Epic | Pi | Standard | 700 Medals |
| 2-Epic-61 | Psychohistorian Brain | Super Critical Chance | 2% | Epic | Pi | Premium | 1100 Medals |
| 2-Epic-62 | Alien Egg | Enemy Health Level Skip | 2% | Epic | Invaders (2) | Standard | 700 Medals |
| 2-Epic-63 | Monolith | Ultimate Damage | 5% | Epic | Invaders (2) | Premium | 1100 Medals |
| 2-Epic-64 | Honey Society | Knockback Force | 5% | Epic | Honey (3) | Standard | 700 Medals |
| 2-Epic-65 | The Queen | Coins | 5% | Epic | Honey (3) | Premium | 1100 Medals |
| 2-Epic-66 | Wind | Damage / Meter | 5% | Epic | Koi Pond | Standard | 700 Medals |
| 2-Epic-67 | Lilies | Recovery Amount | 5% | Epic | Koi Pond | Premium | 1100 Medals |
| 2-Epic-68 | Night Life | Attack Speed | 2% | Epic | Guild Season 3 | Standard | 150 Tokens |
| 2-Epic-69 | Plasma Cell | Crit Chance | 2% | Epic | Plasma Returns (2) | Standard | 700 Medals |
| 2-Epic-70 | Plasma Chamber | Health | 5% | Epic | Plasma Returns (2) | Premium | 1100 Medals |
| 2-Epic-71 | Retro Camera | Health Regen | 5% | Epic | Retrowave (3) | Standard | 700 Medals |
| 2-Epic-72 | Night City | Cash | 5% | Epic | Retrowave (3) | Premium | 1100 Medals |
| 2-Epic-73 | Eternal Quest | Health | 5% | Epic | Camping | Standard | 700 Medals |
| 2-Epic-75 | Good Catch | Thorns | 2% | Epic | Sunset Fishing (2) | Standard | 700 Medals |
| 2-Epic-76 | River Of Plenty | Coins | 5% | Epic | Sunset Fishing (2) | Premium | 1100 Medals |
| 2-Epic-77 | Brave Heroes | Crit Factor | 5% | Epic | Guild Season 4 | Standard | 150 Tokens |
| 2-Epic-78 | Tower Agent | Damage / Meter | 5% | Epic | Into the Matrix (3) | Standard | 700 Medals |
| 2-Epic-79 | Fake Reality | Ultimate Damage | 5% | Epic | Into the Matrix (3) | Premium | 1100 Medals |
| 2-Epic-80 | Cosmic Freedom | Health Regen | 5% | Epic | Cthulhu | Standard | 700 Medals |
| 2-Epic-81 | Omniscience | Cash | 5% | Epic | Cthulhu | Premium | 1100 Medals |
| 2-Epic-84 | Glowing Mushrooms | Thorns | 2% | Epic | Autumn (2) | Standard | 700 Medals |
| 2-Epic-85 | Warm Clothes | Lab Speed | 4% | Epic | Autumn (2) | Premium | 1100 Medals |
| 2-Epic-86 | Glimpse of Despair | Crit Factor | 5% | Epic | Guild Season 5 | Standard | 150 Tokens |
| 2-Epic-87 | Tech Weapon | Recovery Amount | 5% | Epic | Cyberpunk | Standard | 700 Medals |
| 2-Epic-88 | Cybernetics | Crit Chance | 2% | Epic | Cyberpunk | Premium | 1100 Medals |
| 2-Epic-89 | Spider Poison | Ultimate Damage | 5% | Epic | Cobweb (3) | Standard | 700 Medals |
| 2-Epic-90 | Spider Forest | Crit Factor | 5% | Epic | Cobweb (3) | Premium | 1100 Medals |
| 2-Epic-92 | Enemies | Coins | 5% | Epic | Retro Arcade (3) | Premium | 1100 Medals |
| 2-Epic-93 | Crystals Bag | Knockback Force | 5% | Epic | Crystal Cave | Standard | 700 Medals |
| 2-Epic-94 | Full Minecart | Bot Range | 2m | Epic | Crystal Cave | Premium | 1100 Medals |
| 2-Epic-95 | Star Planet | Health Regen | 5% | Epic | Guild Season 6 | Standard | 150 Tokens |
| 2-Epic-96 | Snowflake | Damage / Meter | 5% | Epic | Snowstorm (2) | Standard | 700 Medals |
| 2-Epic-97 | Christmas Wreath | Damage | 5% | Epic | Snowstorm (2) | Premium | 1100 Medals |
| 2-Epic-98 | Firework Rocket | Free Utility Upgrade | 2% | Epic | New Year (3) | Standard | 700 Medals |
| 2-Epic-99 | Gift Box | Lab Speed | 4% | Epic | New Year (3) | Premium | 1100 Medals |
| 2-Epic-100 | Amazing Prizes | Thorns | 2% | Epic | Amusement Park | Standard | 700 Medals |
| 2-Epic-101 | Carousel Of Joy | Coins | 5% | Epic | Amusement Park | Premium | 1100 Medals |
| 2-Epic-102 | Northern Mountains | Defense % | 2% | Epic | Aurora (3) | Standard | 700 Medals |
| 2-Epic-103 | Cosmic Impact | Orb Speed | 5% | Epic | Amusement Park | Premium | 1100 Medals |
| 2-Epic-104 | Quasar | Health | 5% | Epic | Guild Season 7 | Standard | 150 Tokens |
| 2-Epic-105 | Crop Circles | Knockback Force | 5% | Epic | Aliens (3) | Standard | 700 medals |
| 2-Epic-106 | Alien Implants | Ultimate Damage | 5% | Epic | Aliens (3) | Premium | 1100 Medals |
| 3-Legendary-1 | Champion Badge | Damage / Meter | 10% | 3-Legendary | 4th  in Champion | Tournament | 4th  in Champion |
| 3-Legendary-2 | Tower Master | Health | 10% | 3-Legendary | 4th  in Legend | Tournament | 4th  in Legend |
| 3-Legendary-3 | T:XI Resonance | Defense Absolute | 10% | 3-Legendary | T11 W4500 | Milestone | 4500 Waves in T11 |
| 3-Legendary-4 | T:XII Chrono | Lab Speed | 10% | 3-Legendary | T12 W4500 | Milestone | 4500 Waves in T12 |
| 3-Legendary-5 | T:XIII Hyper | Coins | 10% | 3-Legendary | T13 W4500 | Milestone | 4500 Waves in T13 |
| 3-Legendary-6 | T:XIV Arcane | Damage | 10% | 3-Legendary | T14 W4500 | Milestone | 4500 Waves in T14 |
| 3-Legendary-7 | T:XV Celestial | Crit Factor | 10% | 3-Legendary | T15 W4500 | Milestone | 4500 Waves in T15 |
| 3-Legendary-8 | T:XVI Quantum | Health | 10% | 3-Legendary | T16 W4500 | Milestone | 4500 Waves in T16 |
| 3-Legendary-9 | T:XVII Nebula | Damage / Meter | 10% | 3-Legendary | T17 W4500 | Milestone | 4500 Waves in T17 |
| 3-Legendary-10 | T:XVIII Singularity | Lab Speed | 10% | 3-Legendary | T18 W4500 | Milestone | 4500 Waves in T18 |
| 3-Legendary-11 | T:XIX Atomic | Damage | 10% | 3-Legendary | T19 W4500 | Milestone | 4500 Waves in T19 |
| 3-Legendary-12 | T:XX Cyber | Ultimate Damage | 8% | 3-Legendary | T20 W4500 | Milestone | 4500 Waves in T20 |
| 3-Legendary-13 | T:XXI Eclipse | Lab Speed | 10% | 3-Legendary | T21 W4500 | Milestone | 4500 Waves in T21 |
| 3-Legendary-14 | Legend Badge | Crit Factor | 10% | 3-Legendary | 1st in Legends | Tournament | Win Legend |
| 1-Rare-113 | Mining Drone | Free Attack Upgrade | 1% | Rare | Interstellar | Standard | 350 medals during the Interstellar event |
| 1-Rare-114 | Meteor Impact | Damage / Meter | 5% | Epic | Interstellar | Standard | 700 medals during the Interstellar event |
| 1-Rare-115 | Precious Minerals | Crit Factor | 2% | Rare | Interstellar | Premium | 550 medals during the Interstellar event |
| 1-Rare-116 | Asteroid Belt | Health Regen | 5% | Epic | Interstellar | Premium | 1100 medals during the Interstellar event |
| 1-Rare-117 | Prismatic Star | Recovery Amount | 2% | Rare | Faster Than Light | Standard | 350 medals during the Faster Than Light event |
| 1-Rare-118 | Rainbow | Knockback Force | 5% | Epic | Faster Than Light | Standard | 700 medals during the Faster Than Light event |
| 1-Rare-119 | Light Spectrum | Thorns | 1% | Rare | Faster Than Light | Premium | 550 medals during the Faster Than Light event |
| 1-Rare-120 | Light Scattering | Attack Speed | 2% | Epic | Faster Than Light | Premium | 1100 medals during the Faster Than Light event |
| 1-Rare-121 | Flying Object | Free Utility Upgrade | 1% | Rare | Gravity | Standard | 350 medals during the Gravity event |
| 1-Rare-122 | Space Nebula | Free Defense Upgrade | 2% | Epic | Gravity | Standard | 700 medals during the Gravity event |
| 1-Rare-123 | Binary System | Orb Speed | 2% | Rare | Gravity | Premium | 550 medals during the Gravity event |
| 1-Rare-124 | Rogue Planet | Crit Chance | 2% | Epic | Gravity | Premium | 1100 medals during the Gravity event |
| 1-Rare-125 | Ancient Footprint | Health | 2% | Rare | Sands of Time | Standard | 350 medals during the Sands of Time event |
| 1-Rare-127 | Spiral Nautilus | Free Attack Upgrade | 1% | Rare | Sands of Time | Premium | 550 medals during the Sands of Time event |
| 1-Rare-129 | Ancient Art | Cash | 2% | Rare | Cthulhu | Standard | 350 medals during the Cthulhu event |
| 1-Rare-130 | Ancient Knowledge | Crit Chance | 2% | Epic | Cthulhu | Standard | 700 medals during the Cthulhu event |
| 1-Rare-131 | Ancient Writing | Attack Speed | 1% | Rare | Cthulhu | Premium | 550 medals during the Cthulhu event |
| 1-Rare-132 | Grand Pyramid | Ultimate Damage | 5% | Epic | Cthulhu | Premium | 1100 medals during the Cthulhu event |
| 1-Rare-133 | Starlight Yarn | Defense Absolute | 2% | Rare | Purchased from the Season 10 Guild Store | Standard | Purchased from the Season 10 Guild Store |
| 1-Rare-134 | Galactic Beverage | Crit Factor | 5% | Rare | Purchased from the Season 10 Guild Store | Standard | Purchased from the Season 10 Guild Store |
| 1-Rare-135 | Cat Tome | Health Regen | 2% | Rare | Meowy Night | Standard | 350 medals during the Meowy Night event |
| 1-Rare-136 | Celestial Fishbones | Coins | 5% | Epic | Meowy Night | Standard | 700 medals during the Meowy Night event |
| 3-Legendary-15 | T:XXII Vortex | Health | 10% | 3-Legendary | T22 W4500 | Milestone | Tier 22 W4500 |
| 3-Legendary-16 | T:XXIII Stellar | Coins | 10% | 3-Legendary | T23 W4500 | Milestone | Tier 23 W4500 |
| 3-Legendary-17 | T:XXIV Cosmic | Damage | 10% | 3-Legendary | T24 W4500 | Milestone | Tier 24 W4500 |
| 1-Rare-137 | Manta Ray | Attack Speed | 1% | Rare | Ocean Night | Standard | 350 medals during the Ocean Night event |
| 1-Rare-138 | Pearl Shell | Free Attack Upgrade | 2% | Epic | Ocean Night | Standard | 700 medals during the Ocean Night event |
| 3-Legendary-18 | Mythic Badge | Health | 10% | 3-Legendary | Mythic Tournament | Tournament | Win the Mythic Tournament |
| 3-Legendary-19 | Mythic Tower | Damage | 10% | 3-Legendary | Mythic Tournament | Tournament | Finish top {0} in the Mythic Tournament |
| 1-Rare-v29-307 | Magic Elixir | Recovery Amount | 2% | Rare | Season 11 Guild Store | Standard | Purchased from the Season 11 Guild Store |
| 2-Epic-v29-308 | Elder Staff | Cash | 5% | Epic | Season 11 Guild Store | Standard | Purchased from the Season 11 Guild Store |
| 1-Rare-v29-309 | Automated Pen | Free Defense Upgrade | 1% | Rare | Steampunk | Standard | Earn 350 medals during the Steampunk event |
| 2-Epic-v29-310 | Gear Heart | Damage / Meter | 5% | Epic | Steampunk | Standard | Earn 700 medals during the Steampunk event |
| 1-Rare-v29-311 | Gadget Glasses | Health | 2% | Rare | Steampunk | Standard | Earn 550 medals during the Steampunk event |
| 2-Epic-v29-312 | Fantasy Zeppelin | Crit Factor | 5% | Epic | Steampunk | Standard | Earn 1100 medals during the Steampunk event |
| 1-Rare-v29-313 | Scary Forest | Recovery Amount | 2% | Rare | Dark Strands | Standard | Earn 350 medals during the Dark Strands event |
| 2-Epic-v29-314 | Spiral Ghosts | Free Attack Upgrade | 2% | Epic | Dark Strands | Standard | Earn 700 medals during the Dark Strands event |
| 1-Rare-v29-315 | Spectral Lines | Thorns | 1% | Rare | Dark Strands | Standard | Earn 550 medals during the Dark Strands event |
| 2-Epic-v29-316 | Ritual Lines | Damage | 5% | Epic | Dark Strands | Standard | Earn 1100 medals during the Dark Strands event |
| 1-Rare-v29-317 | Alien Tools | Health Regen | 2% | Rare | Abduction | Standard | Earn 350 medals during the Abduction event |
| 2-Epic-v29-318 | Massive Abduction | Cash | 5% | Epic | Abduction | Standard | Earn 700 medals during the Abduction event |
| 1-Rare-v29-319 | Genetic Modification | Defense % | 1% | Rare | Abduction | Standard | Earn 550 medals during the Abduction event |
| 2-Epic-v29-320 | Alien Encounter | Bot Range | 2m | Epic | Abduction | Standard | Earn 1100 medals during the Abduction event |
| 1-Rare-139 | Cassette | Coins | 2% | Rare | Retrowave | Standard | Earn 350 medals during the Retrowave event |
| 1-Rare-140 | Neon Sunglasses | Damage / Meter | 5% | Epic | Retrowave | Standard | Earn 700 medals during the Retrowave event |
| 1-Rare-141 | Bouquet | Health | 2% | Rare | Valentine | Standard | Earn 350 medals during the Valentine event |
| 1-Rare-142 | Love Letter | Damage / Meter | 2% | Rare | Valentine | Premium | Earn 550 medals during the Valentine event |
| 1-Rare-143 | Lovely Gift | Knockback Force | 5% | Epic | Valentine | Standard | Earn 700 medals during the Valentine event |
| 1-Rare-144 | Pierced Heart | Ultimate Damage | 5% | Epic | Valentine | Premium | Earn 1100 medals during the Valentine event |
| 1-Rare-145 | Ancient Times | Defense Absolute | 2% | Rare | What Time Is It? | Standard | What time is it? |
| 1-Rare-146 | Space Distortion | Attack Speed | 1% | Rare | What Time Is It? | Standard | What time is it? |
| 1-Rare-147 | Clock Tower | Cash | 5% | Rare | What Time Is It? | Standard | What time is it? |
| 1-Rare-148 | Time Travel | Crit Chance | 2% | Rare | What Time Is It? | Standard | What time is it? |
| 1-Rare-149 | Lighthouse | Recovery Amount | 2% | Rare | Ocean Night | Standard | Earn 350 medals during the Ocean Night event |
| 1-Rare-150 | Night Shark | Cash | 2% | Rare | Ocean Night | Premium | Earn 550 medals during the Ocean Night event |
| 1-Rare-151 | Sailing At Night | Health | 5% | Epic | Ocean Night | Standard | Earn 700 medals during the Ocean Night event |
| 1-Rare-152 | Moonlight | Crit Factor | 5% | Epic | Ocean Night | Premium | Earn 1100 medals during the Ocean Night event |
| 1-Rare-153 | Ramen | Free Utility Upgrade | 1% | Rare | Cherry Blossom | Premium | Earn 550 medals during the Cherry Blossom event |
| 1-Rare-154 | Tori | Orb Speed | 5% | Epic | Cherry Blossom | Premium | Earn 1100 medals during the Cherry Blossom event |
| 1-Rare-155 | Broken Security | Health Regen | 2% | Rare | Glitch | Standard | Earn 350 medals during the Glitch event |
| 1-Rare-156 | Research Object | Damage | 2% | Rare | Glitch | Premium | Earn 550 medals during the Glitch event |
| 1-Rare-157 | Digital Disaster | Free Defense Upgrade | 2% | Epic | Glitch | Standard | Earn 700 medals during the Glitch event |
| 1-Rare-158 | Instability | Damage / Meter | 5% | Epic | Glitch | Premium | Earn 1100 medals during the Glitch event |
| 1-Rare-159 | Perfect Catch | Free Utility Upgrade | 1% | Rare | Purchased from the Season 8 Guild Store | Standard | Purchased from the Season 8 Guild Store |
| 1-Rare-162 | Natural Fire | Health Regen | 5% | Epic | Into the Storm | Standard | Earn 700 medals during the Into the Storm event |
| 1-Rare-163 | Big Tornado | Damage / Meter | 2% | Rare | Into the Storm | Premium | Earn 550 medals during the Into the Storm event |
| 1-Rare-164 | Storm Planet | Lab Speed | 4% | Epic | Into the Storm | Premium | Earn 1100 medals during the Into the Storm event |
| 1-Rare-165 | Synapse | Knockback Force | 2% | Rare | Neuron | Standard | Earn 350 medals during the Neuron event |
| 1-Rare-166 | Brain Net | Free Utility Upgrade | 2% | Epic | Neuron | Standard | Earn 700 medals during the Neuron event |
| 1-Rare-167 | Neural Network | Coins | 2% | Rare | Neuron | Premium | Earn 550 medals during the Neuron event |
| 1-Rare-168 | Body Control | Ultimate Damage | 5% | Epic | Neuron | Premium | Earn 1100 medals during the Neuron event |
| 1-Rare-169 | Immunization | Crit Chance | 1% | Rare | Viral Outbreak | Premium | Earn 550 medals during the Viral Outbreak event |
| 1-Rare-170 | Global Threat | Crit Factor | 5% | Epic | Viral Outbreak | Premium | Earn 1100 medals during the Viral Outbreak event |
| 1-Rare-171 | Obsidian | Attack Speed | 1% | Rare | Volcano | Premium | Earn 550 medals during the Volcano event |
| 1-Rare-172 | Geological Activity | Damage | 5% | Epic | Volcano | Premium | Earn 1100 medals during the Volcano event |
| 1-Rare-173 | Magic Cards | Free Utility Upgrade | 1% | Rare | Purchased from the Season 9 Guild Store | Standard | Purchased from the Season 9 Guild Store |
| 1-Rare-174 | Dangerous Tricks | Attack Speed | 2% | Rare | Purchased from the Season 9 Guild Store | Standard | Purchased from the Season 9 Guild Store |
| 1-Rare-175 | Big Party | Attack Speed | 1% | Rare | 5th Anniversary | Standard | Gift to commemorate 5th Anniversary |
| 1-Rare-176 | Celebration | Damage | 5% | Rare | 5th Anniversary | Standard | Gift to commemorate 5th Anniversary |
| 1-Rare-183 | Festival Lanterns | Knockback Force | 2% | Rare | Earn 350 medals during the Cherry Blossom event | Standard | Earn 350 medals during the Cherry Blossom event |
| 1-Rare-184 | Forest Temple | Thorns | 2% | Epic | Earn 700 medals during the Cherry Blossom event | Standard | Earn 700 medals during the Cherry Blossom event |
| 1-Rare-185 | Viral Infection | Health | 2% | Rare | Earn 350 medals during the Viral Outbreak event | Standard | Earn 350 medals during the Viral Outbreak event |
| 1-Rare-186 | Personal Care | Free Defense Upgrade | 2% | Epic | Earn 700 medals during the Viral Outbreak event | Standard | Earn 700 medals during the Viral Outbreak event |
| 1-Rare-187 | Magma River | Cash | 2% | Rare | Earn 350 medals during the Volcano event | Standard | Earn 350 medals during the Volcano event |
| 1-Rare-188 | New Island | Free Attack Upgrade | 2% | Epic | Earn 700 medals during the Volcano event | Standard | Earn 700 medals during the Volcano event |

**Version boundary:** this is a complete transcription of the SDK 0.14.1 template array only. Tower Hub's later indexed Relics page reports 332 total relics at v29.2.1, 27 more than this pinned SDK snapshot. The 16 Tower Hub rows 306–321 are now matched by name, effect and acquisition context to SDK records; the 11 rows 322–332 are captured separately as absent by name from the SDK catalogue. The arithmetic difference of 27 is therefore split into 16 identified SDK overlaps and 11 named Tower Hub-only rows. A full exhaustive join of all 305 SDK records against all 332 Tower Hub rows is still pending. The SDK aggregate bonus tables also retain the internal Lab Speed conflict documented above; do not calculate a definitive maximum from the aggregate totals without resolving it.

Source: [SDK relic data.ts](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/relics/data.ts) · [Tower Hub Relics](https://www.tower-hub.com/wiki/system/relics).

## Tower Hub v29.2.1 relic rows 306–332 — SDK overlap and Tower Hub-only additions — 2026-12-07

The Tower Hub Relics search-index result, labelled **Last verified 2026-11-27**, reports 332 relics for v29.2.1. The current result exposes rows 306–332. Rows 306–321 match existing pinned SDK 0.14.1 records by name, effect and unlock context; rows 322–332 are absent by name from the SDK template array and are retained as Tower Hub-only additions. The row number is Tower Hub's displayed `Nr. Order`; it is not an SDK template ID.


### Tower Hub rows 306–321 matched to pinned SDK templates

| Tower Hub order | Relic | Rarity | Tower Hub effect | SDK template ID | SDK value / acquisition |
|---:|---|---|---|---|---|
| 306 | Mythic Badge | Legendary | Health +10% | `3-Legendary-18` | Health 10%; Mythic Tournament win |
| 307 | Mythic Tower | Legendary | Damage +10% | `3-Legendary-19` | Damage 10%; top 4 in Mythic Tournament |
| 308 | Magic Elixir | Rare | Recovery Amount +2% | `1-Rare-v29-307` | Recovery Amount 2%; Season 11 Guild Store |
| 309 | Elder Staff | Epic | Cash Bonus +5% | `2-Epic-v29-308` | Cash 5%; Season 11 Guild Store |
| 310 | Automated Pen | Rare | Free Defense Upgrade +1% | `1-Rare-v29-309` | Free Defense Upgrade 1%; Steampunk, 350 medals |
| 311 | Gear Heart | Epic | Damage / Meter +5% | `2-Epic-v29-310` | Damage / Meter 5%; Steampunk, 700 medals |
| 312 | Gadget Glasses | Rare | Health +2% | `1-Rare-v29-311` | Health 2%; Steampunk Premium, 550 medals |
| 313 | Fantasy Zeppelin | Epic | Crit Factor +5% | `2-Epic-v29-312` | Crit Factor 5%; Steampunk Premium, 1,100 medals |
| 314 | Scary Forest | Rare | Recovery Amount +2% | `1-Rare-v29-313` | Recovery Amount 2%; Dark Strands, 350 medals |
| 315 | Spiral Ghosts | Epic | Free Attack Upgrade +2% | `2-Epic-v29-314` | Free Attack Upgrade 2%; Dark Strands, 700 medals |
| 316 | Spectral Lines | Rare | Thorns +1% | `1-Rare-v29-315` | Thorns 1%; Dark Strands Premium, 550 medals |
| 317 | Ritual Lines | Epic | Damage +5% | `2-Epic-v29-316` | Damage 5%; Dark Strands Premium, 1,100 medals |
| 318 | Alien Tools | Rare | Health Regen +2% | `1-Rare-v29-317` | Health Regen 2%; Abduction, 350 medals |
| 319 | Massive Abduction | Epic | Cash Bonus +5% | `2-Epic-v29-318` | Cash 5%; Abduction, 700 medals |
| 320 | Genetic Modification | Rare | Defense % +1% | `1-Rare-v29-319` | Defense % 1%; Abduction Premium, 550 medals |
| 321 | Alien Encounter | Epic | Bot Range +2m | `2-Epic-v29-320` | Bot Range 2m; Abduction Premium, 1,100 medals |

These 16 records were already present in the pinned SDK template table; the new work here is the explicit join to Tower Hub's current displayed order and unlock/effect descriptions. Their presence does not explain or erase the separate 11-row Tower Hub-only set 322–332.

| Tower Hub order | Relic | Rarity | Effect | Unlock requirement |
|---:|---|---|---|---|
| 322 | Hex Flower | Rare | Increase cash bonus by 2% | Event: Earn 350 medals during the Fractals event |
| 323 | Chained Hex | Epic | Increase damage / meter by 5% | Event: Earn 700 medals during the Fractals event |
| 324 | Elite Fractal | Rare | Increase ultimate damage by 2% | Event Premium: Earn 550 medals during the Fractals event |
| 325 | Fractal Core | Epic | Increase orb speed by 5% | Event Premium: Earn 1100 medals during the Fractals event |
| 326 | Cave Map | Rare | Increase health regen by 2% | Purchased from the Season 12 Guild Store |
| 327 | Treasure Guardian | Epic | Increase critical chance by 2% | Purchased from the Season 12 Guild Store |
| 328 | Rain Gauge | Rare | Increase free attack upgrade by 1% | Event: Earn 350 medals during the Rainfall event |
| 329 | Thunder Strike | Epic | Increase thorns by 2% | Event: Earn 700 medals during the Rainfall event |
| 330 | Changing Winds | Rare | Increase knockback force by 2% | Event Premium: Earn 550 medals during the Rainfall event |
| 331 | Weather Talisman | Epic | Increase attack speed by 2% | Event Premium: Earn 1100 medals during the Rainfall event |
| 332 | Turkey | Epic | Increase free attack upgrade by 2% | Earned during Black Friday 2026 |

**Reconciliation:** Tower Hub orders 306–321 now match 16 SDK records by name/effect/unlock context. Orders 322–332 are 11 named Tower Hub-only rows absent by name from the pinned SDK array. Thus the headline count difference 332 − 305 = 27 is no longer an unidentified arithmetic residual; it is currently represented by 16 explicit overlaps plus 11 Tower Hub-only names. A complete one-to-one join across all 305 SDK rows and all 332 Tower Hub rows has not yet been completed, so do not claim the 16 matches prove every other SDK record is present.

**Version conflict retained:** the older opened Tower Hub HTML snapshot reports 288 rows and a 2026-07-29 verification date; the later search-index result reports 332 rows at v29.2.1 and a 2026-11-27 verification date. These are separate source snapshots, not a correction to the historical 288-row transcription.

Source: [Tower Hub Relics — current indexed v29.2.1 result](https://www.tower-hub.com/wiki/system/relics) · [pinned SDK relic data.ts](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/relics/data.ts).


## Tower Hub v29.2.1 aggregate-total cross-check — 2026-12-07

A fresh indexed read of the current Tower Hub Relics page confirms the page's **332-relic** catalogue and exposes the following aggregate totals. This is a new Tower Hub snapshot, separate from the older 2026-07-29 HTML capture and from the SDK's manually transcribed aggregate table.

| Bonus category / stat | Tower Hub v29.2.1 | SDK 0.14.1 literal aggregate | Difference (Tower Hub − SDK) |
|---|---:|---:|---:|
| Misc — Lab Speed | 79% | 79% | 0 pp |
| Misc — Bot Range | 12m | 10m | +2m |
| Damage — Damage | 144% | 116% | +28 pp |
| Damage — Ultimate Damage | 52% | 50% | +2 pp |
| Damage — Attack Speed | 20% | 19% | +1 pp |
| Damage — Critical Chance | 18% | 16% | +2 pp |
| Damage — Critical Factor | 120% | 107% | +13 pp |
| Damage — Damage / Meter | 98% | 83% | +15 pp |
| Damage — Super Critical Chance | 6% | 6% | 0 pp |

**Interpretation:** these are source-to-source aggregate differences, not evidence that MyTower displays these totals, nor proof that the SDK's individual relic templates are wrong. The SDK's aggregate arrays are explicitly manually transcribed and carry an internal warning that aggregate totals and template sums can disagree; the literal arrays in the pinned commit are dated 2026-08-20. Tower Hub labels its current aggregate table v29.2.1 and last verified 2026-11-27. Keep the source versions attached to every value.

The current Tower Hub search extract exposes only part of its aggregate table. No values for unexposed rows are inferred here. The 332-vs-305 count difference is now partly identity-resolved: 16 rows (306–321) are explicitly matched to SDK entries and 11 rows (322–332) are named Tower Hub-only additions. The full 305:332 one-to-one join is still incomplete.

Sources: [Tower Hub Relics — v29.2.1](https://www.tower-hub.com/wiki/system/relics) · [TheTowerSDK pinned relic data.ts — 0.14.1](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/relics/data.ts).
