# Domain 02 — Fleet population-cap reconciliation

- Review date: 2026-12-02
- Canonical repository/branch: gamesloricca-afk/SamanthaTheTower / GKB
- GRE repository/branch inspected: gamesloricca-afk/SamanthaTheTower / TestAccount
- GRE HEAD rechecked: d1918c66c4a2d88656800515ef648124816680ec
- GKB HEAD before this report: 252db3ca8a1b9745cf6106487213a43ea0cd47b0
- Pinned SDK: thetowersdk@0.14.1
- Pinned SDK commit: 9a95672578fa064d71ddd54fad2ce5027a310b3a

## Objective

Continue Domain 02 by investigating the unresolved Fleet population-cap question. Separate the Fleet unit itself from the escort/support enemies that arrive with it. Preserve source-specific statements and do not convert community documentation into a verified game mechanic.

## Repository and source state

Branch comparisons immediately before this report:
- TestAccount is identical to d1918c66c4a2d88656800515ef648124816680ec.
- GKB is identical to 252db3ca8a1b9745cf6106487213a43ea0cd47b0.

GRE records reopened:
- GRE/AUDIT/03_domain_02_enemies.md
- GRE/AUDIT/41_domain_02_enemies_complete_structural_inventory.md
- GRE/EVIDENCE/reports/D02-01_gre-enemy-declaration-claims.md
- GRE/EVIDENCE/domains/02-enemies/README.md
- GRE/EVIDENCE/README.md
- GRE/EVIDENCE/conflicts/README.md

The GRE evidence conflict index currently lists the Fleet Thorns conflict. The structural reconciliation report separately identifies Fleet population-cap disagreement as unresolved, but the currently inspected GRE conflict index does not provide a dedicated population-cap conflict record. No missing GRE record is fabricated here.

## Question decomposition

Two distinct questions must not be collapsed:

1. Does each Fleet enemy (Saboteur, Commander, Overcharge) consume one of the 120 normal-enemy slots?
2. Do the escort/support enemies spawned alongside a Fleet consume the normal-enemy slots, or do they use a separate cap?

The V28.3 patch note explicitly addresses the second question's cap change. It does not explicitly answer the first question.

## Evidence — pinned SDK 0.14.1

Package and source provenance:
- package.json: name thetowersdk, version 0.14.1.
- Exact source commit: 9a95672578fa064d71ddd54fad2ce5027a310b3a.

Files inspected:
- src/data/enemies/data.ts
- src/knowledge/compartments/enemies.ts
- src/knowledge/index.ts

The data catalog states:
- 150 simultaneous enemies as a base split: 120 normal, 20 elites, 10 bosses.
- Fleet enemies use normal spawn-cap slots.

The knowledge compartment separately states:
- Fleet enemies consume the normal allowance.
- Its ENEMY_SPAWN_CAP constant is { total: 150, normal: 120, elite: 20, boss: 10 }.

These are statements made by the pinned SDK, not direct proof of current live-game behavior. The compartment's source comment says its enemy knowledge was read from the wiki on 2026-08-16; the catalog text itself does not provide an independent in-game test reference for the cap statement.

The SDK source also treats the Fleet and escort concepts separately in its prose. Its use of a normal slot for the Fleet unit should not be interpreted as proof that escorts use the same pool.

## Evidence — official developer source

Tech Tree Games, V28.3 Patch Notes, published 2026-06-29:
https://www.techtreegames.com/post/v28-3-patch-notes

Under Fleet Changes, the developer states that support enemies spawning alongside Fleets now have their own spawn cap, making them less likely not to spawn.

What this supports:
- The support/escort enemies have a distinct cap introduced or changed in V28.3.
- This is developer-origin evidence for the escort-cap change.

What it does not state:
- Whether the Fleet unit itself consumes one of the 120 normal slots.
- The numerical size of the escort cap.
- Whether the base 150 (120/20/10) count remains a hard overall on-screen ceiling after the additional escort pool is considered.

