# D04-03 — GRE Rubric Review of the Twelve Existing Claims

- Domain: 04 — Combat Mechanics
- Investigations: D04-01 Damage Reduction Pipeline; D04-02 Land Mine Behavior
- Review date: 2026-11-28
- Branch: `TestAccount`
- Basis: `README.md` GRE rules; the twelve claim records; their source registry entries; the two prior investigation reports; GRE metadata manifest and mechanism evidence map; inspected TheTowerSDK source at commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.
- Live game access: **NOT AVAILABLE**
- GKB promotion: **NONE**

## 1. Objective

Reassess all twelve existing claims under the updated GRE evidence rules. Separate what is directly supported by an inspected artifact from what would require live-game testing. Preserve source disagreements and existing GKB staging decisions.

This is a source-evidence review, not a live-game validation.

## 2. Review method

Each claim was assessed at the highest evidence level actually available:

1. **Declarations and metadata** — presence and content of extracted declarations.
2. **Source implementation and control flow** — behavior implemented by the exact inspected third-party SDK commit.
3. **Live runtime behavior** — behavior demonstrated in an identified running game build under documented conditions.

No claim was upgraded to a live-runtime conclusion. The original binary named in the GRE manifest was not present in the checked-in tree; the manifest explicitly says native method bodies and a call graph are unavailable. Metadata format v39 is not a game version.

The SDK's own source code and tests establish what that SDK commit implements and tests. They do not independently establish parity with the live game. The SDK's retained v29.1.3 native hash is an attribution in the SDK source and was not independently checked against the original binary in this review.

## 3. Claim-by-claim assessment

| Claim ID | Subject | GRE review outcome | What the evidence supports | Live behavior |
|---|---|---|---|---|
| `CLM-D04-DR-001` | SDK `applyDamageReduxLayerStack` | **SOURCE-SUPPORTED** | The pinned SDK commit implements the stated sequential calculator steps, and its test asserts that helper's step order. | **RUNTIME-NOT-TESTED** |
| `CLM-D04-DR-002` | SDK `computeDamageReductionResult` | **SOURCE-SUPPORTED** | The same SDK commit contains a separate helper with a narrower input scope and the recorded sequence. It must not be merged with DR-001. | **RUNTIME-NOT-TESTED** |
| `CLM-D04-DR-003` | Fandom Defense Percent ordering | **CONFLICTING** | The saved Fandom source record states CF, PC, and Flame Bot are after Defense Absolute. This is a source statement, not a demonstrated mechanic. | **RUNTIME-NOT-TESTED** |
| `CLM-D04-DR-004` | Reddit damage ordering | **CONFLICTING** | The saved Reddit source record, marked “Updated with v28.3”, places the listed reductions before Defense Absolute. It gives no reproducible test protocol and includes a commenter questioning the placement. | **RUNTIME-NOT-TESTED** |
| `CLM-D04-DR-005` | SDK combat knowledge prose | **SOURCE-SUPPORTED** | The pinned SDK knowledge file contains the after-Defense-Absolute statement and records wiki provenance. It conflicts with the SDK layer-stack helper. | **RUNTIME-NOT-TESTED** |
| `CLM-D04-DR-006` | `DamageReductionResult` fields | **SOURCE-SUPPORTED** | GRE metadata format v39 declares the named type and eleven fields. The duplicate domain export is not independent corroboration. | **RUNTIME-NOT-TESTED** |
| `CLM-D04-DR-007` | Enemy damage-reduction methods and fields | **SOURCE-SUPPORTED** | GRE metadata declares the method signatures and related state fields. It does not show method bodies or prove data flow between fields and methods. | **RUNTIME-NOT-TESTED** |
| `CLM-D04-DR-008` | Main defense and BattleHistory counters | **SOURCE-SUPPORTED** | GRE metadata declares the listed Main fields/method and BattleHistory counters. It does not establish call relationships, counter arithmetic, or whether counters overlap. | **RUNTIME-NOT-TESTED** |
| `CLM-D04-LM-001` | Space Displacer conversion | **SOURCE-SUPPORTED** | The SDK catalog describes conversion chance, rarity values, a 20-mine cap, and moving/organizing ILMs; the saved TowerLoop v29.1.3 record describes the same broad conversion. | **RUNTIME-NOT-TESTED** |
| `CLM-D04-LM-002` | Workshop Land Mine Stun vs ILM stun | **SOURCE-SUPPORTED** | Two saved Reddit discussions report that ordinary Land Mine Stun does not stun SD-generated ILMs and that ILM stun uses its separate lab. These are community reports, not controlled tests. | **RUNTIME-NOT-TESTED** |
| `CLM-D04-LM-003` | SDK ILM charge / Chrono Jump | **SOURCE-SUPPORTED** | The SDK helper, builder logic, constants, and cited tests support the described SDK formula/gates and model constants. | **RUNTIME-NOT-TESTED** |
| `CLM-D04-LM-004` | SDK dropped Land Mine damage | **SOURCE-SUPPORTED** | The SDK helper and cited cap test support the helper's formula structure and cap behavior. The test does not validate every term or the separate absorb-pool helper. | **RUNTIME-NOT-TESTED** |

