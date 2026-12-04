# Samantha Distribution & Security Readiness Audit

- **Task ID:** `SAM-DIST-SECURITY-READINESS-AUDIT-2026-12-04`
- **Audit timestamp:** 2026-12-04 09:26:35 WIB (UTC+07:00)
- **Repository:** `gamesloricca-afk/SamanthaTheTower`
- **Target/reporting branch:** `AUDIT`
- **AUDIT preflight HEAD:** `a250906ad5479c1817f4a219602e6568112c5c2d`
- **AUDIT branch verification:** identical to the previously recorded HEAD at preflight (0 ahead / 0 behind).
- **MasterPrompt:** `AUDIT/MasterPrompt.md`, blob SHA `0bff1d5ce5de0c5da3a2df02ad8cd66a6a9777a5`, fetched in full (786 lines; sections 1–16). Repository/GitHub policy section 5 and SJI ownership section 2.2 were specifically reviewed.
- **Prior architecture decision:** `AUDIT/SAMANTHA-DISTRIBUTION-UX-ARCHITECTURE-2026-12-04.md`, blob SHA `6cf1fe2a47e37a239638b6134065a2a9114696ff`.
- **Scope authorized:** read-only assessment of repository licensing, GitHub access/permissions, ChatGPT Project sharing, official-source runtime access, and SJI/account tenant isolation; record findings and next gates on AUDIT.
- **Out of scope:** changing licenses, repository/branch permissions, collaborators, GitHub App/token configuration, ChatGPT Project settings, code, runtime, hosting, account data, or any non-AUDIT branch.

## 1. Executive summary

**Overall result: PARTIAL READINESS — key distribution and security gates remain unresolved.**

The official repository is public, so ordinary readers can already read it without becoming GitHub collaborators or obtaining a token. The seven active branches are currently unprotected, no repository rulesets were returned, and no root-level license was found. The current GitHub connector identity is the repository owner and has Admin permission; it is not a safe least-privilege runtime identity.

ChatGPT Projects support a useful Reader/Owner split through Chat access versus Edit access, but a shared Project is a collaborative workspace: members can see shared chats, files, and instructions. It is not a per-user private account-data boundary and has plan-dependent collaboration limits.

SJI has a written isolation requirement and a UAP validator/manifest artifact on TestAccount, but no tenant-aware storage, authentication, persistence, or cross-user isolation implementation was found in the inspected files. The existing REL Node caller is a staging reference implementation with injected host dependencies; a real GitHub-backed loader and direct ChatGPT runtime invocation remain unverified.

**Do not declare the distribution architecture operational yet.** The most important blockers are license/third-party rights, least-privilege runtime identity, branch governance, Project distribution model, and SJI tenant isolation.

## 2. Repository and branch preflight

### 2.1 Repository facts

- Repository visibility: **public**.
- Default branch: `main`.
- Repository owner: `gamesloricca-afk`.
- The repository metadata endpoint reports the authenticated connector's permission as `admin=true`.
- The authenticated GitHub connector login is `gamesloricca-afk`; the owner permission endpoint independently reports `admin`.
- The collaborator roster could not be enumerated through the available GitHub connector surface. Therefore, this audit does **not** assert that the owner is the only account with write access.
- Root directory of `main` was listed. No `LICENSE`, `LICENSE.md`, `LICENSE.txt`, `COPYING`, or `NOTICE` file was present at the root. Direct checks for those root paths returned 404. Repository code search for license declarations returned no matching result.

### 2.2 Current branch inventory

| Branch | HEAD SHA | Branch API protected |
|---|---|---|
| `main` | `4cb2c1424cb4689ace1c8d4cba234181b45f7cd3` | false |
| `GKB` | `e0edb39b562f510e51ba25f79dde5cca84fbf760` | false |
| `AUDIT` | `a250906ad5479c1817f4a219602e6568112c5c2d` | false |
| `SDE` | `5bae96a6a14469669112735ae25f3eb4a6ab1141` | false |
| `SJI` | `743c73938735d08465c51f4fb20eacb8ca5c842b` | false |
| `SOP` | `fc7486f07f05e21638c47c100d48b1fa161b307c` | false |
| `TestAccount` | `0d884be1f02536ebfd01dbf5d3093fb734335526` | false |

