# REL Runtime Caller and Snapshot Freshness — 2026-12-04

**Task ID:** `REL-CHATGPT-RUNTIME-CALLER-2026-12-04`  
**Date:** 2026-12-04 (WIB; exact repository operation time is recorded by GitHub commit metadata)  
**Repository:** `gamesloricca-afk/SamanthaTheTower`  
**Implementation branch:** `TestAccount`  
**GKB source branch:** `GKB` (read-only)  
**Reporting branch:** `AUDIT`  
**Status:** Node reference caller IMPLEMENTED; CI validation in progress at report creation; direct ChatGPT/GitHub plugin execution NOT VERIFIED / BLOCKED by missing execution bridge.

## 1. Authorization and scope

The Project Owner instructed “Lakukan” for the next stage: connect the REL adapter to a REL caller in the ChatGPT/GitHub plugin environment, including snapshot freshness.

Authorized implementation scope applied:
- Add a revision-aware REL caller and tests under `REL/staging/` on `TestAccount`.
- Document the ChatGPT/GitHub plugin execution boundary and required host contract.
- Run the existing REL staging workflow and validate results.
- Record progress and evidence on `AUDIT`.

Explicit exclusions retained:
- No GKB writes or canonical-data changes.
- No merge, PR, deployment, production configuration change, or branch deletion.
- No claim of direct plugin execution or Samantha operational acceptance without evidence.

## 2. Governance and branch preflight

- Re-read `AUDIT/MasterPrompt.md` at blob `0bff1d5ce5de0c5da3a2df02ad8cd66a6a9777a5` in numbered ranges covering lines 1–850. Sections 2.3, 4, 5.3, 7–9, 11–16 govern REL contract, ownership, runtime architecture, data integrity, failure handling, testing and operational claims.
- AUDIT HEAD at preflight: `499b828c616e761543c0ae27187e848db4feadf4`.
- TestAccount HEAD at preflight: `eb172a97505521cdb3755949e91fd0bb140945e4`.
- GKB HEAD: `e0edb39b562f510e51ba25f79dde5cca84fbf760`.
- TestAccount changed by one prior migration documentation commit since the previously recorded anchor `527b9e...`; compare showed only `MIGRATION/BRANCH-PRESERVATION-MANIFEST-2026-12-04.md`. The latest preflight HEAD includes that selective-review update. No migration action was part of this REL task.
- GKB was inspected read-only. No GKB branch movement or file changes were made.

## 3. Verified runtime boundary

The existing GKB provider is a Node.js module that requires:
- an imported `searchCanonicalClaims` function;
- a filesystem `domainsRoot` pointing at canonical GKB domain claim files.

The GitHub connector surface inspected for this task provides repository branch/search/file operations. It does not expose a demonstrated capability to execute arbitrary Node.js modules in the ChatGPT conversation runtime, import the GKB module as executable code, mount a GKB checkout as a filesystem, or preserve a process-local provider cache across ChatGPT turns.

Therefore, **repository access is not equivalent to module execution**. A Node caller can be implemented and tested, but direct invocation from a ChatGPT/GitHub plugin turn is not established by the currently available connector contract.

## 4. TestAccount implementation

Added:
- `REL/staging/rel-runtime-caller.mjs`
- `REL/staging/rel-runtime-caller.test.mjs`
- `REL/staging/CHATGPT-GITHUB-PLUGIN-RUNTIME-CONTRACT.md`

Updated:
- `REL/staging/package.json` — includes runtime freshness tests in `test:unit`.
- `REL/staging/README.md` — documents caller dependencies, freshness policy, and ChatGPT/plugin execution boundary.
- `REL/staging/relationship-gkb-integration.mjs` — exercises the runtime caller with the actual pinned GKB canonical-search module and synthetic canonical fixture records.

The runtime caller receives two host dependencies:
1. `getCurrentGkbRevision()`: resolves the current GKB branch HEAD SHA.
2. `loadGkbRuntime({ revision })`: loads the GKB canonical-search module and canonical domain directory from exactly that immutable revision.

It rejects invalid SHAs and rejects a loaded runtime whose revision differs from the resolved branch HEAD. It then creates the existing read-only provider and calls the existing REL traversal core.

## 5. Snapshot freshness policy implemented

- Default maximum snapshot age: 5 minutes (configurable).
- Resolve the current GKB branch SHA on every REL invocation.
- Reuse the in-memory snapshot only if the SHA is unchanged and the snapshot is within TTL.
- Refresh immediately when GKB HEAD changes.
- Refresh on TTL expiry, even when the SHA is unchanged.
- Support explicit `refreshSnapshot()` and per-call `forceRefresh: true`.
- Build and validate a replacement snapshot before swapping it into active use.
- If HEAD resolution, runtime loading, revision validation, or canonical snapshot loading fails, fail closed; do not silently use an older cached snapshot.
- Include the GKB revision, revision-check time, snapshot load time/age, configured TTL, refresh reason, and provider snapshot metadata in the response.
- A concurrent refresh revision mismatch is rechecked rather than returning a snapshot for a different SHA.

Snapshot storage is process-local and in-memory. A process restart discards it. This is not persistent cross-turn cache for the ChatGPT product.

## 6. Validation evidence

