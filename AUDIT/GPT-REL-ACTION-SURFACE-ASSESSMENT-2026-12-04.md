# Samantha GPT Custom Execution / Action Surface Assessment — 2026-12-04

**Task ID:** `GPT-REL-ACTION-SURFACE-ASSESSMENT-2026-12-04`  
**Date:** 2026-12-04 (WIB)  
**Repository:** `gamesloricca-afk/SamanthaTheTower`  
**Implementation branch:** none (read-only assessment)  
**Governing/reporting branch:** `AUDIT`  
**Status:** PLATFORM CAPABILITY VERIFIED IN PRINCIPLE; THE USER'S SAMANTHA GPT CONFIGURATION IS NOT ACCESSIBLE / NOT VERIFIED. No GPT configuration was changed.

## 1. Authorization and scope

Project Owner replied “oke, lakukan” to the proposed next step: inspect whether the intended Samantha GPT configuration provides a supported custom execution/action surface that could invoke the REL Node reference caller.

Scope:
- Re-check project governance and current branch heads.
- Inspect repository/runtime contract and available GitHub connector operation surface.
- Verify current official OpenAI documentation for GPT Actions and their limitations.
- Record whether the exact Samantha GPT configuration can be inspected from this session.
- Recommend a bounded next step.

Not authorized/performed:
- No changes to Samantha GPT Builder configuration.
- No new external server, API, cloud function, or deployment.
- No credentials, API keys, OAuth secrets, or endpoint domains created.
- No changes to TestAccount, GKB, SJI, SDE, or production runtime.
- No PR, merge, or publishing.

## 2. Governance preflight

Repository: `gamesloricca-afk/SamanthaTheTower`.

Verified HEADs at start of assessment:
- `AUDIT`: `87be39b4b39e30532c5899051ff269c28908b7f6`.
- `TestAccount`: `0d884be1f02536ebfd01dbf5d3093fb734335526`.
- `GKB`: `e0edb39b562f510e51ba25f79dde5cca84fbf760`.

The current `AUDIT/MasterPrompt.md` was fetched and its SHA verified as `0bff1d5ce5de0c5da3a2df02ad8cd66a6a9777a5`, unchanged from the previous runtime-caller task. Project checkpoint, progress, changelog, decision log, and REL runtime caller report were reviewed. The last REL status is:
- Node reference caller and snapshot freshness: CI verified.
- Direct ChatGPT/GitHub plugin execution: not verified.
- Samantha operational acceptance: not met.

No branch head moved during preflight.

## 3. Available GitHub connector surface

The GitHub connector actions available to this assistant include repository search, branch/commit inspection, file reads, file writes, workflow run/job/log inspection, and other GitHub REST/GraphQL operations.

The inspected action catalog does not expose a general-purpose facility to:
- execute arbitrary Node.js source from a repository;
- import `REL/staging/rel-runtime-caller.mjs` as a running module;
- mount an immutable GKB checkout as a local filesystem for `domainsRoot`;
- maintain a process-local provider instance across ChatGPT turns.

Repository file retrieval is a data-access operation, not a code-execution operation. The currently available GitHub connector surface is not itself a runtime host for the REL module.

## 4. Official OpenAI platform capability

Official OpenAI documentation confirms that GPT Actions can connect a GPT to an externally hosted REST API using an OpenAPI schema and configured authentication:

- OpenAI Help Center, “Configuring actions in GPTs”: `https://help.openai.com/en/articles/9442513-configuring-actions-in-gpts`.
- OpenAI Developers, “GPT Actions”: `https://developers.openai.com/api/docs/actions/introduction`.
- OpenAI Developers, “Getting started with GPT Actions”: `https://developers.openai.com/api/docs/actions/getting-started`.
- OpenAI Developers, “GPT Actions library”: `https://developers.openai.com/api/docs/actions/actions-library`.