A repository rulesets query returned an empty list. The branch API reports `protected:false` for all seven branches. The dedicated branch-protection detail endpoint returned 403 for this connector, so individual rule detail could not be inspected; the branch flags and empty ruleset list are the evidence used here.

### 2.3 Access interpretation

- **Verified:** anonymous/public readers do not need to be collaborators to read this public repository.
- **Verified:** the currently connected GitHub identity has Admin access. This is a privileged owner identity, not a read-only runtime identity.
- **Unknown:** whether any additional collaborators, deploy keys, or external GitHub Apps have write access; the collaborator-list endpoint was not exposed by the connector.
- **Design requirement:** do not reuse the owner/Admin connector identity or its credentials for Samantha's end-user runtime.

## 3. Licensing and redistribution

### 3.1 Official Samantha repository

No repository-wide license file or explicit repository license declaration was found on `main`. GitHub's licensing guidance states that, without a license, default copyright applies; public visibility permits viewing and forking on GitHub, but does not grant general rights to reproduce, distribute, or create derivative works outside the permissions provided by GitHub's service.

This is a material conflict with the intended Developer path if users are expected to download, modify, and redistribute their own copies. Forking within GitHub and downloading a repository are not equivalent to having a broad license to publish modified copies elsewhere.

### 3.2 Third-party material inside the repository

The TestAccount tree includes vendored `TheTowerData/upstream/thetowersdk/0.14.1` material:

- `TheTowerData/upstream/thetowersdk/0.14.1/LICENSE`, blob SHA `ff8c2c952a7485ca43e0d02ee1cc19641bd9daa6`, declares MIT for TheTowerSDK.
- `TheTowerData/upstream/thetowersdk/0.14.1/NOTICE`, blob SHA `bbf3f72a96f98f37b586bae96a51b806d372beb0`, identifies third-party components and sources.
- The NOTICE identifies zod under MIT and tower-idle-toolkit under ISC.
- The NOTICE describes The Tower: Effective Paths spreadsheet material as included as a community reference, but does not provide a specific license grant for that spreadsheet content.
- The NOTICE describes lab-category extraction work and asset-reassembly methods adapted from private repositories with permission, while stating that license terms remain to be formalized.

The upstream SDK's MIT license does not automatically grant rights over every third-party dataset, spreadsheet, private-repository contribution, game asset, or other material included in the wider Samantha repository.

### 3.3 Finding and recommendation

**Finding:** repository-wide licensing is BLOCKED pending a provenance/rights review.

Do not add one blanket license to the entire Samantha repository yet. First create a file/path-level rights inventory that distinguishes:
1. Samantha-authored code and documentation;
2. TheTowerSDK code covered by its own MIT license and accompanying NOTICE;
3. third-party code/data with MIT, ISC, or other explicit terms;
4. community spreadsheet-derived data whose permission/license scope needs confirmation;
5. private-source-derived methods/assets whose formal license terms remain unresolved;
6. game-owned or otherwise externally controlled material.

After that review, the owner can choose a license for the content they control and add explicit exceptions/attribution for third-party material. The license decision itself is not made by this audit.

**External references:**
- GitHub, Licensing a repository: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository
- GitHub Terms of Service, public repository license grant: https://docs.github.com/en/site-policy/github-terms/github-terms-of-service
- Upstream TheTowerSDK LICENSE and NOTICE are cited by repository path and blob SHA above.

## 4. GitHub access and official-source protection

### 4.1 Reader access

Because the official repository is public, the simplest Reader model is anonymous/read-only retrieval from public GitHub URLs. Readers should not be added as collaborators merely to read content.

