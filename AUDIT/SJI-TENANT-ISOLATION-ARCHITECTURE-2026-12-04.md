# SJI Tenant-Isolation and Account-Data Ownership Architecture

- **Task ID:** `SJI-TENANT-ISOLATION-ARCH-DECISION-2026-12-04`
- **Decision date:** 2026-12-04 (WIB; exact operation time is not exposed by the GitHub connector)
- **Repository:** `gamesloricca-afk/SamanthaTheTower`
- **Reporting / governance branch:** `AUDIT`
- **Pre-write AUDIT HEAD:** `1211a49f2616e8581c48a851cbd24dec169a3622`
- **Governing instruction:** `AUDIT/MasterPrompt.md`, blob SHA `0bff1d5ce5de0c5da3a2df02ad8cd66a6a9777a5` (786 lines, read in full in three consecutive ranges)
- **Authorization:** Project Owner explicitly authorized documentation updates on AUDIT only. No backend implementation, other-branch changes, permission changes, or deployment is authorized by this task.

## 1. Owner-approved architecture decision

SJI has two distinct categories of assets and they must not be conflated:

1. **SJI software and technical definitions** — source code, schemas, validators, manifests, configuration templates, tests, and non-user-specific documentation. Official Samantha source remains Owner-controlled; only the Owner may edit official Samantha files. A Developer's code modifications belong in that Developer's own fork or downloaded/cloned repository.
2. **Player-specific account data** — raw account/save JSON, parsed or validated UAP instances, provenance and validation history tied to an account, and derived account values. These remain owned by the individual player and under SJI data ownership. The Owner has approved two optional user-managed storage paths:
   - **Client-owned GitHub:** a Client with GitHub may store that Client's own account data in a separate repository owned and controlled by that Client. It must be separate from official Samantha GitHub, private, access-controlled, and not shared with other Clients. It is not official Samantha source, GKB canonical knowledge, or a central SJI backend.
   - **Private ChatGPT environment:** a Client who has no GitHub or does not want to use it may keep/upload files in that Client's own private ChatGPT environment (such as a private Project or conversation files), subject to product behavior and user controls. This is contextual file storage, not a guaranteed durable database or backup.

**Superseding Owner decision (2026-12-04):** Client-owned private GitHub repositories are permitted as an optional storage location for that Client's own raw JSON/UAP and account-linked records. This supersedes the earlier blanket prohibition on personal Git repositories for account data. The prohibition remains for official Samantha repositories, another Client's repository, public/shared repositories, and Developer repositories not owned/controlled by the account's player. Official Samantha files remain Owner-only; Client access to official files is read-only. Samantha access to a Client-owned account repository is read-only by default; write-back requires supported permissions and a separate explicit authorization. Neither GitHub nor ChatGPT Project storage proves automated sync, durable retention, or operational SJI integration.

## 2. Data classification and ownership

| Data class | Canonical owner | Permitted location | Prohibited use |
|---|---|---|---|
| SJI source code | SJI module / repository owner | Official Git; Developer-owned fork/clone for personal modifications | Treating a fork as official without review |
| SJI schemas, manifests, validator definitions | SJI module / repository owner | Git with versioning and review | Embedding player-specific values in shared schemas |
| Tests and synthetic fixtures | SJI module | Git, provided fixtures are synthetic or safely de-identified | Real account exports or secrets in fixtures |
| Raw account/save JSON | Individual player / SJI data boundary | Client-owned private GitHub repository OR private per-user SJI storage; private ChatGPT files as a contextual fallback | Official Samantha Git, another Client's repo, public/shared repo or Project, public issue, ordinary shared logs |
| Validated UAP instance | Individual player / SJI data boundary | Client-owned private GitHub repository OR private per-user SJI storage; private ChatGPT files as a contextual fallback | GKB canonical records or another user's context |
| Provenance, validation history, source/version metadata tied to an account | Individual player / SJI data boundary | Same Client-owned private repository or private per-user SJI storage, tenant-scoped | Cross-tenant shared history or canonical GKB publication |
| Derived account values and account-specific analysis state | Individual player / SJI data boundary | Same Client-owned private repository, private per-user SJI storage, or private per-user session context | Universal GKB, shared Project, another user's recommendation context |

GKB remains the owner of universal canonical game knowledge. SJI may consume GKB knowledge but must not publish player-specific account values into GKB.