The official documentation describes GPT Actions as HTTP API calls to services outside ChatGPT. A Node.js service can therefore be invoked indirectly if it is deployed behind an HTTPS API endpoint with an OpenAPI schema. GPT Actions do not provide a way to execute a repository's local Node module inside the GPT runtime.

Important compatibility restriction in the current official Help Center documentation:
- A GPT can use either Apps or Actions, but not both at the same time.
- Actions require an API specification and an available endpoint, plus an allowed action domain and supported authentication.
- Workspace domain allowlists can prevent action execution.
- Actions may require user approval depending on method/operation settings.
- The documentation also describes product/workspace migration and availability caveats; exact eligibility is account/workspace dependent.

Therefore, if Samantha's GitHub repository connection is configured as an App, replacing or supplementing it with a Custom GPT Action may be incompatible within the same GPT. This must be checked in the actual GPT configuration; do not assume the GitHub integration type.

## 5. Candidate architecture if Custom GPT Actions are available

A supported architecture would be:

```
Samantha GPT
  └── GPT Action (HTTPS + OpenAPI + auth)
        └── REL Runtime API (hosted Node service)
              ├── Resolve configured GKB branch HEAD
              ├── Load immutable GKB revision
              ├── Verify loaded SHA
              ├── Build/read canonical snapshot
              ├── Apply snapshot freshness policy
              ├── Run REL traversal
              └── Return claims + provenance + freshness metadata
```

The hosted service would invoke the existing `rel-runtime-caller.mjs`; it must not expose arbitrary repository paths or a generic shell/command endpoint.

Proposed narrow API contract (design only; not implemented):
- `POST /v1/rel/traverse`: accepts seed claim IDs, direction, depth, and claim limit; returns traversal result plus GKB SHA and snapshot metadata.
- `GET /v1/rel/health`: returns service health and deployed code revision, without exposing secrets or canonical account data.
- Optional `POST /v1/rel/refresh`: privileged refresh endpoint, if operationally necessary. Prefer automatic SHA/TTL refresh in the traversal call and avoid a public refresh endpoint unless there is a clear use case.

Required controls before deployment:
- Authentication (API key or OAuth as appropriate); no secrets in repository or GPT instructions.
- HTTPS only and explicit domain allowlisting.
- Strict request schema and seed/limit bounds.
- GKB branch allowlist (initially fixed to `GKB`) and immutable commit pinning.
- Resolve HEAD every invocation; refresh on SHA change or TTL expiry; fail closed on unresolved/mismatched revisions.
- No write capability to GKB.
- Rate limits, request-size limits, timeouts, structured audit logs, and secret redaction.
- Return provenance, conflicts, truncation/missing-target flags, and freshness metadata.
- Tests against real GKB module plus fixtures; full corpus benchmark before production use.

This design introduces an externally hosted service and operational dependency. It is not a zero-infrastructure extension of GitHub file search.

## 6. Evidence classification

### Verified Fact
- The GitHub connector tool surface available in this assistant exposes repository read/search and GitHub management actions, but no general arbitrary Node execution action.
- Official OpenAI documentation supports GPT Actions that call external REST APIs via OpenAPI and configured authentication.
- Official Help Center documentation states a GPT can use either Apps or Actions, not both simultaneously.
- The REL Node caller requires injected GitHub HEAD resolution and a loader that provides the exact GKB revision's module and filesystem path.

### Inference
- An HTTPS API service hosting the Node caller is a viable bridge between GPT Actions and REL.
- If Samantha's GitHub access is configured as a ChatGPT App, using a GPT Action in the same GPT may be blocked by the Apps-versus-Actions restriction.

### Unknown
- Whether the user's specific Samantha GPT has an Actions section configured.
- Whether its GitHub connection is an App, an Action, or another integration mechanism.
- Whether the user's account/workspace allows custom action domains and the required authentication.
- Whether the exact Samantha GPT is eligible for custom Actions under current account/workspace/model settings.
- Whether the user is willing to operate an external HTTPS runtime service.