For a personal-account repository, GitHub documents only owner and collaborator permission levels; collaborators can pull and push, and private personal-account repositories do not provide a collaborator read-only role. If a private repository with distinct read-only collaborators is ever required, an organization repository with the organization-level Read role is the more suitable permission model.

### 4.2 Runtime identity

The current ChatGPT GitHub connector is authenticated as `gamesloricca-afk` and has repository Admin permission. It also exposes write-capable repository actions in this session. This proves that the current connector context is privileged; it does **not** prove the Samantha production runtime uses this same identity.

For Samantha runtime:
- Prefer anonymous public reads when public source access and rate limits are sufficient.
- If authenticated access is required, use a dedicated GitHub App restricted to this one repository, with only repository Contents: Read-only and Metadata: Read-only permissions.
- Do not request Contents: write, Administration, Actions: write, Workflows: write, or other write scopes.
- Use short-lived installation tokens; never place an owner token in Project Instructions, prompts, user-visible files, or client-side code.
- Treat runtime permission as a technical enforcement boundary, not merely a prompt instruction.

GitHub documents that GitHub Apps can request read-only repository contents and that this does not permit editing repository contents or settings. GitHub also recommends minimum permissions.

### 4.3 Branch governance

All seven branches currently report unprotected, and no rulesets were returned. This does not make public readers able to push; it does mean the repository has no verified branch-level safeguard against a write-capable collaborator or privileged credential pushing directly.

Recommended owner-controlled hardening:
- Add rulesets or branch protection for `main`, `GKB`, `AUDIT`, `SJI`, `SDE`, `SOP`, and `TestAccount`.
- Require pull requests for protected branches and at least one approval by an authorized reviewer other than the author.
- Prevent administrators from bypassing the review requirement where supported.
- Restrict who can push; keep the official write set minimal.
- Disable force pushes and branch deletion.
- Require relevant CI/status checks on branches where workflows exist.
- Keep runtime credentials read-only even after branch protection is configured.

Branch protection is defense in depth. It is not a substitute for a runtime credential that lacks write permission.

**External references:**
- GitHub personal-account repository permissions: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/repository-access-and-collaboration/permission-levels-for-a-personal-account-repository
- GitHub organization repository roles: https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization
- GitHub protected branches: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
- GitHub App permissions: https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/choosing-permissions-for-a-github-app
- GitHub App read-only design: https://docs.github.com/en/apps/creating-github-apps/about-creating-github-apps/deciding-when-to-build-a-github-app

## 5. ChatGPT Project sharing and Reader UX

### 5.1 Supported access levels

Current OpenAI Help Center documentation describes two member access levels for shared Projects:

- **Chat access:** members can view and interact with Project chats, files, and instructions, but cannot invite others.
- **Edit access:** members can update instructions, upload or remove files, and invite others.
- The Project owner retains full control over instructions, files, membership, permissions, and deletion.

This maps to Samantha's intended model:
- Owner: Edit.
- Ordinary Samantha Reader: Chat.
- Do not give Reader users Edit access.

### 5.2 Important limitation: shared Project is shared context

Project members can view the shared Project's chats, files, and member list; all members can download files. Therefore, a shared Project is not an isolated per-user workspace. Any player account JSON, UAP, private experiment, or account-specific conversation placed in a shared Project may be visible to other members and may influence shared responses.

**Do not store multiple users' SJI data in one shared Samantha Project.**

For controlled membership, use **Only those invited** rather than **Anyone with a link**. OpenAI documents that an Anyone-with-a-link Project can be joined by any logged-in ChatGPT user who has the link.

### 5.3 Distribution scale

Project collaboration limits depend on the account/workspace plan. Shared Projects are collaboration spaces, not an unlimited public read-only product-distribution channel. A single shared Project is therefore suitable only for a controlled small cohort, not the default mass-distribution architecture.