Do not use this patch note alone to assert the Fleet unit's slot assignment.

## Evidence — external community sources

### Towerstats.org

The Enemies guide reports an update date of 2026-11-19 and identifies its maintainer as a top-1,000 Mythic league player:
https://towerstats.org/guide/enemies/

It states:
- The normal cap is 120 and Fleet enemies count against it.
- Elites and bosses have separate caps.
- Fleet escorts are additional; since V28.3 they have their own cap and can push the enemy count above the usual limit.
- A Fleet arrives with 10–14 matching escorts.

This is the clearest recent community statement that distinguishes the Fleet unit from escorts. It is not an official developer statement or a reproducible test record.

### Tower Hub

Enemies overview, last verified 2026-11-01:
https://www.tower-hub.com/wiki/enemy/enemies

It states that players report:
- An on-screen split of approximately 150: 120 normal, 20 elites, 10 bosses.
- Fleets do not count toward the 120 normal-enemy cap.

The page explicitly qualifies these figures as community reports, not confirmed facts.

Fleet Enemies page:
https://www.tower-hub.com/wiki/enemy/fleet-enemies

It separately states that escort packs have their own cap since V28.3 and can raise the total enemy count above the usual limit. It describes the escort group size as appearing to be a random 10–15.

Tower Hub therefore agrees with Towerstats about the separate escort cap, but disagrees about whether the Fleet unit consumes a normal slot.

### Fandom

The Fandom Enemies page:
https://the-tower-idle-tower-defense.fandom.com/wiki/Enemies

It states that Fleet enemies occupy the normal enemy spawn cap. Its Fleet-spawn section also describes a related enemy despawning to make room when the enemy spawn count is capped. That latter description may reflect pre-V28.3 behavior; the page does not provide a sufficiently clear version/date context in the indexed material used for this review.

Do not treat the older related-enemy despawn statement as current after the official V28.3 escort-cap change without further evidence.

## Reconciliation

| Question | Evidence | Current disposition |
|---|---|---|
| Fleet unit consumes a normal slot | SDK 0.14.1 and Towerstats say yes; Tower Hub reports players say no; Fandom says yes | CONFLICTING / unresolved |
| Escort/support enemies use separate cap | Official V28.3 patch notes, Towerstats, and Tower Hub agree | Developer-confirmed cap change; exact cap size unknown |
| 150 is a strict total cap after V28.3 | Escort sources say escorts can push total above usual limit | Do not describe 150 as a hard overall maximum |
| Escort group size | Towerstats says 10–14; Tower Hub says 10–15 | Source-specific community range; unresolved |

The current best-supported distinction is:
- The official source confirms a separate escort/support cap.
- The pinned SDK and Towerstats assign Fleet units to the normal cap.
- Tower Hub reports the opposite for Fleet units.
- No source inspected here provides direct developer wording or a reproducible controlled test that resolves the Fleet-unit slot assignment.

The 150 figure should therefore be described as the base cap split (120 normal, 20 elite, 10 boss) rather than a guaranteed maximum total after escort spawns.

## Canonical decision

- No canonical claim is created, changed, merged, or promoted.
- No source is selected as the winner for Fleet-unit slot assignment.
- The official V28.3 escort-cap statement remains distinct from the disputed Fleet-unit slot assignment.
- No relationship edge is inferred.
- The SDK remains pinned to 0.14.1; no later SDK version is mixed into this comparison.
- This report is an audit/reconciliation record only, not a canonical gameplay claim.

The existing GRE-to-GKB review requirements remain in force. The pinned D02 publisher envelope does not authorize this new source packet, and the GKB README requires human review, a controlled preview, and explicit APPROVE decision before publication. No publisher bypass is attempted.

## Validation and persistence

