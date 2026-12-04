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

1. **SJI software and technical definitions** — source code, schemas, validators, manifests, configuration templates, tests, and non-user-specific documentation. These belong in Git according to repository ownership:
   - Official Samantha source may contain owner-controlled SJI code/schema and shared implementation.
   - A Developer's modifications belong in that Developer's own fork or downloaded/cloned repository.
   - Git is a software/version-control home, not the storage location for player account records.
2. **Player-specific account data** — raw account/save JSON, parsed or validated UAP instances, provenance and validation history tied to an account, and derived account values. These belong in a separate private SJI data service/storage boundary, scoped to the individual authenticated user/tenant. They must not be committed to official Git, a Developer's source Git, public issues, or a shared ChatGPT Project.

**Owner decision:** SJI code/schema may live in Git; raw and processed per-player data must live outside Git in private, tenant-isolated SJI storage. A user's personal Git repository is not a substitute for private account-data storage.

## 2. Data classification and ownership

| Data class | Canonical owner | Permitted location | Prohibited use |
|---|---|---|---|
| SJI source code | SJI module / repository owner | Official Git; Developer-owned fork/clone for personal modifications | Treating a fork as official without review |
| SJI schemas, manifests, validator definitions | SJI module / repository owner | Git with versioning and review | Embedding player-specific values in shared schemas |
| Tests and synthetic fixtures | SJI module | Git, provided fixtures are synthetic or safely de-identified | Real account exports or secrets in fixtures |
| Raw account/save JSON | Individual player / SJI data boundary | Private per-user SJI storage, encrypted and access-controlled | Official/personal Git, shared Project, public issue, ordinary shared logs |
| Validated UAP instance | Individual player / SJI data boundary | Private per-user SJI storage | GKB canonical records or another user's context |
| Provenance, validation history, source/version metadata tied to an account | Individual player / SJI data boundary | Private per-user SJI storage, tenant-scoped | Cross-tenant shared history or canonical GKB publication |
| Derived account values and account-specific analysis state | Individual player / SJI data boundary | Private per-user SJI storage or private per-user session context under an approved design | Universal GKB, shared Project, another user's recommendation context |

GKB remains the owner of universal canonical game knowledge. SJI may consume GKB knowledge but must not publish player-specific account values into GKB.

## 3. Required tenant security controls before persistent storage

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

The approved distribution direction is **per-user private ChatGPT Projects as the default** for broad distribution. A shared Project is not a tenant-isolation boundary because members can see shared Project content. Therefore:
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
- SJI software/schema/validator/configuration belongs in Git according to ownership; raw and processed player-specific account data belongs in private per-user SJI storage outside Git.
- Per-user private ChatGPT Projects are the default broad-distribution context.
- A read-only GitHub App is the target identity for ordinary end-user runtime.
- Branch protection for the seven permanent branches is an approved design direction.

### Inference / design interpretation
- A personal Developer repository is suitable for code customization, not for storing real player account exports.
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

- **Files changed:** AUDIT architecture decision document, project checkpoint, progress, changelog, decision log, and distribution security/readiness audit addendum.
- **Files not changed:** `MasterPrompt.md`, GKB, SJI, SDE, SOP, TestAccount, main, runtime source, schemas, account data, Project settings, GitHub permissions, branch rules, license, hosting, or deployment.
- **Tests/CI:** not run; documentation-only change.
- **Status:** OWNER DECISION RECORDED / AUDIT DOCUMENTATION COMPLETE / IMPLEMENTATION NOT AUTHORIZED.
- **Next:** separately design and authorize SJI backend implementation after selecting identity, storage, encryption, and lifecycle controls.