For broad Samantha distribution, the safer candidate is:
- official Git remains the common public read-only knowledge source;
- each user operates in a separate private Project or other per-user ChatGPT context;
- each user's account data stays in that private context or a properly isolated SJI backend;
- shared Project collaboration is optional and only for groups that intentionally share all Project context.

The current session cannot inspect the user's actual Project sharing pane, member list, or current permission settings. This audit verifies documented product capabilities, not the configuration of the current Samantha Builder Project.

**External reference:**
- OpenAI Help Center, Projects in ChatGPT: https://help.openai.com/en/articles/10169521-projects-in-chatgpt

## 6. Runtime read-only status

### 6.1 Existing implementation evidence

On `TestAccount` HEAD `0d884be1f02536ebfd01dbf5d3093fb734335526`:
- `REL/staging/rel-runtime-caller.mjs`, blob SHA `122c0136d2611123ac8004a373984305650d39c3`, implements a revision-aware Node caller. It resolves the GKB SHA for every invocation, loads a snapshot for that revision, verifies the loaded revision, refreshes on SHA change/TTL/explicit refresh, and fails closed on loader errors.
- `REL/staging/CHATGPT-GITHUB-PLUGIN-RUNTIME-CONTRACT.md`, blob SHA `8af306258eabcb6bece6d24f39c931dde6e857ef`, states that the Node caller requires injected `getCurrentGkbRevision()` and `loadGkbRuntime({revision})` host functions.
- The contract explicitly says a real GitHub-backed checkout loader and direct ChatGPT plugin execution are not supplied or verified.
- The provider contract is read-only and exposes no canonical write operation, but the actual host/credential permission is outside the tested caller.

### 6.2 Finding

**Finding:** read-only behavior exists as a design and provider contract, but a production read-only GitHub runtime identity and live ChatGPT integration are NOT VERIFIED.

The current owner/Admin GitHub connector must not be treated as proof of a read-only Samantha runtime. The runtime needs a separate identity and an end-to-end test proving that attempted write operations are denied by GitHub, not merely omitted from the prompt or UI.

No runtime service, token, GitHub App, deployment, or ChatGPT setting was changed by this audit.

## 7. SJI account isolation and tenant boundaries

### 7.1 Ownership and protocol

MasterPrompt section 2.2 assigns player account/save data to SJI and universal knowledge to GKB. The SJI branch contains:
- `README.md`;
- `readme.md`;
- `SJI_PROTOCOL.md`, blob SHA `4dd0643fd03d3299f28a81701e44673529ca30d1`.

The SJI protocol requires account isolation, prohibits mixing accounts, prohibits publishing player-specific data, and says not to send raw account JSON to external services or repositories without a separate approved data path. It also explicitly states that the document is a protocol specification, not evidence that parser, validator, schema registry, or runtime integration is implemented.

### 7.2 Partial implementation evidence

On `TestAccount`:
- `SJI/Samantha_UAP_Validator.js`, blob SHA `2c429c1ecc3b2aef3df4fe76920cdeef3a13767c`, is a manifest-driven UAP validator with JSON parsing/extraction functions.
- `schemas/Samantha_UAP_Manifest.json`, blob SHA `e893bb3cd3ea1084cbd02381154620a88b6a9aa9`, defines the UAP/source schema.
- The inspected SJI directory contains only the validator file; the manifest is under `schemas/`.
- The validator source contains no tenant identifier, user ID, account ID, session boundary, authentication/authorization, storage/database, encryption, or persistence implementation.
- The TestAccount tree contains no SJI/UAP-named test file. No SJI test or runtime validation was run in this read-only audit.

### 7.3 Finding

**Finding:** SJI has a documented privacy/isolation requirement and partial local UAP validation artifacts, but tenant isolation and persistent account storage are NOT IMPLEMENTED/NOT VERIFIED by the inspected evidence.

A pure validator is not a multi-tenant data service. Do not claim that account data is isolated merely because the protocol says it must be.

