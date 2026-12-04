# REL Staging — Relationship Traversal

> **Controlling architecture decision (AUDIT, 2026-12-04):** REL is a logical capability, not a hosted service. The Node.js caller and authenticated HTTP API described below are historical/experimental staging artifacts only. They are **not approved deployment targets** and must not be started, hosted, exposed, or used to create a third Samantha environment. GitHub Actions is CI only. ChatGPT coordinates using only capabilities and data actually available in the current session.

**Status:** HISTORICAL STAGING ARTIFACTS — traversal/caller/API source and CI tests exist in this branch; no service deployment or ChatGPT runtime invocation is approved or verified.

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

At the original baseline, TestAccount did not contain the GKB implementation. The current gkb-canonical-provider.mjs adapts the GKB canonical-search function through an injected, read-only provider interface. The CI integration test imports the actual GKB canonical-search module from a pinned GKB source SHA and exercises it with synthetic canonical fixture records. This is module-level integration evidence, not a live production checkout or full-corpus runtime benchmark.

## Validation

Run from this directory:

```sh
npm test
```

GitHub Actions workflow: `.github/workflows/rel-staging-tests.yml` (branch `TestAccount`).

## GKB-backed provider adapter

`gkb-canonical-provider.mjs` adapts the actual GKB canonical-search function to the REL read-only provider contract. It does not copy GKB source into this branch and does not expose any write operation.

Create the provider by injecting the canonical search function from the GKB owner branch:

```js
import { searchCanonicalClaims } from '<GKB owner branch>/GKB/adapter/canonical-search.mjs';
import { createCanonicalGkbProvider } from './gkb-canonical-provider.mjs';

const provider = createCanonicalGkbProvider({
  searchCanonicalClaims,
  domainsRoot: '<GKB owner branch>/GKB/domains',
  pageSize: 1000
});
```

The adapter:
- Loads a bounded, in-memory snapshot by paging through the GKB canonical-search result envelope (maximum page size 1,000)
- Rejects inconsistent pagination, duplicate claim IDs, malformed result envelopes, and corpus-count changes during snapshot loading
- Implements exact ID lookup, stored-edge incoming lookup, and conflict-group lookup
- Preserves complete records, provenance, `sourceRecord`, and unknown top-level fields returned by GKB
- Excludes staging/review/preview records because the GKB canonical-search module reads canonical domain claim files only
- Returns cloned records and exposes no canonical write API

The snapshot is cached per provider instance. Create a new provider instance to load a fresh canonical snapshot. A corpus change during a paginated load causes a fail-closed error; the caller must create a new provider and retry.

### Integration validation

The integration test imports the actual GKB canonical-search source from the pinned owner-branch snapshot:

`e0edb39b562f510e51ba25f79dde5cca84fbf760`

The GitHub Actions workflow checks out only the two required GKB adapter files into a separate `gkb-source/` path with credentials disabled, then runs:
- `npm run test:unit` — REL traversal unit/contract tests
- `npm run test:integration` — actual GKB canonical-search + REL provider + traversal tests

This is an executable module-level integration test against a pinned GKB snapshot. It does not merge branches, change GKB, or prove production ChatGPT runtime integration. When the GKB owner branch changes, update the pinned SHA only after a fresh GKB contract review and corresponding integration validation.


## Revision-aware REL runtime caller

`rel-runtime-caller.mjs` connects the existing traversal core to the GKB provider through an injected host loader:

- `getCurrentGkbRevision()` resolves the current GKB branch HEAD for every invocation.
- `loadGkbRuntime({ revision })` loads the canonical-search module and canonical domains from exactly that immutable commit.
- The caller verifies the loaded revision against the resolved HEAD before building a provider snapshot.
- Default snapshot TTL is 5 minutes. A changed GKB HEAD triggers immediate refresh; TTL expiry also refreshes; `refreshSnapshot()` and `forceRefresh: true` provide explicit refresh.
- If HEAD resolution, module loading, revision verification, or snapshot loading fails, the caller fails closed rather than silently serving an old snapshot.
- Runtime metadata records the GKB SHA, revision-check time, snapshot load time/age, TTL, refresh reason, and provider snapshot details.

Example:

