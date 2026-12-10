# Evidence Normalization Matrix — AOM / SJI / GKB → SDE v3

**Task ID:** SDE-AOM-TO-V3-PROJECTION-SPEC-001  
**Version:** 0.1.0-draft  
**Status:** Conservative design guidance; not an automated status conversion implementation.

## 1. SDE v3 source registry

The v3 top-level `evidence.sources[]` record requires:
- `ref`: exact, non-empty, trimmed, unique reference.
- `owner`: one of GKB, SJI, REL, external, user.
- `status`: verified, supported, source_reported, unverified, conflicting, stale, unsupported.
- `retrievedAt`: optional ISO date-time or null.

The SDE semantic validator considers only `verified` and `supported` eligible for evidence-dependent positive claims. Eligibility is use-specific and does not authenticate a source.

## 2. SJI account evidence mapping

| SJI input | SDE v3 mapping | Conditions |
|---|---|---|
| evidenceSources[].ref | evidence.sources[].ref | Exact reference; do not rewrite identifiers. |
| evidenceSources[].owner | evidence.sources[].owner | SJI account snapshot owner remains SJI. |
| status verified | status verified | Only for the observed account snapshot when the SJI adapter itself marks it verified. |
| status supported | status supported | For SDK field mapping/interpretation, not an observed account fact. |
| observedAt | accountContext.observedAt | Only when it timestamps the actual account snapshot. |
| accountRef | accountContext.accountRef | Preserve exact snapshot identity. |
| accountFacts[].field/state/value/unit | accountContext.facts[] | Preserve field and state; no default values. |
| known fact provenance | facts[].provenance | Must reference a registered eligible SJI source; owner/status must match. |
| missing/unknown/conflicting/stale/unsupported | same fact state | Do not coerce to known, null-only, zero, or false. |

### Specific SJI safeguards

- `reservedCoins` missing remains missing. It cannot be used to establish reserved amount or affordability.
- `coins_per_hour` median and `coins_per_hour_10_run` recent arithmetic mean are distinct statistics. Preserve statistic, sample count, excluded-run count, run IDs, and ordering in the sidecar.
- The farming baseline must retain its SJI evidence provenance. A GKB claim cannot replace an account-specific observed baseline.
- The SJI account-context builder returns `evidenceSources` alongside `accountContext`; the request assembler must explicitly merge these into top-level `evidence.sources`. The builder alone does not prove this assembly has happened.
- SJI's supported SDK mapping source and verified account snapshot source are distinct evidence records. Do not collapse them.

## 3. GKB canonical claim mapping

GKB canonical `verificationStatus` and SDE source `status` describe different things. There is no automatic one-to-one mapping approved by this specification.

| GKB verificationStatus | Default SDE source status proposal | Use rule |
|---|---|---|
| VERIFIED | No automatic conversion; candidate `verified` only after source-level provenance, applicability, limitations, and current review are checked | A GKB label alone does not prove SDE eligibility. |
| USER-PROVIDED | `source_reported` or `unverified` | Preserve user-origin and exact claim status in sidecar; do not promote to verified. |
| EXTERNAL-UNVERIFIED | `unverified` | Ineligible for positive criteria, known benefits, and decision-grade cost. |
| HYPOTHESIS | `unsupported` | Scenario/hypothesis only; not a measured or supported benefit. |
| CONFLICTING | `conflicting` | Preserve all competing claim IDs and conflict group. Do not choose a winner. |
| SUPERSEDED | `stale` or `unsupported` | Preserve superseding claim IDs and lifecycle context; never use as current eligible evidence. |

**Approval gate:** The table above is conservative mapping guidance only. A production mapper must be approved by GKB and SDE owners and must preserve the original GKB `verificationStatus` separately from the derived SDE source status.

### GKB fields to preserve outside the compact SDE manifest

- claimId, domain, subject, claim, classification;
- original verificationStatus;
- applicableGameVersion;
- full provenance[] including sourceType/sourceName/sourceReference/sourceVersion/sdkPackage/sdkVersion/publicationDate/retrievedAt/evidence/limitations/sourceId;
- conflict.conflictId, relatedClaimIds, status, note;
- relatedClaims, relationships, limitations, supersedesClaimIds;
- sourceRecord and unknown source fields where present.

A claim ref in the SDE manifest should be stable and traceable to the canonical claim. The compact manifest is not a substitute for the canonical claim record.

## 4. AOM reference handling

AOM currently carries `evidenceRefs[]` as strings. It does not encode the source owner, source status, source retrieval timestamp, game-version applicability, or conflict state.

Therefore:
1. Resolve every AOM ref against an authoritative SJI/GKB/other source registry before use.
2. Reject duplicate or unregistered refs from decision-grade fields.
3. Never infer owner from the shape or prefix of an arbitrary string unless the authoritative registry confirms it.
4. Preserve the original AOM ref and the resolved registry record.
5. Keep a separate resolution result: resolved-eligible, resolved-ineligible, unresolved, owner-mismatch, status-mismatch, or stale/applicability-unresolved.
6. Do not silently map unresolved refs to `user` or `external`.

## 5. Evidence use rules in SDE v3

| Decision field | Required evidence rule |
|---|---|
| Known accountContext fact | Registered eligible source, owner SJI. |
| Positive/neutral/negative criterion | Registered eligible evidence reference. |
| pass/fail constraint check | Registered eligible evidence reference. |
| Cost provenance | Registered GKB owner; semantic validator permits ineligible status to be represented but that does not make the cost decision-grade. |
| Known benefit provenance | Registered eligible source. |
| Known benefit baselineProvenance | Registered eligible SJI source. |
| Known risk severity | Registered eligible evidence reference. |
| Sensitivity assumption | Registered eligible source; provenance status must match; values must match the referenced known benefit/cost exactly. |

## 6. Unresolved owner decisions

Before implementing an automated mapper, obtain explicit SDE/GKB agreement on:
- the exact claim-level-to-source-level status policy;
- the meaning of GKB VERIFIED across source types and game versions;
- treatment of claims with multiple provenance entries where only some are eligible;
- when stale status is determined and which timestamp governs freshness;
- whether the SDE manifest ref should be claimId, a source-record ID, or a composite stable ref;
- how conflict groups and supersession are surfaced to decision logic;
- how SJI evidenceSources are merged and duplicate refs handled.

No implementation should infer these answers.