### 7.4 Required implementation controls

Before storing persistent player data, design and test:
1. Authenticated principal-to-tenant binding; never trust a user-supplied tenant ID by itself.
2. Server-side authorization on every read/write/export/delete operation.
3. Tenant-scoped records and queries, with database row-level security or equivalent enforced partitioning.
4. Separation of raw uploaded JSON, interpreted UAP, provenance, and derived values.
5. Encryption in transit and at rest, with secrets/keys outside Git and Project Instructions.
6. Per-user retention, export, correction, and deletion behavior.
7. No raw account JSON in official Git, public issues, shared Projects, or shared logs.
8. Cross-tenant negative tests: User A cannot read, mutate, infer, or export User B's records, even with guessed IDs or manipulated request parameters.
9. Session-boundary tests proving a fresh user/session never inherits another player's UAP.
10. Audit logging that avoids recording raw sensitive account contents unnecessarily.

A private Project per user may provide a user-context boundary for manual use, but it is not proof of a durable backend, application-level authorization, or a production tenant database.

## 8. Findings register

| ID | Area | Finding | Status |
|---|---|---|---|
| F-01 | License | No root license; third-party notices include unresolved rights/terms | BLOCKED |
| F-02 | GitHub | Public read access works without collaborator membership | VERIFIED |
| F-03 | GitHub | All seven branches unprotected; no rulesets returned | VERIFIED |
| F-04 | GitHub | Current connector is owner/Admin, not least-privilege runtime | VERIFIED |
| F-05 | GitHub | Collaborator roster and external write grants not enumerable through current connector | UNKNOWN |
| F-06 | Project | Chat access supports Reader-like use; Edit grants instruction/file/invite changes | VERIFIED |
| F-07 | Project | Shared Project exposes shared chats/files/instructions; not a per-user SJI boundary | VERIFIED |
| F-08 | Project | Actual Samantha Project sharing configuration not inspectable here | UNKNOWN |
| F-09 | Runtime | Node caller and read-only provider contract exist in TestAccount staging | VERIFIED AS STAGING ARTIFACT |
| F-10 | Runtime | Live GitHub read-only loader and direct ChatGPT invocation not verified | BLOCKED/UNKNOWN |
| F-11 | SJI | Protocol mandates account isolation | VERIFIED AS DOCUMENTED REQUIREMENT |
| F-12 | SJI | UAP validator and manifest exist on TestAccount | VERIFIED AS PARTIAL ARTIFACT |
| F-13 | SJI | Tenant-aware auth/storage/isolation implementation not found | NOT VERIFIED / NOT IMPLEMENTED IN INSPECTED SJI ARTIFACTS |

## 9. Recommended decisions and next gates

No policy or implementation changes are made by this report. The following owner decisions are required before implementation:

1. **License:** approve a rights/provenance inventory first; decide which Samantha-authored files can receive a license and how third-party exceptions are represented. Do not apply a blanket license until unresolved NOTICE entries are cleared.
2. **GitHub protection:** approve branch rulesets/branch protection for all seven permanent branches and confirm the collaborator list manually.
3. **Project distribution:** decide whether to use a controlled small shared Project (Readers = Chat access, owner = Edit, Only those invited) or make per-user private Projects the default for broad distribution.
4. **Runtime identity:** approve a dedicated read-only GitHub App or anonymous public-read strategy; never reuse owner/Admin credentials.
5. **SJI storage:** approve a separate tenant-isolated SJI backend design before persistent account data is stored.

## 10. Audit execution and validation