At report creation:
- First runtime caller workflow run `47246068457` completed SUCCESS.
- It checked out TestAccount code commit `6b44df0838a3b3a1e332f310843166660b3276d5` and pinned GKB source `e0edb39b...`.
- Logs showed 17 unit tests passed (10 traversal + 7 runtime freshness), 0 failed, and 3 actual GKB adapter integration tests passed, 0 failed.
- A further integration test was then added to exercise the revision-aware caller using the actual GKB canonical-search module. A second CI run was triggered for the new latest commit; its terminal result is to be appended after verification.

Test coverage for runtime freshness includes:
- snapshot reuse while revision and TTL remain valid;
- immediate refresh on GKB HEAD change;
- TTL expiry refresh;
- explicit refresh;
- loaded revision mismatch fail-closed;
- unavailable/invalid HEAD fail-closed;
- forced refresh.

The additional actual-GKB integration test uses the pinned GKB canonical-search source and synthetic canonical fixture files. It does not use the full 5,283-record production corpus or a live GitHub-backed checkout loader.

## 7. Classification

### Verified Fact
- Node reference caller and freshness policy are implemented on TestAccount.
- First CI run `47246068457` passed with 17 unit tests and 3 integration tests.
- The GKB canonical-search module is available to CI at pinned SHA `e0edb39b...`.
- GKB remains unchanged.

### Inference
- The Node caller can serve as a runtime bridge when a host can resolve GitHub HEAD, check out the exact GKB commit, import its module, and expose its filesystem path.

### Unknown
- Whether the user's intended Samantha GPT configuration exposes any custom code-execution facility beyond GitHub repository read/search.
- Whether a supported ChatGPT plugin-native execution or custom action can be added to that exact configuration.
- Live GitHub HEAD resolver and immutable-revision checkout loader behavior outside CI.

### Unsupported
- That the ChatGPT GitHub plugin can directly execute `rel-runtime-caller.mjs`.
- That the provider cache persists between ChatGPT turns.
- That REL is now operational in the user's Samantha GPT.

## 8. Remaining blocker and next action

**Blocker:** no verified execution bridge from ChatGPT's GitHub repository tools to the Node.js caller.

To finish true ChatGPT runtime wiring, the target GPT/plugin must expose a supported callable execution surface that can:
1. resolve GKB branch HEAD;
2. fetch or mount the exact immutable GKB revision and canonical records;
3. execute the REL traversal implementation or an approved equivalent;
4. return traversal and freshness metadata to the ChatGPT turn.

If the target GPT has only GitHub search/read actions, this Node module cannot be invoked directly. Do not disguise a model-mediated sequence of file reads as execution of the REL module.

## 9. Non-actions and status

- No GKB branch, canonical claim, GKB adapter, schema, workflow, or documentation was modified.
- No SJI, SDE, SOP, production runtime configuration, PR, merge, deployment, or branch ref was changed.
- REL Node reference caller: IMPLEMENTED; CI validation of the latest integration extension pending at report creation.
- ChatGPT/GitHub plugin direct caller: NOT VERIFIED / BLOCKED.
- Samantha remains **NOT OPERATIONAL** under MasterPrompt end-to-end acceptance criteria.

## 10. Final CI and post-write verification — 2026-12-04

- Second workflow run: `47246206622`, job `144750001636`, conclusion **SUCCESS**.
- Exact TestAccount code commit checked out: `0d884be1f02536ebfd01dbf5d3093fb734335526`.
- Exact pinned GKB source checked out: `e0edb39b562f510e51ba25f79dde5cca84fbf760`.
- Node/npm: Node `24.22.3`, npm `11.19.1`.
- Unit suite: **17 passed / 0 failed / 0 skipped**.
- GKB integration suite: **4 passed / 0 failed / 0 skipped**. The fourth test confirms the revision-aware caller invokes REL through the actual GKB canonical-search module with synthetic canonical fixture records.
- This validates the Node reference caller and module integration in CI. It does not validate a live GitHub HEAD resolver/checkout loader, direct ChatGPT plugin execution, persistent cross-turn state, or full-corpus performance.
- TestAccount compare from preflight HEAD `eb172a97505521cdb3755949e91fd0bb140945e4` to final HEAD `0d884be1f02536ebfd01dbf5d3093fb734335526` is recorded separately after post-write ref verification; the implementation changes are confined to REL staging files.
- Direct ChatGPT/GitHub plugin invocation remains **NOT VERIFIED / BLOCKED**; no production configuration surface was changed.


## Superseding Owner decision — Node caller is historical staging, not a deployment target (2026-12-04)

The Project Owner has selected ChatGPT + GitHub as the only two environments and explicitly prohibited a separate server/backend/runtime host. The Node.js caller documented here remains a TestAccount staging/reference implementation and CI evidence only. It must not be deployed behind an external host or treated as the required production path. The injected host functions and local GKB checkout are not capabilities provided merely by GitHub repository access or a normal ChatGPT conversation.

Future REL use must be assessed against capabilities actually available inside ChatGPT and GitHub. If the ChatGPT session cannot execute the Node module or access the necessary canonical artifacts through supported tools, direct REL traversal remains unsupported; Samantha should use available GKB evidence and explain the limitation rather than introduce a third environment. No code on TestAccount is changed by this addendum.