**Interpretation:** SOURCE-SUPPORTED means the source-specific statement or declaration is present in the inspected artifact. It does not mean the underlying game mechanic is VERIFIED. For DR-003 and DR-004, CONFLICTING describes the cross-source disagreement; each claim remains an accurate record of what its source says.

## 4. Conflict retained

`CNF-D04-DR-001` remains **OPEN**.

The source positions remain side by side:

- SDK layer-stack helper and the v28.3-context Reddit post place Chrono Field, Primordial Collapse, and Flame Bot before Defense Absolute.
- SDK knowledge prose and the Fandom page place those effects after Defense Absolute.
- The SDK's separate `computeDamageReductionResult` helper has a narrower input scope and is not treated as the same complete pipeline.

No source is selected as correct. Differences in source scope, game-version context, or source accuracy remain unresolved. This report does not attempt to force a winner.

## 5. Land Mine assessment

The four Land Mine claims describe different evidence scopes and must remain distinct:

- Space Displacer conversion is supported as an SDK catalog/community-guide description, not native event-level behavior.
- Workshop Land Mine Stun versus ILM stun is a community-reported interaction; no controlled test or native eligibility implementation is present in this evidence set.
- ILM charge and Chrono Jump values are SDK calculator/model behavior; the 25-second lifetime and 37-second cooldown floor are not independently confirmed for a matching live game build.
- Dropped Land Mine damage is an SDK helper formula. Input units and native field mapping remain unknown; the cited test checks the cap behavior, not every formula component.

Do not combine Workshop Land Mines, Space Displacer-converted ILMs, and the native ILM UW into one behavior model without additional evidence.

## 6. Existing GKB verification statuses

No existing GKB verification status needs to be changed merely because this rubric review was performed:

- SDK implementation/catalog/helper claims remain **VERIFIED within the explicitly stated SDK scope only**.
- GRE metadata claims remain **VERIFIED within the explicitly stated declaration scope only**.
- Fandom and Reddit gameplay statements remain **EXTERNAL-UNVERIFIED**.
- Runtime behavior for all twelve claims remains **NOT TESTED**.

These scoped VERIFIED statuses must never be presented to players as proof of current live-game behavior.

## 7. Gaps and next evidence

| Gap | Current limitation | Evidence needed |
|---|---|---|
| Damage reduction order | No version-matched native method bodies or reproducible controlled test | Native implementation/call-flow evidence tied to a known game build, or controlled test isolating each reduction |
| Damage blocked counters | Declarations only; semantics and overlap unknown | Method bodies or measured per-hit data with controlled layer toggles |
| Space Displacer | SDK catalog and guide, no native event logic | Version-matched implementation or controlled observation of conversion, cap, movement, and mine lifecycle |
| Land Mine Stun eligibility | Community reports only | Reproducible comparison with ordinary LMS and ILM stun lab independently toggled |
| ILM charge/lifetime/cooldown | SDK calculator constants only | Matching game build evidence or controlled measurements |
| Dropped mine damage | SDK formula only; input units/mapping incomplete | Version-matched input mapping and controlled damage measurements |

If such evidence cannot be obtained, retain the gaps as unresolved. Do not invent substitute values or infer current game behavior from an unknown build.

## 8. Final result

- Claims assessed: **12/12**
- Source-supported claim records: **10**
- Claims participating in the open Damage Reduction conflict: **2** (DR-003 and DR-004)
- Claims with live runtime testing: **0/12**
- Open conflicts: **1**
- GKB promotions: **0**
- Existing claim verification statuses changed: **0**

**Conclusion:** the twelve claims are not blocked from useful review. Their source statements, SDK implementation details, and GRE declarations can be preserved with scoped conclusions. What remains unavailable is confirmation that these artifacts represent the behavior of a specific live game version.

No claim should be discarded solely because live testing is unavailable. Keep the evidence, provenance, disagreement, and runtime limitation visible.