- **Preflight branches/HEADs:** all seven refs verified as listed in section 2.2.
- **MasterPrompt:** full 786-line read; current blob SHA recorded above.
- **Checkpoint/progress/changelog/decision log:** latest versions fetched and reviewed.
- **Repository changes since prior preflight:** none at the start of this audit (AUDIT HEAD identical to prior recorded `a250906ad5479c1817f4a219602e6568112c5c2d`).
- **Files inspected:** AUDIT governance and distribution documents; repository root; SJI branch README/protocol; TestAccount SJI validator/manifest; TestAccount REL caller/runtime contract/README; upstream TheTowerSDK LICENSE/NOTICE.
- **External product/legal documentation:** GitHub licensing, GitHub permissions, protected branches, GitHub App permissions, and OpenAI Project sharing Help Center pages reviewed on 2026-12-04.
- **Tests/CI:** not run; this is a read-only architecture/security audit. No source code was modified.
- **Changes made by this task:** none to runtime, permission settings, license, code, canonical data, ChatGPT Project settings, or non-AUDIT branches. The audit report and its status summaries are documentation-only AUDIT updates.
- **Status:** AUDIT COMPLETE / IMPLEMENTATION GATES OPEN.


---

## Owner decision addendum — 2026-12-04

This addendum records owner decisions received after the original audit findings. It does not retroactively change what was verified during the original read-only audit, and it does not claim that any implementation has occurred.

### Decisions now recorded

1. **SJI storage boundary — superseding Owner decision:** official SJI source/code/schema remain in Owner-controlled Git. Each Client may optionally store that Client's own raw JSON, UAP, and account-linked records in a separate Client-owned private GitHub repository; a private ChatGPT environment is the contextual fallback for Clients without GitHub. This supersedes the earlier blanket prohibition on personal Git storage. Official Samantha Git, public/shared repositories, another Client's repository, and cross-user mixing remain prohibited account-data destinations.
2. **Distribution — approved direction:** per-user private ChatGPT Projects are the default broad-distribution context. Shared Projects must not hold multiple users' account data.
3. **Runtime identity — approved direction:** a dedicated read-only GitHub App is the target identity for ordinary end-user runtime, not for Developer workflows. No App was created or configured.
4. **Branch governance — approved direction:** branch protection/rulesets for all seven permanent branches are approved as a design direction. No branch rules or permissions were changed.
5. **License — unresolved:** no final license has been selected. A path-level rights/provenance inventory remains required before applying a license to Samantha-authored content or the repository as a whole.

### Updated decision state

| Gate | Owner decision | Implementation state |
|---|---|---|
| SJI account-data boundary | Approved: optional Client-owned private GitHub OR private per-user SJI storage; private ChatGPT files as fallback | Not implemented / not verified; Client repo access/sync not proven |
| Project distribution | Approved: per-user private Projects by default | Actual Project settings not inspected or changed |
| End-user GitHub identity | Approved: dedicated read-only GitHub App | App not created/configured; live runtime not verified |
| Branch protection | Approved as target design for seven permanent branches | Rulesets/protection not configured by this task |
| Samantha license | No final selection | Blocked pending rights inventory and owner selection |

### Evidence classification and limitations

- **Verified repository fact:** MasterPrompt section 2.2 assigns account/save data to SJI and universal knowledge to GKB.
- **Prior audit evidence:** the inspected SJI protocol and partial UAP validator/manifest were documented in sections 7 and 8 of this report; tenant-aware authentication, storage, persistence, and isolation enforcement were not found in the inspected artifacts.
- **User-declared decision:** the architecture directions above were explicitly approved by the Project Owner.
- **Unknown:** storage provider, identity provider, tenant key model, encryption/key lifecycle, retention policy, backup deletion, and production deployment.
- **Unsupported:** claims that SJI tenant isolation, a read-only GitHub App, branch protection, or per-user Project configuration is already operational.

### Scope of this addendum

The authorized action was AUDIT documentation only. No SJI backend, code, schema, account data, GitHub App, GitHub permission, branch rule, ChatGPT Project setting, license, runtime, hosting, deployment, or non-AUDIT branch was changed. No tests/CI were run. Detailed SJI design: `AUDIT/SJI-TENANT-ISOLATION-ARCHITECTURE-2026-12-04.md`.