```js
import { createRelRuntimeCaller } from './rel-runtime-caller.mjs';

const relCaller = createRelRuntimeCaller({
  getCurrentGkbRevision: async () => resolveGkbBranchHeadSha(),
  loadGkbRuntime: async ({ revision }) => loadGkbCheckoutAt(revision),
  maxSnapshotAgeMs: 5 * 60 * 1000
});

const response = await relCaller.invoke({
  seedClaimIds: ['CLAIM-ID'],
  direction: 'both',
  maxDepth: 3,
  maxClaims: 50
});
```

The two host functions above are integration dependencies, not supplied GitHub plugin operations. The repository does not yet contain a real GitHub-backed checkout loader or a verified ChatGPT plugin execution bridge.

See `CHATGPT-GITHUB-PLUGIN-RUNTIME-CONTRACT.md` for the explicit boundary: the Node.js caller is testable in a Node-capable host, but ordinary ChatGPT GitHub file/search access does not itself prove Node module execution, filesystem mounting, or persistent in-memory state across turns. Therefore direct ChatGPT/GitHub plugin runtime integration remains NOT VERIFIED.


## Historical authenticated HTTP API artifact — NOT APPROVED FOR DEPLOYMENT

The following API implementation notes are retained only to document prior experimental work. They do not authorize a backend, endpoint, server, hosting, deployment, credentials, or ChatGPT connector.

The staging HTTP service exposes only two routes:

- GET /v1/health — minimal process health; no secrets or canonical data.
- POST /v1/rel/traverse — authenticated read-only REL traversal.

The traversal endpoint requires Authorization: Bearer <token> and Content-Type: application/json. The request accepts only:

- seedClaimIds — 1–10 unique non-empty strings, each at most 256 characters.
- direction — incoming, outgoing, or both (default both).
- maxDepth — integer 1–3 (default 3).
- maxClaims — integer from seed count to 50 (default 50).
- forceRefresh — boolean (default false).

Unknown fields are rejected. In particular, this API does not accept account data, arbitrary paths, repository names, shell commands, or GKB write operations. A successful response contains the REL result plus the GKB revision and snapshot freshness metadata. Runtime failures return a generic 503 response; internal exception details are not returned to the caller.

### Local staging configuration

Required environment variables:

- SAMANTHA_REL_API_TOKEN — random secret with at least 32 UTF-8 bytes.
- SAMANTHA_GKB_GIT_DIR — path to a local clone of the official Samantha repository.

Optional:

- GITHUB_READ_TOKEN — read-only GitHub token to reduce unauthenticated API rate-limit exposure.
- SAMANTHA_GKB_SNAPSHOT_TTL_MS — positive snapshot TTL in milliseconds; default 300000 (5 minutes).
- SAMANTHA_RUNTIME_HOST — bind address; default 127.0.0.1.
- SAMANTHA_RUNTIME_PORT or platform PORT — port; default 8787.

Start locally with npm start.

The resolver checks the official repository's GKB branch HEAD through the GitHub API on every REL invocation. The loader then requires that exact commit to exist in the configured local Git clone, verifies the clone's origin URL, creates a detached worktree at the exact SHA, imports GKB/adapter/canonical-search.mjs, and loads the canonical snapshot from GKB/domains. The temporary worktree is removed after the provider has materialized the complete read-only snapshot.

**Important freshness/deployment boundary:** the service does not run git fetch or mutate repository refs. The operator/deployment process must keep the local clone's object database current and fetch the GKB branch using an appropriately restricted read-only credential. If the resolved SHA is absent locally, the service fails closed; it does not fall back to an older snapshot.

### Historical security notes — not a deployment guide

The deployment-oriented notes below are superseded by the controlling two-environment architecture and must not be used to deploy this service.

- Bind to loopback/private networking and place the service behind an HTTPS reverse proxy or managed HTTPS ingress before any remote use.
- Historical note only: do not provision a deployment secret manager or deploy these credentials. Never place tokens in Git, fixtures, logs, or ChatGPT instructions.
- Apply platform-level TLS, ingress allowlisting, request timeouts, secret rotation, monitoring, and distributed rate limiting before production.
- The included rate limiter is process-local and is not a substitute for gateway-level controls.
- No production deployment, persistent cross-process cache, SJI account storage, SDE, or ChatGPT Project connector is included in this staging change.

This API is a historical backend execution artifact and is outside the accepted architecture. Do not configure a ChatGPT connector/MCP integration or an authenticated endpoint for it. No hosted service or third environment is permitted.