### Unsupported
- That the current Samantha GPT already has a custom action endpoint.
- That the GitHub connector itself can execute the REL Node module.
- That a GPT Action can invoke a local repository file without an external API host.
- That REL is now callable from the Samantha GPT.

## 7. Assessment result

**There is a supported platform bridge in principle, but it is an external REST API action—not in-GPT Node execution.**

The exact Samantha GPT configuration cannot be inspected through the repository connector or the GitHub actions exposed to this assistant. No tool in the current session grants read access to GPT Builder's private configuration. Accordingly, no claim is made that Samantha already has this capability or that it is eligible to add it.

## 8. Required next verification from the GPT owner

To decide the compatible route, the owner must provide a view/export of the Samantha GPT's Configure page showing only:
1. Whether the GPT currently has Apps enabled/connected or Custom Actions configured.
2. Whether an Actions section exists and whether any action is already defined.
3. Whether workspace action-domain restrictions are shown.

Do not provide API keys, OAuth client secrets, bearer tokens, or other credentials. Redact private URLs if they contain secrets.

If the GPT uses Apps (including a GitHub App) and cannot use Actions simultaneously, the next architecture decision is whether to replace the GitHub App connection with a single external middleware Action that provides both repository retrieval and REL traversal, or keep the GitHub App and defer REL code execution until another supported app/tool execution surface is available. This choice requires owner approval because it changes Samantha's integration architecture.

## 9. Final status and next step

- **Platform capability:** VERIFIED IN PRINCIPLE (GPT Actions can call external REST APIs).
- **Exact Samantha GPT configuration:** UNKNOWN / NOT INSPECTABLE FROM THIS SESSION.
- **Direct Node execution in GitHub connector:** NOT AVAILABLE IN THE INSPECTED TOOL SURFACE.
- **External REL runtime API:** DESIGN ONLY; not deployed.
- **Repository changes:** AUDIT documentation only; TestAccount/GKB unchanged.
- **Samantha:** NOT OPERATIONAL.

Next step: owner supplies a redacted Configure-page view/export so the actual Apps-versus-Actions state can be established before selecting the integration route.


## 10. Owner clarification — product model and superseded screenshot request (2026-12-04)

The Owner clarified that this decision had already been made: Samantha is a ChatGPT-based assistant used through normal chat in a ChatGPT Project, not a standalone application. The earlier request in section 8 for a GPT Builder Configure-page screenshot is withdrawn and must not be repeated as a prerequisite.

This clarification does not establish that a Project can already invoke an arbitrary external API. The remaining engineering work is to expose the backend through a supported connector/MCP integration, configure authentication, and verify a real call from the existing ChatGPT Project. The connector path and account/workspace eligibility remain unverified until tested; they are not a reason to reopen the agreed product model.

The subsequent REL Runtime API staging implementation is recorded in AUDIT/REL-RUNTIME-API-001-STAGING-IMPLEMENTATION-2026-12-04.md. That implementation is not deployed and does not itself connect the ChatGPT Project.


## Superseding Owner decision — no externally hosted GPT Action endpoint (2026-12-04)

The Project Owner has selected a strict two-environment architecture: ChatGPT + GitHub only. The earlier section discussing GPT Actions as a candidate architecture requiring an externally hosted REST API is retained as platform-capability research only and is **not an approved Samantha architecture**. Do not configure or recommend an Action that depends on a separately hosted endpoint, server, cloud function, or backend. The same applies to MCP/connector proposals that require an independently hosted service.

ChatGPT is the user-facing interaction and analysis environment; GitHub stores Samantha artifacts. A GitHub connector can provide only the operations it actually exposes. It does not make repository Node.js modules executable in ChatGPT or create a persistent runtime. REL invocation must use a capability demonstrated within this boundary; otherwise it remains unavailable/unsupported and Samantha must disclose that limitation. No server or deployment is to be introduced to close the gap.