---

## SJI Backend Technical Design addendum — 2026-12-04

A provider-neutral SJI backend design draft has now been prepared at `AUDIT/SJI-BACKEND-TECHNICAL-DESIGN-2026-12-04.md`. This adds a proposed architecture but does not change the original audit findings or claim implementation.

### Design proposal
- Authenticated HTTPS API; derive tenant identity from a verified `iss` + `sub` mapping to an internal tenant UUID.
- PostgreSQL-compatible metadata/UAP store with forced RLS or equivalent tenant enforcement; private encrypted object storage for immutable raw JSON.
- Pinned validation worker; immutable source records and UAP revisions; field-level provenance; tenant-scoped export, correction, and deletion.
- No raw JSON in Git, shared Projects, routine logs, or downstream prompts unless a minimum required subset is explicitly needed and consented.
- ChatGPT adapter remains gated on actual GPT configuration and proven per-user OAuth identity; do not assume GitHub repository access executes backend code or can be combined with another integration surface.

### Newly explicit implementation gaps
- Current validator is an in-memory validator, not an authentication or persistence layer.
- Current manifest is draft and fixture-limited.
- Validator output status strings differ from the protocol's stable status identifiers.
- Validator includes a clone of the source in `uap.raw_account_data`; persistence must separate raw bytes from UAP snapshots.
- Current provenance is broad/domain-level in the inspected validator; protocol requires field-level lineage for material values.
- SJI README still carries older naming/module architecture than MasterPrompt and SJI_PROTOCOL.

### Open gates
Provider and region, identity provider, ChatGPT adapter route, retention and deletion policy, backup expiry, consent flow, multi-account behavior, and SLO/RPO/RTO remain unresolved. No production account data should be accepted until P0 security/data tests pass.

**Scope/status:** AUDIT documentation only; no backend, provider, source, schema, branch, permission, Project setting, or deployment changed. No tests/CI run. Design is a proposal, not implementation evidence.


## Superseding Owner decision addendum — Client-managed account storage (2026-12-04)

The Project Owner subsequently approved an optional Client-managed GitHub storage path. This addendum supersedes any earlier statement in this report that categorically prohibited personal Git repositories as account-data stores. It does not alter the original audit's historical evidence about what code/storage controls existed when inspected.

- A Client with GitHub may store that Client's own raw JSON, UAP, and account-linked provenance/validation records in a separate private repository owned and controlled by that Client.
- A Client without GitHub, or who does not want to use it, may use files in that Client's own private ChatGPT environment as contextual storage. It is not a guaranteed durable database or backup.
- Official Samantha files remain Owner-controlled and Client-read-only. Account data must never enter official Samantha GitHub or GKB.
- Samantha reads Client-owned repositories read-only by default. Any write-back requires supported connector capability, repository permission, and separate explicit authorization.
- Private GitHub is user-managed versioned storage, not a central tenant database. Privacy, least privilege, credential hygiene, commit history, backups, retention, and deletion limitations remain relevant.
- **Implementation status:** no connector integration, automated synchronization, SJI backend, GitHub App, credential, or permission change was implemented or tested. Existing findings that tenant-aware SJI runtime/storage are not implemented or verified remain valid.



## Superseding Owner clarification — Client GitHub connector boundary (2026-12-04)

**Task ID:** `SAM-GITHUB-CONNECTOR-OWNER-BOUNDARY-2026-12-04`.

The Owner clarified that two separate concepts must not be conflated:

1. **Client GitHub connection through ChatGPT:** a convenience mechanism that lets ChatGPT access repositories available to the Client's connected GitHub identity, subject to connector capability and GitHub permissions.
2. **Authorization to modify official Samantha:** a separate Owner-controlled governance decision. Connecting a personal GitHub account does not grant permission or approval to change official Samantha.

### Accepted policy

