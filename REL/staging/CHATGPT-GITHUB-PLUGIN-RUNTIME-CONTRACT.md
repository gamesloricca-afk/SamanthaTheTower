# REL Runtime Caller — ChatGPT / GitHub Plugin Boundary

**Status:** DESIGN CONTRACT + NODE REFERENCE CALLER; direct ChatGPT plugin execution is NOT VERIFIED.

## Purpose

Define the boundary between the REL runtime caller and the repository access surface. The Node.js caller is implemented in `rel-runtime-caller.mjs`; it is not executable merely because the GitHub connector can read repository files.

## Required caller dependencies

A Node-capable host must inject:

1. `getCurrentGkbRevision()`: resolve the current commit SHA of the configured GKB branch through the connected GitHub access layer.
2. `loadGkbRuntime({ revision })`: make the GKB canonical-search module and canonical domain files available from exactly that immutable commit, returning:
   - `revision` — the actual checked-out commit SHA;
   - `searchCanonicalClaims` — the imported GKB canonical-search function;
   - `domainsRoot` — the canonical `GKB/domains` directory in that checkout.

The caller rejects an absent/invalid SHA and rejects a loaded checkout whose SHA differs from the branch revision resolved for that invocation.

## Invocation contract

```js
const response = await relCaller.invoke({
  seedClaimIds: ['CLAIM-ID'],
  direction: 'both',
  maxDepth: 3,
  maxClaims: 50
});
```

The caller then invokes the existing REL traversal core and returns the original traversal result together with runtime metadata:
- GKB commit SHA used;
- time at which the branch revision was checked;
- snapshot load time and age;
- configured maximum snapshot age;
- reason for the last refresh;
- GKB provider snapshot metadata.

## Snapshot freshness policy

- Resolve the GKB branch HEAD on every REL invocation. Never infer freshness only from a local cache timer.
- Reuse the in-memory provider snapshot only when the resolved SHA is unchanged and snapshot age is below the configured TTL.
- Default TTL: 5 minutes; configurable by the host.
- Refresh immediately if the branch SHA changes.
- Refresh when TTL expires, even if the SHA is unchanged.
- Allow explicit `refreshSnapshot()` and per-call `forceRefresh: true`.
- Build a new provider from the exact resolved revision, verify the loaded revision, and only then replace the active snapshot.
- If HEAD lookup, checkout/module loading, revision verification, or canonical snapshot loading fails, fail closed. Do not silently serve an older cached snapshot as current.
- The current provider snapshot is in-memory and process-local; restart naturally discards it.

## ChatGPT/GitHub plugin limitation

The GitHub connector provides repository operations such as branch/file reads and search. The inspected integration surface does not establish a facility for:
- executing arbitrary Node.js modules in the ChatGPT conversation runtime;
- importing `GKB/adapter/canonical-search.mjs` as executable code;
- mounting a GKB checkout as a filesystem at `domainsRoot`;
- maintaining a persistent in-memory provider instance across separate ChatGPT turns.

Therefore this repository commit can provide a tested Node reference caller and a precise host contract, but cannot by itself wire that code into the ChatGPT GitHub plugin. A direct plugin-native REL caller would require a supported execution facility or a separately approved tool/plugin implementation that can read canonical records and run the traversal. Do not represent ordinary GitHub file access as module execution.

## Current verification boundary

- Node reference caller and freshness policy: validated by the REL staging CI tests when the workflow passes.
- Actual GKB branch-tip resolution and checkout loader: injected test doubles in staging; a real GitHub-backed loader is not supplied here.
- Direct ChatGPT plugin execution: not verified.
- Cross-turn snapshot persistence: not available/proven.
- Samantha end-to-end acceptance: not established.