## 3. Required security controls before persistent storage

The following controls apply to a centralized SJI service. For Client-owned GitHub storage, the Client controls the repository and must keep it private, grant access only to trusted identities, avoid committing credentials/secrets, and understand that Git commit history and repository backups may complicate complete erasure. A GitHub repository is user-managed storage, not a substitute for server-enforced tenant authorization.

The future implementation must provide, at minimum:

1. **Authenticated principal binding:** derive tenant identity from a verified authenticated principal. Never trust a client-supplied tenant/account ID as authorization.
2. **Authorization on every operation:** enforce server-side tenant authorization for read, write, update, validation retrieval, export, correction, and deletion.
3. **Tenant-scoped storage:** use enforceable tenant partitioning or database row-level security; every query and object lookup must be tenant-scoped.
4. **Data separation:** preserve raw JSON, parsed UAP, validation output, provenance, and derived values as distinct data classes with traceable links and version metadata.
5. **Encryption and secrets management:** encrypt in transit and at rest; keep credentials, encryption keys, and service secrets outside Git and Project Instructions.
6. **Lifecycle rights:** define per-user retention, export, correction, and deletion behavior, including treatment of backups and derived data.
7. **No account leakage:** do not place raw account JSON or account-linked sensitive records in official Git, Developer Git, public issues, shared Projects, or unredacted logs.
8. **Cross-tenant negative tests:** prove User A cannot read, mutate, infer, or export User B's data, including with guessed identifiers and manipulated request parameters.
9. **Session-boundary tests:** prove a new user/session cannot inherit another player's account context, cached UAP, or derived values.
10. **Auditability:** log security-relevant access and changes without unnecessarily logging raw account contents.

These are architecture requirements, not a claim that any control is currently implemented.

## 4. ChatGPT Project boundary

The approved distribution direction supports **two optional user-managed paths**: a Client-owned private GitHub repository for Clients who choose GitHub, or a private ChatGPT environment for Clients who do not. A per-user private ChatGPT Project remains a contextual fallback, not a durable database. A shared Project is not a tenant-isolation boundary because members can see shared Project content. Therefore:
- Do not put multiple users' account JSON/UAP in one shared Project.
- A per-user private Project may hold manually supplied context for that user, subject to ChatGPT product behavior and user controls.
- A private Project is not equivalent to a durable SJI backend, authenticated tenant database, or server-side authorization layer.
- The current Samantha Project's actual settings were not inspected by this documentation task.

## 5. Related approved design decisions (not implementation authorization)

- **GitHub runtime identity:** use a dedicated GitHub App with read-only repository access for ordinary Samantha end-user runtime, not for Developer workflows. This is an approved target architecture only; no App has been created or configured.
- **Branch governance:** branch protection/rulesets for the seven permanent branches are approved as a design direction. This task does not configure them.
- **Distribution roles:** ordinary Readers do not need Git; Developers who modify Samantha use their own repository; official source remains owner-controlled.
- **License:** no final license has been selected for Samantha-authored content. A file/path-level rights and provenance inventory remains a prerequisite; no blanket license is authorized by this decision.

## 6. Evidence classification

### Verified facts
- `AUDIT/MasterPrompt.md` section 2.2 assigns player account/save data to SJI and universal knowledge to GKB.
- The prior distribution security audit found an SJI protocol requiring account isolation and prohibiting unapproved publication of player-specific data.
- The prior audit found a manifest-driven UAP validator and manifest on `TestAccount`, but no tenant-aware authentication, persistence, storage, or isolation enforcement in the inspected artifacts.
- The prior audit found that shared ChatGPT Projects expose shared chats/files/instructions to members; they are not a per-user SJI boundary.

### User-declared decisions
- Official Samantha files are Owner-controlled and Client-read-only. A Client may optionally store that Client's own raw JSON/UAP and account-linked records in a separate Client-owned private GitHub repository; this supersedes the prior blanket prohibition on personal Git storage. A private ChatGPT environment remains the fallback for Clients without GitHub.
- Per-user private ChatGPT Projects are the default broad-distribution context.
- A read-only GitHub App is the target identity for ordinary end-user runtime.
- Branch protection for the seven permanent branches is an approved design direction.

