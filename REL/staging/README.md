# REL Staging — Relationship Traversal

**Status:** STAGING / PARTIAL — traversal core and contract tests exist; live GKB provider integration is not yet verified.

## Scope and ownership

- This implementation lives on `TestAccount` for staging and traceability.
- GKB remains the owner of canonical claims.
- REL consumes records through a read-only provider and does not write, normalize, publish, or change verification status.
- Test fixtures are synthetic contract fixtures, not canonical game knowledge.
- This staging package does not copy or merge the GKB branch.

## Contract

`traverseRelationships({ seedClaimIds, provider, direction, maxDepth, maxClaims })`

- Seeds: 1–10 unique claim IDs.
- Direction: `incoming`, `outgoing`, or `both`.
- Default depth: 3, hard range 1–3 (MasterPrompt governs over the stale depth-1 wording in Technical Specification 04).
- Default maximum claims: 50, including seeds.
- BFS, claim-ID deduplication, and cycle protection.
- Complete provider records are cloned unchanged into output, preserving provenance, `sourceRecord`, and unknown fields.
- Conflict-group members are included without winner selection.
- Missing seeds/targets/conflict members, malformed relationships, and truncation are explicit.
- A stored incoming edge is included only when the provider returns the original record containing that edge; REL never synthesizes a reverse relationship.

## Read-only GKB provider interface

The caller must supply an object implementing:

- `getClaimsByIds(ids)` — return complete canonical records for the requested IDs.
- `findIncomingClaims(targetIds)` — return complete canonical records that contain stored relationships targeting one of the IDs.
- `getConflictGroupMembers(conflictIds)` — return complete canonical records belonging to the requested conflict groups.

Each method may be asynchronous and must be read-only. The provider must not return staging, preview, review-queue, or report records as canonical claims. It must not mutate GKB. REL validates returned record identity and relationship shape, but provider-level storage scope and permissions must be verified by the actual GKB adapter.

## Integration limitation

At the inspected baseline, `TestAccount` does not contain the GKB implementation. The current GKB canonical-search adapter on branch `GKB` preserves full records, but it does not expose the exact three provider methods above as a ready-made REL interface. Therefore:
- the REL core and provider contract can be tested here using synthetic providers;
- a live GKB-backed provider adapter remains a separate integration task;
- no end-to-end GKB↔REL integration is claimed by this staging package.

## Validation

Run from this directory:

```sh
npm test
```

GitHub Actions workflow: `.github/workflows/rel-staging-tests.yml` (branch `TestAccount`).

