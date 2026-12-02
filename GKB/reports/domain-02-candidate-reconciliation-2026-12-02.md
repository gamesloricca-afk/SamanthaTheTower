# Domain 02 — GRE candidate-to-canonical reconciliation

- Review date: 2026-12-02
- Repository: `gamesloricca-afk/SamanthaTheTower`
- Source branch: `TestAccount`
- Source snapshot: `8991fb9bcfbe309b4d41ec17b021886cec825e58`
- Canonical branch: `GKB`
- GRE metadata: `Assembly-CSharp.dll metadata v39`
- Binary identity SHA-256: `8266355fab717d91b51482122b66551afc62502b0f62fd8527930962cbefe81c`

## Scope

Reviewed all seven records in:

`GKB/staging/gre-domain-02-enemies/TestAccount-8991fb9b/candidate-claims/gre-staging.json`

The staging envelope reports seven parsed claims, zero automatic approvals, and zero canonical writes. All seven were marked `PENDING_REVIEW`.

## Reconciliation

| GRE staging source ID | Subject | Canonical counterpart | Disposition |
|---|---|---|---|
| `GRE-D02-ENEMYTYPE-DECLARATION-01` | EnemyType enum declaration | `CLM-D02-EN-001` | EXACT_DUPLICATE |
| `GRE-D02-FLEETTYPE-DECLARATION-01` | FleetType enum declaration | `CLM-D02-EN-002` | EXACT_DUPLICATE |
| `GRE-D02-DAMAGE-REDUCTION-RESULT-FIELDS-01` | DamageReductionResult field declarations | `CLM-D04-DR-006` | SAME_SUBJECT_REVIEW |
| `GRE-D02-MINIBOSS-CONTROLLER-DECLARATIONS-01` | MiniBossController declarations | `CLM-D02-EN-003` | EXACT_DUPLICATE |
| `CLM-D02-EN-004` | Enemy damage source identifiers | `CLM-D02-EN-004` | EXACT_DUPLICATE |
| `CLM-D02-EN-005` | Enemy stun method signature | `CLM-D02-EN-005` | EXACT_DUPLICATE |
| `GRE-D02-EN-STATUS-FIELDS-DECLARATION-01` | Enemy status and crowd-control field declarations | `CLM-D02-EN-006` | EXACT_DUPLICATE |

## Findings

1. The five same-ID candidates already have canonical records. The canonical publisher must not overwrite them.
2. The MiniBossController candidate is already represented by `CLM-D02-EN-003`, with the same listed fields and method signatures. Publishing another record would duplicate existing knowledge.
3. The DamageReductionResult field candidate overlaps the existing Combat Mechanics claim `CLM-D04-DR-006`. Keep the existing cross-domain record as the canonical destination for now; do not create a second copy in Enemies without a justified domain-specific distinction.
4. The existing Domain 02 follow-up publisher report dated 2026-12-01 confirms one claim created (`CLM-D02-EN-006`), five skipped because their IDs already existed, and zero rejected. The created record is present in the current GKB tree.
5. The seven-record staging envelope remains pending review; this reconciliation does not manufacture reviewer decisions or alter verification status.

## State accounting

- EXTRACTED: 7 GRE candidates.
- STAGED: 7 candidates in the pinned TestAccount snapshot.
- RECONCILED: 7/7 mapped to existing canonical records.
- VALIDATED: candidate-to-canonical identity and content comparison performed; repository regression is run after this report commit.
- PUBLISHED: no additional claims in this reconciliation.
- PERSISTED: this reconciliation report only; canonical claim count unchanged.

## Remaining D02 work

- Continue the legacy potential-text-match review with exact SDK source paths and commit provenance.
- Keep the Fleet/Normal-cap source disagreement open; current canonical claims preserve three source-specific reports.
- Do not infer mini-boss chance curves, spawn distributions, drop values, or remote-config behavior from metadata declarations alone.
- Investigate new declaration-level GRE candidates only through the existing staging, review, normalizer, publisher, and validator workflow.