### Inference / design interpretation
- A Client-owned private account repository is permitted for that Client's own account data; a Developer fork/repository is not an account-data destination unless it is also owned and controlled by that player and kept separate/private.
- Per-user private Projects improve manual context separation but do not replace backend tenant authorization.

### Unknown
- Which storage/database provider will be selected.
- Authentication provider, tenant identifier model, encryption/key management, retention periods, backup deletion behavior, and service deployment architecture.
- Whether any production SJI backend currently exists outside the inspected repository artifacts.

### Unsupported
- Any claim that tenant isolation, persistent account storage, or secure SJI runtime is currently implemented or operational.

## 7. Implementation gates and acceptance criteria

No backend implementation is included in this approval. Before implementation, prepare a separate design/implementation proposal specifying:
- authenticated identity and tenant mapping;
- storage schema and tenant-enforcement mechanism;
- encryption/key lifecycle;
- raw/UAP/provenance/derived-data lifecycle;
- retention/export/correction/deletion;
- threat model and abuse cases;
- cross-tenant and session-boundary test matrix;
- operational monitoring and incident handling.

Do not store real account data until the controls are implemented and independently validated. Do not call SJI operational until the relevant tests and end-to-end acceptance evidence exist.

## 8. Scope and validation record

- **Files changed in the original decision:** AUDIT architecture decision document, project checkpoint, progress, changelog, decision log, and distribution security/readiness audit addendum. This addendum supersedes the original storage-location decision.
- **Files not changed by this addendum:** GKB, SJI, SDE, SOP, TestAccount, main, runtime source, schemas, account data, Project settings, GitHub permissions, branch rules, license, hosting, or deployment. MasterPrompt and project tracking records are updated separately under the current authorization.
- **Tests/CI:** not run; documentation-only change.
- **Status:** OWNER DECISION RECORDED / AUDIT DOCUMENTATION COMPLETE / IMPLEMENTATION NOT AUTHORIZED.
- **Next:** separately design and authorize SJI backend implementation after selecting identity, storage, encryption, and lifecycle controls.


## 9. Superseding Owner decision addendum — Client-managed account storage (2026-12-04)

- **Task ID:** `SJI-CLIENT-STORAGE-DECISION-2026-12-04`.
- **Decision:** permit each Client to store that Client's own raw JSON, UAP, and account-linked provenance/validation history in a separate Client-owned private GitHub repository. A Client without GitHub may use files in that Client's private ChatGPT environment as a contextual fallback.
- **Official-source boundary:** official Samantha repository and files remain Owner-controlled; Client is read-only. Client account data must never be stored in official Samantha GitHub or published into GKB.
- **Access boundary:** Samantha reads Client-owned account repositories read-only by default. Any write-back requires a supported connector capability, repository permission, and a separate explicit authorization for the exact write action. No automatic write/sync is implied.
- **Security caveat:** private GitHub is user-managed versioned storage, not a purpose-built tenant database. Repository privacy, least privilege, credential hygiene, backup/history retention, and deletion limitations must be considered. Do not commit tokens or secrets.
- **Supersession:** this decision replaces the earlier statement that a personal Git repository is categorically not an acceptable account-data store. Prohibitions on official Samantha Git, public/shared repositories, other Clients' repositories, and cross-user data mixing remain.
- **Implementation status:** documentation decision only. No SJI runtime, GitHub App, credential, integration, storage provisioning, or synchronization was implemented or tested.


## 10. Superseding Owner decision — no centralized SJI service or third-party storage (2026-12-04)

The current controlling architecture is ChatGPT + GitHub only. The earlier references in this document to centralized SJI service deployment, tenant-aware backend authorization, managed storage, server-side enforcement, or a dedicated runtime identity are not approved implementation targets and must not be provisioned. There is no Samantha server or third environment.

SJI remains the logical owner of player/account context and validation. A player may provide account data directly in their ChatGPT session, or may choose a separate private GitHub repository under their own control for that player's account artifacts. Such a repository must remain separate from official Samantha and GKB. ChatGPT may use only the access and file-processing capabilities actually available in the session. No automatic synchronization, durable account database, or cross-user tenant service is implied.

The previous requirements to protect account data, preserve raw input/provenance/unknown fields, and keep player data out of universal GKB remain in force. If privacy, persistence, or validation cannot be adequately supported in the two-environment model, disclose that limitation rather than adding a backend.