- A Client's GitHub connection does not elevate GitHub permissions and does not itself grant write access to the official Samantha repository.
- Clients are readers of official Samantha. They must not modify official files, branches, workflows, rulesets, or repository settings.
- A Client fork/clone is a separate repository/copy; changes there do not modify the official source.
- Official writes are limited to the Owner or an identity specifically authorized by the Owner. An exceptional external contribution requires both explicit Owner approval for the exact action/scope and the corresponding GitHub permission. Approval and technical permission are independent controls.
- Do not claim that every GitHub connector is inherently read-only. A connector may expose write-capable actions; actual effective access is constrained by the connected identity's GitHub permissions and connector configuration. If a Client has been granted write access, prompt instructions alone cannot guarantee prevention.
- Owner must keep ordinary Client identities out of write-capable collaborator/team/app grants. Branch protection and required review are defense-in-depth, not a replacement for correct repository ACLs.

### Verified facts and limitations at this audit baseline

- The official repository is public, so reading does not require a collaborator grant.
- The branch API reported `protected:false` for all seven inspected branches; the rulesets query returned an empty list.
- The active connector identity used for the audit was `gamesloricca-afk` with Admin permission; it is not evidence of a Client runtime identity.
- The collaborator roster and all external write grants could not be enumerated through the available connector surface.
- Therefore the Owner-only rule is a documented governance requirement, but the claim that every possible Client identity is technically unable to write is **not yet verified**. A separate permission inventory and negative write test are required.

### Required acceptance tests

1. Connect a separate ordinary Client GitHub identity to ChatGPT.
2. Confirm that it can read the public official Samantha repository.
3. Attempt a non-destructive or controlled test write against an isolated test target under the same permission model; confirm GitHub denies write access to official Samantha. Do not test by risking a production file.
4. Confirm a Client can write to its own fork, and that the official repository remains unchanged.
5. Confirm Owner-approved contributions follow the Owner-designated review and approval process.
6. Verify repository collaborators, teams, deploy keys, GitHub Apps, and other external grants before declaring enforcement complete.

### Scope and status

- This addendum records the Owner clarification and the technical distinction; it does not change GitHub permissions, collaborators, branch protection, rulesets, connector configuration, code, runtime, or deployment.
- **Status:** GOVERNANCE RULE RECORDED / TECHNICAL ENFORCEMENT UNVERIFIED.
- **Next:** separately authorize and perform a read-only permission inventory and a controlled negative-write acceptance test. Any permission or branch-rule remediation requires its own explicit scope authorization.


## Superseding Owner architecture decision — no hosted runtime or backend (2026-12-04)

The Project Owner has now fixed Samantha's architecture to exactly two environments: ChatGPT and GitHub. ChatGPT is the sole user-facing interaction and analysis environment. GitHub is the official artifact repository. No separate server, hosted backend/API, cloud function, independent runtime host, external managed database/object store, deployment/ingress tier, or third environment is permitted.

Consequences for this security/readiness audit:

- The earlier recommendation for a dedicated read-only GitHub App as a deployed runtime identity is no longer a target requirement for a separately hosted service. Existing repository access must be assessed only in the actual ChatGPT/GitHub connector context.
- Any proposed hosted SJI storage/backend, tenant database, object storage, API gateway, identity provider, or server-side authorization service is superseded and must not be provisioned.
- Account files may be supplied as user context in ChatGPT or managed as private user-controlled GitHub artifacts where appropriate; do not claim durable synchronization, tenant-isolated service storage, or automatic retention without evidence.
- Repository ACLs, privacy, least privilege, and separation of official Samantha artifacts from player-owned data remain important GitHub governance controls. This decision does not grant Clients write access to official Samantha.
- The GitHub connector's actual read/write capability must still be verified; architecture wording cannot replace technical permission controls.
- The audit's prior findings remain historically accurate at their inspection baseline. This addendum supersedes only future target architecture and next-step recommendations.

No permission, connector, code, hosting, deployment, or account-data changes are made by this decision.