- File scope: one existing audit report updated with a V29 Tournament-mode addendum.
- Canonical claim files changed: 0.
- Canonical claim growth: 0.
- Canonical publisher: not run.
- Canonical validators: not run for this report.
- CI status: not claimed.
- main: not modified.
- Persistence is established only by verifying the report commit on GKB.

## Remaining gaps and next actions within Domain 02

1. Obtain a controlled in-game test that separately counts Fleet units, ordinary enemies, elites, bosses, and escorts before/after a Fleet spawn at a known wave and version.
2. Capture whether a Fleet unit appears to displace a normal enemy when the normal pool is at 120, independently of escort spawning.
3. Obtain maintainer/source clarification for the Tower Hub versus SDK/Towerstats disagreement.
4. If a GRE population-cap conflict record exists outside the inspected index, locate and link its exact source claims before modifying GRE evidence.
5. Continue the independent Fleet Thorns investigation; do not use population-cap evidence to resolve Thorns.

Domain 02 remains active. The population-cap question is narrowed but not resolved; do not proceed to Domain 03.


## Follow-up review — V29 Tournament Fleet Waves and current source pages

Additional sources inspected after the initial reconciliation:

- Official Tech Tree Games V29 Patch Notes, 2026-08-25:
  https://www.techtreegames.com/post/v29-patch-notes
- Official Tech Tree Games Zendesk article, "Tournaments - Legend and Mythic New Fleet Wave Mechanics":
  https://techtreegames.zendesk.com/hc/en-us/articles/58296439461403--The-Tower-Tournaments-Legend-and-Mythic-New-Fleet-Wave-Mechanics
- Tower Hub Fleet Enemies page, retrieved 2026-12-02:
  https://www.tower-hub.com/wiki/enemy/fleet-enemies
- Tower Hub Enemies overview, retrieved 2026-12-02:
  https://www.tower-hub.com/wiki/enemy/enemies
- Towerstats Enemies guide, updated 2026-11-19:
  https://towerstats.org/guide/enemies/

### V29 Tournament-specific behavior

The official V29 patch notes and Zendesk explanation state that, in leagues with Fleets:
- Fleet(s) spawn at the beginning of their wave.
- Fleet-wave progress is determined by remaining Fleet health rather than the ordinary timer.
- The next wave begins only after all Fleet(s) are dead.
- Other enemy types continue to spawn as normal while the Fleet wave is active.

This is a Tournament wave-progression rule. It does not specify the numerical normal-enemy cap, whether Fleet units themselves occupy normal slots, or whether normal enemies can exceed 120 in that mode. The phrase "continue to spawn as normal" must not be expanded into a claim that the normal cap is removed. Keep Tournament-specific Fleet-wave progression separate from the ordinary simultaneous spawn-cap question.

### Current community page wording

The current Towerstats Enemies guide continues to state that Fleet enemies count toward the normal 120 cap and that 10–14 escorts have a separate cap since V28.3.

The current Tower Hub Enemies overview continues to attribute the statement that Fleets do not count toward the 120 normal cap to player reports, explicitly describing the cap figures as community-reported and unconfirmed. Its separate Fleet Enemies page says escorts have their own cap since V28.3 and describes a 10–15 escort group.

The sources therefore still disagree about Fleet-unit cap membership. The V29 official patch note does not resolve that disagreement.

### Updated disposition

- Fleet-unit membership in the 120 normal cap: remains CONFLICTING / unresolved.
- Escort/support separate cap: remains explicitly supported by official V28.3 patch notes.
- Tournament Fleet-wave timing and progression: supported by official V29 patch notes and Zendesk article; scope is Tournament mode only.
- Exact escort cap size and whether the cap is shared across Fleet groups: not established by the official sources inspected.
- Escort group count: community sources differ (10–14 versus 10–15); unresolved.
- Overall simultaneous enemy count: do not state 150 as a hard ceiling after V28.3 escorts are considered.

No canonical claim or source conflict is resolved by this follow-up. No source is promoted to Samantha VERIFIED for live-game cap membership.

