> **STATUS: SUPERSEDED — HISTORICAL DESIGN, NOT AN APPROVED ARCHITECTURE (2026-12-05).**  
> This document's proposed hosted backend, API, database, object storage, and deployment topology is not authorized. The controlling architecture is ChatGPT + GitHub only, as defined in AUDIT/MasterPrompt.md. Retain this document solely as historical analysis; do not implement its third-environment recommendations. See AUDIT/SAMANTHA-USER-OPERATING-MODES-AND-JSON-TO-UAP-DESIGN-2026-12-05.md for the current user operating and JSON-to-UAP design. No backend implementation is authorized by this document.

# SJI Backend Technical Design

- **Task ID:** `SJI-BACKEND-TECHNICAL-DESIGN-001`
- **Version:** 0.1 — architecture design draft
- **Date:** 2026-12-04 (WIB; exact connector operation time is not exposed)
- **Repository:** `gamesloricca-afk/SamanthaTheTower`
- **Governance/reporting branch:** `AUDIT`
- **Pre-write AUDIT HEAD:** `2a7929ee141ce4593669bf79aae4732ad90ef1ef`
- **Authorization:** Owner said “oke, lakukan” in response to preparing this technical design. Scope is design/documentation only on AUDIT. No backend, schema, source code, runtime, permission, provider account, deployment, or other-branch change is authorized.
- **Status:** DESIGN DRAFT / OWNER ARCHITECTURE DIRECTION RECORDED / IMPLEMENTATION NOT AUTHORIZED.

## 1. Executive summary

This document proposes a tenant-isolated SJI backend as one future managed-storage option. It is no longer the only permitted account-data storage path: the Owner has also approved an optional Client-owned private GitHub repository, while private ChatGPT files remain a contextual fallback for Clients without GitHub.

**Recommended reference architecture:**
- A stateless HTTPS API with user-authenticated requests.
- An internal tenant identity derived from a verified authentication subject, never from a client-supplied tenant ID.
- PostgreSQL-compatible relational storage for tenant-scoped metadata, immutable UAP revisions, field provenance, validation issues, and audit metadata.
- For the managed-backend option: private object storage for immutable raw account JSON, encrypted at rest and addressed only through opaque internal object keys.
- For the Client-managed option: the Client's own separate private GitHub repository may hold that Client's raw JSON/UAP and account-linked records. This is user-managed versioned storage, not a central SJI backend or proof of automated sync.
- A worker boundary for parsing and validation, using pinned validator and manifest versions.
- Tenant-scoped authorization enforced in the application and database (row-level security / equivalent isolation).
- A thin ChatGPT integration adapter, selected only after the actual Samantha GPT integration surface and per-user authentication capability are verified.

This is a **provider-neutral reference design**, not a provider selection or implementation claim. No storage vendor, region, identity provider, retention duration, or production hosting environment has been approved.

## 2. Authority, scope, and design constraints

### 2.1 Governing authority

The governing architecture is `AUDIT/MasterPrompt.md`:
- Section 2.2 assigns player account/save data and UAP to SJI; GKB owns universal canonical game knowledge.
- Section 4 requires account context to be validated before downstream use and prohibits mixing module ownership.
- Section 7 requires raw-source integrity, provenance, unknown-field preservation, and no promotion of player data into GKB.
- Sections 8–9 require explicit failure states, unit/contract/integration/regression/E2E tests, and no operational claim without end-to-end evidence.
- Sections 13–14 require preflight, auditability, and human approval for consequential changes.

### 2.2 Owner-approved design inputs

The Owner has approved these architecture directions:
1. SJI source code, schemas, validators, manifests, tests, and non-user-specific configuration belong in Git according to ownership.
2. Raw account JSON, validated UAP instances, account-linked provenance/validation history, and derived account values belong outside Git in private per-user SJI storage.
3. A Developer's personal Git repository is for code customization, not real player account exports.
4. Per-user private ChatGPT Projects are the default distribution context; shared Projects are not tenant-isolation boundaries.
5. A dedicated read-only GitHub App is the target identity for ordinary end-user repository reading. It is not an SJI account-data credential.
6. Branch protection is an approved governance direction, but is outside this design's implementation scope.

### 2.3 Non-goals

This document does not:
- Implement or deploy the backend.
- Select or provision a cloud provider, database, bucket, identity provider, or KMS.
- Change the SJI branch, TestAccount branch, GKB, SDE, SOP, main, or any other non-AUDIT branch.
- Change GitHub permissions, branch protection, GitHub Apps, ChatGPT GPT/Project settings, or connectors.
- Authorize importing a real player's JSON into an external service.
- Modify the UAP validator or manifest.
- Declare SJI or Samantha operational.

## 3. Repository baseline and evidence

| Source | Branch / path | SHA | Evidence / limitation |
|---|---|---|---|
| Master instructions | AUDIT / `AUDIT/MasterPrompt.md` | `0bff1d5ce5de0c5da3a2df02ad8cd66a6a9777a5` | 786 lines read in full in ranges 1–260, 261–520, 521–786 |
| SJI protocol | SJI / `SJI_PROTOCOL.md` | `4dd0643fd03d3299f28a81701e44673529ca30d1` | 444 lines; explicitly documentation/specification, not implementation proof |
| SJI README | SJI / `README.md` | `537bc5ed3c054424df1c12c10747bd8f6f3f4c8a` | Draft dated 2026-11-07; older module naming |
| UAP validator | TestAccount / `SJI/Samantha_UAP_Validator.js` | `2c429c1ecc3b2aef3df4fe76920eacb8ca5c842b` | Version 1.2.3; dependency-free in-memory validator |
| UAP manifest | TestAccount / `schemas/Samantha_UAP_Manifest.json` | `e893bb3cd3ea1084cbd02381154620a88b6a9aa9` | Version 1.0.0-draft; four fixture exports; pending runtime validation |
| REL runtime caller | TestAccount / `REL/staging/rel-runtime-caller.mjs` | `122c0136d2611123ac8004a373984305650d39c3` | Injected Node host dependencies; not an SJI backend |
| REL host contract | TestAccount / `REL/staging/CHATGPT-GITHUB-PLUGIN-RUNTIME-CONTRACT.md` | `8af306258eabcb6bece6d24f39c931dde6e857ef` | Direct ChatGPT plugin execution not verified |
| Pre-write AUDIT HEAD | AUDIT | `2a7929ee141ce4593669bf79aae4732ad90ef1ef` | Compared with current AUDIT: identical, ahead 0 / behind 0 |
| TestAccount HEAD | TestAccount | `0d884be1f02536ebfd01dbf5d3093fb734335526` | Compared with current TestAccount: identical, ahead 0 / behind 0 |
| SJI HEAD | SJI | `743c73938735d08465c51f4fb20eacb8ca5c842b` | Compared with current SJI: identical, ahead 0 / behind 0 |

### 3.1 Verified implementation observations

- The validator parses JSON, validates against a supplied manifest, extracts UAP domains, returns a validation report, and preserves a clone of source fields in `uap.raw_account_data`.
- The validator is not a database, authentication layer, authorization middleware, encrypted object store, or persistence service.
- The validator's clone helper filters `__proto__`, `prototype`, and `constructor`. The original uploaded byte stream must therefore remain separately preserved if exact raw-source retention is required.
- The validator assigns broad domain-level provenance labels such as `JSON-derived`; the protocol expects material field-level provenance. The backend must not pretend that the current validator already satisfies full field-level provenance.
- The manifest is marked `1.0.0-draft`, records four fixture files, and explicitly lists unresolved/untested limitations. It is not universal proof for every game/save version.
- The protocol says documentation alone is not implementation and requires executable tests plus runtime evidence.

### 3.2 Documentation and contract conflicts

**SJI README conflict:** the SJI branch README uses the name “Samantha JSON Intelligence” and legacy module names such as SSD, PAI, PPI, ESER, SBD, and PER. The governing MasterPrompt and `SJI_PROTOCOL.md` use “Samantha JSON Integration” and the current GKB/SJI/REL/SDE/SOP architecture. The README is marked Draft / Pending Project Owner Approval and dated 2026-11-07. This design follows MasterPrompt and SJI_PROTOCOL; it does not silently rewrite the README. A separate documentation reconciliation task is needed.

**Validation status mismatch:** SJI_PROTOCOL specifies `VALID_WITH_WARNINGS` and `PARTIALLY_AVAILABLE`; the current validator emits human-readable strings `VALID WITH WARNINGS` and `PARTIALLY AVAILABLE`. A future adapter must map legacy validator results into the protocol's stable machine status values while preserving the original validator status in diagnostic metadata. This requires contract tests and possibly a separately authorized validator update.

**Raw-data duplication risk:** the current validator places a clone of the raw account object in `uap.raw_account_data`. The backend persistence adapter must split the raw source from the interpreted UAP and persist only a source reference in the UAP record. It must not accidentally duplicate the raw JSON into ordinary relational JSON fields or logs.

**Runtime integration unknown:** the REL caller requires injected host functions and the REL contract states direct ChatGPT plugin execution is not verified. The SJI design therefore defines an API independent of the ChatGPT adapter; the actual integration method remains a gate.

## 4. Target architecture

### 4.1 Logical components

1. **ChatGPT / client adapter** — obtains user consent and authenticated access, submits a supported import request, and renders only the minimal account summary needed for the current task. It is not the data store.
2. **SJI API gateway** — HTTPS termination, request-size limits, rate limits, authentication validation, request correlation, and API version routing.
3. **Identity and tenant resolver** — validates issuer, audience, signature, expiry, and subject; maps the verified `(issuer, subject)` to an internal `tenant_id`.
4. **SJI application service** — owns account records, import lifecycle, UAP revision management, access policy, export, correction, and deletion requests.
5. **Private raw-source object store** — immutable, encrypted raw JSON objects; private bucket/container; opaque keys; no public access.
6. **Relational metadata store** — PostgreSQL-compatible database for tenant metadata, accounts, source references, import jobs, UAP revisions, provenance, validation issues, and audit events.
7. **Validation worker** — parses and validates the immutable source using an explicitly pinned validator and manifest; emits versioned results. It has no cross-tenant read capability beyond the specific job it receives.
8. **Key management service** — envelope encryption and controlled key rotation; secrets never live in Git or Project Instructions.
9. **Audit/observability service** — security events, metrics, traces, and operational alerts with raw account contents excluded.

### 4.2 Reference topology

```mermaid
flowchart TD
  U[Player in ChatGPT] --> A[Authenticated SJI Adapter]
  A --> G[HTTPS API Gateway]
  G --> I[Identity and Tenant Resolver]
  I --> S[SJI Application Service]
  S --> D[(PostgreSQL Metadata and UAP)]
  S --> O[(Private Encrypted Raw Object Store)]
  S --> Q[Import Job Queue]
  Q --> W[Validation Worker]
  W --> O
  W --> D
  S --> L[Audit and Observability]
  W --> L
  K[Key Management Service] --> O
  K --> D
```

The diagram is logical. It does not assert that any component exists or has been provisioned.

### 4.3 Technology recommendation

**Recommended baseline, subject to Owner/provider approval:**
- PostgreSQL-compatible relational database with row-level security (RLS) or an equivalent enforceable tenant isolation mechanism.
- Private object storage for raw JSON, with versioning/immutability controls and server-side encryption.
- A managed key-management service supporting envelope encryption.
- Stateless API service and isolated worker process.
- A durable queue only if imports are asynchronous or exceed synchronous processing limits; for small bounded files, synchronous processing may be acceptable after load/resource limits are measured.

This avoids locking the design to a particular cloud vendor. Provider, region/data residency, service tiers, availability target, and cost remain undecided.

## 5. Identity and tenant security model

### 5.1 Tenant identity

- A tenant represents one authenticated player/user boundary.
- Resolve identity from a verified authentication claim pair `(iss, sub)`; map it server-side to an opaque internal UUID `tenant_id`.
- Email, display name, in-game name, account label, uploaded filename, and client-supplied account ID are not tenant identifiers.
- A user may own multiple account profiles under one tenant if the product later supports multiple saves; each account remains scoped to that tenant.
- Do not accept `tenant_id` from request bodies, query parameters, or headers as proof of authorization.
- If the selected ChatGPT integration cannot provide a stable per-user authenticated identity and user-granted authorization, persistent account storage must remain disabled for that integration. A shared server API key is not a substitute for user identity.

### 5.2 Authentication

Every protected API request must validate:
- trusted issuer;
- signature and allowed signing algorithm;
- intended audience;
- expiry and not-before;
- required scopes/roles;
- token revocation/session policy where supported.

Use short-lived access tokens. Refresh tokens and client secrets must be held only by the approved identity provider / secret manager, never in Git, a Project file, or a prompt.

### 5.3 Authorization

- Authorize every read, create, update, import, validation-result retrieval, export, correction, and delete operation.
- Enforce ownership at the application service and storage layer.
- Use deny-by-default policies.
- A user must not gain access by guessing another account, import, UAP revision, source object, or deletion-request identifier.
- Administrative support access must be separately privileged, justified, time-limited, approved, and audited; ordinary application roles must not have cross-tenant support access.

### 5.4 Database tenant isolation

For PostgreSQL RLS:
- Every tenant-owned table has a non-null `tenant_id`.
- Enable and force RLS on tenant-owned tables.
- Policies compare the row tenant with a transaction-local tenant context set only after token validation.
- Application database roles must not own protected tables, be superusers, or have `BYPASSRLS`.
- Migration/maintenance roles are separate from runtime roles.
- Use composite unique keys and foreign keys such as `(tenant_id, account_id)` to prevent cross-tenant references.
- Reset transaction-local tenant context on every pooled connection/transaction; test pool reuse and error paths.
- Retain explicit tenant predicates in application queries as defense in depth.

Equivalent controls are required if a different database is selected.

### 5.5 Object storage isolation

- Use private buckets/containers with public access blocked.
- Generate opaque object keys server-side; never use usernames, email addresses, or in-game names in keys.
- Enforce tenant ownership before issuing a short-lived, single-purpose upload/download URL.
- Bind upload URLs to expected object key, method, expiry, and content constraints.
- Keep object metadata and object-store IAM policies scoped to the service; do not grant broad bucket access to the ChatGPT adapter.
- Verify content digest and size after upload.
- Do not expose raw object-store keys or long-lived URLs to clients.

## 6. Data model and persistence contract

All tenant-owned records below carry `tenant_id`. IDs are opaque UUIDs generated server-side. Every relationship is constrained by tenant as well as record ID.

| Entity | Core fields | Mutability / purpose |
|---|---|---|
| `tenant_identity` | `tenant_id`, `issuer`, `subject`, `created_at`, `status` | Identity mapping; unique on issuer+subject; restricted updates |
| `account` | `tenant_id`, `account_id`, `label`, `created_at`, `status` | User-owned account/save container; label is not identity |
| `source_blob` | `tenant_id`, `source_id`, `account_id`, `object_key`, `sha256`, `byte_length`, `media_type`, `uploaded_at`, `source_status` | Immutable reference to exact raw input bytes |
| `import_job` | `tenant_id`, `job_id`, `source_id`, `validator_version`, `manifest_digest`, `status`, `started_at`, `completed_at` | Processing state and reproducibility |
| `uap_revision` | `tenant_id`, `uap_revision_id`, `account_id`, `source_id`, `job_id`, `schema_id`, `game_version`, `validation_status`, `profile_json`, `created_at` | Immutable validated snapshot; corrections create a new revision |
| `field_provenance` | `tenant_id`, `uap_revision_id`, `field_path`, `source_type`, `source_id`, `raw_pointer`, `validation_state`, `observed_at`, `effective_at`, `derived_from`, `transform_version` | Field-level source and transformation lineage |
| `validation_issue` | `tenant_id`, `job_id`, `severity`, `code`, `field_path`, `message_code`, `details_redacted` | Validation warnings/errors without raw value leakage |
| `deletion_request` | `tenant_id`, `request_id`, `target_type`, `target_id`, `status`, `requested_at`, `completed_at` | User-requested erasure workflow |
| `audit_event` | `tenant_id` (nullable only for narrowly defined security events), `event_id`, `actor_type`, `action`, `target_type`, `target_id`, `timestamp`, `request_id`, `outcome` | Security/change evidence; no raw account JSON |

### 6.1 Raw source and UAP separation

- Raw JSON is stored as original bytes in the private object store, with SHA-256 digest, byte length, upload time, and source identity recorded in metadata.
- Raw source objects are immutable. A re-upload creates a new `source_id`; it does not overwrite an older source.
- The persisted UAP is a separate immutable interpreted snapshot.
- The UAP stores a `source_id` reference, not an embedded copy of `raw_account_data`.
- If the validator returns `uap.raw_account_data`, the adapter must separate that property before persistence and ensure the raw bytes remain in the raw-source store. Do not silently discard the only raw copy.
- Unknown fields must remain recoverable from the exact raw source. UAP extraction may classify unknown fields but must not overwrite the source.
- User-reported/manual values use `source_type=USER_STATEMENT` and retain observation time and correction history; they are not relabelled as JSON facts.
- Derived values record all input field references and the calculation/transform version; they never overwrite source values.

### 6.2 Immutability and corrections

- Raw sources, import records, and UAP revisions are append-only from the application perspective.
- A corrected account upload creates a new source and new UAP revision.
- A manual correction creates a new field observation/revision with provenance; the prior value remains traceable.
- Do not edit historical validation output in place. Revalidation creates a new job/result linked to the same immutable source and a pinned validator/manifest version.
- Administrative repair operations require a separate audited workflow.

## 7. API contract (proposed)

All endpoints use HTTPS, authenticated user context, request IDs, and versioned paths. The exact OpenAPI schema and OAuth provider configuration are a later implementation artifact.

| Method | Endpoint | Purpose | Security rule |
|---|---|---|---|
| `POST` | `/v1/accounts` | Create an account container | Tenant derived from token; ignore client tenant IDs |
| `GET` | `/v1/accounts` | List caller's account containers | Tenant-scoped only |
| `POST` | `/v1/accounts/{accountId}/imports` | Create import/upload intent | Verify account ownership; return short-lived constrained upload target if used |
| `POST` | `/v1/imports/{importId}/complete` | Finalize upload and enqueue validation | Recheck tenant, digest, byte length, and upload state |
| `GET` | `/v1/imports/{importId}` | Read import/validation status | Tenant-scoped |
| `GET` | `/v1/accounts/{accountId}/uap/current` | Read latest usable UAP summary | Return only minimum required fields |
| `GET` | `/v1/accounts/{accountId}/uap/{revisionId}` | Read a specific historical revision | Tenant-scoped |
| `POST` | `/v1/accounts/{accountId}/corrections` | Add a user-reported correction | Append-only with provenance |
| `POST` | `/v1/accounts/{accountId}/exports` | Request account data export | Re-authenticate or step-up for sensitive export |
| `DELETE` | `/v1/accounts/{accountId}` | Request account-data deletion | Explicit confirmation; async erasure |
| `GET` | `/v1/deletion-requests/{requestId}` | Read deletion progress | Tenant-scoped |

### 7.1 API behavior

- Use idempotency keys for account creation, import creation, upload completion, and deletion requests.
- Enforce maximum upload size, JSON nesting depth, processing time, and resource budgets. Exact limits must be set from observed save sizes and load testing before release.
- Return stable machine-readable error codes; do not leak whether another tenant's object exists. Cross-tenant and nonexistent IDs should have indistinguishable external behavior where appropriate.
- Do not return raw JSON by default. Raw export is an explicit user operation.
- Use optimistic concurrency or revision preconditions for updates that could otherwise overwrite newer state.
- The API adapter maps validator-specific status strings to the protocol's stable machine statuses and preserves original diagnostics.
- No endpoint may write to GKB or publish account values as canonical knowledge.

## 8. Import and validation sequence

1. User is informed that the account file will be transferred to private SJI storage, what will be retained, and how deletion works; user explicitly consents before persistence.
2. Adapter authenticates the player. The backend validates the token and derives `tenant_id`.
3. User selects or creates an account container. The backend verifies tenant ownership.
4. Backend creates an import intent and one-time upload target, or accepts a bounded upload through an authenticated endpoint.
5. In the managed-backend path, raw bytes are uploaded to private object storage. In the Client-managed GitHub path, the Client controls repository upload and version history; any Samantha read requires a configured, user-authorized repository connection. The service validates content type, size, digest, and upload completion only when the managed backend is actually used.
6. Backend creates an import job linked to the exact source, validator version, manifest digest, and processing environment version.
7. Worker reads only that source object under a scoped service identity, parses JSON, identifies version/schema, and invokes the pinned validator.
8. Worker maps statuses to protocol values; records unknown fields, warnings, unsupported conditions, and failures.
9. Adapter separates `raw_account_data` from the interpreted UAP before persistence; UAP retains source references and field-level provenance.
10. A new immutable UAP revision is committed transactionally with validation metadata.
11. The API returns a minimal summary, status, revision ID, important warnings, and next steps. Downstream Samantha receives only the minimum account subset required for the current request.

### 8.1 ChatGPT integration boundary

The repository's REL host contract documents that ordinary GitHub repository read actions do not execute Node modules or provide a persistent runtime. A prior platform assessment also records that GPT Actions call externally hosted REST APIs and that Apps and Actions may be mutually exclusive in the relevant GPT configuration. The actual Samantha configuration was not inspected by this design task.

Therefore:
- Build the SJI API as a standalone, authenticated service contract independent of ChatGPT.
- Select one compatible ChatGPT adapter path only after inspecting the actual GPT configuration and supported authentication flow (for example, a configured Action/OpenAPI REST adapter **or** an approved App/MCP adapter, if the product configuration permits it).
- Do not assume the current GitHub integration can also invoke the SJI API.
- Do not use a shared service token for all players.
- If a stable per-user identity and consent flow cannot be established, keep persistent account storage disabled and use only explicitly scoped session-local analysis.
- Do not place raw JSON in official Samantha Git, public/shared repositories, another Client's repository, or shared Project files. A separate Client-owned private GitHub repository is explicitly permitted by the Owner as an optional user-managed storage path.

## 9. Data lifecycle, retention, and privacy

### 9.1 Lifecycle

`CONSENTED → UPLOAD_PENDING → STORED_RAW → VALIDATING → VALID / VALID_WITH_WARNINGS / PARTIALLY_AVAILABLE / INVALID / UNSUPPORTED / FAILED → SUPERSEDED or DELETION_PENDING → DELETED`

- Preserve failed import metadata and status without retaining unnecessary raw data indefinitely.
- A failed parse is `PARSE_FAILED`; unknown/unsupported schema and version outcomes remain distinct.
- A new source does not erase the previous source; it creates a new revision lineage.
- Only a suitable validated UAP subset may be handed to downstream analysis.

### 9.2 Retention policy

No retention duration has been approved. Before implementation, the Owner must choose:
- Default raw JSON retention.
- UAP and provenance retention.
- Whether users can choose shorter/longer retention.
- Retention for failed uploads and abandoned import intents.
- Backup and disaster-recovery retention.
- Maximum time to complete account deletion.
- Legal/operational exceptions and how they are disclosed.

Recommended policy shape: configurable retention by data class, explicit user-facing disclosure, no indefinite retention by accident, and a deletion ledger that is reapplied after backup restoration. Do not invent a number of days in code or UI until approved.

### 9.3 Export, correction, and deletion

- Export includes raw source, UAP revisions, provenance, validation reports, and derived values in documented machine-readable formats.
- Export is authenticated, tenant-scoped, audited, and delivered through a short-lived protected download.
- Correction creates a new version and retains the prior provenance/history.
- Deletion disables access immediately, then removes source objects (including object versions), UAP, provenance, jobs, derived values, caches, and indexes according to the approved deletion policy.
- Backups require a documented expiry window and a restore-time deletion replay mechanism.
- Keep only the minimum legally/operationally required deletion proof; do not retain raw account contents in the audit log.

## 10. Security and threat model

| Threat | Required mitigation | Acceptance evidence |
|---|---|---|
| IDOR / guessed account or import ID | Derive tenant from verified token; authorize every object lookup | Cross-tenant read/update/export/delete negative tests |
| Client-supplied tenant spoofing | Ignore/reject tenant IDs from client payloads | Tampered tenant header/body tests |
| RLS bypass | Runtime DB role is not owner/superuser/BYPASSRLS; forced policies | DB role inspection and direct SQL isolation tests |
| Connection-pool tenant leakage | Transaction-local context; reset on commit/rollback/error | Alternating tenant requests on same pooled connection |
| Object-store key disclosure | Opaque keys, private bucket, scoped short-lived URLs | Bucket policy and URL-scope tests |
| Token theft/replay | Short-lived tokens, audience/scope checks, revocation/rotation | Expiry, audience, issuer, and replay tests |
| Malicious JSON / resource exhaustion | Size/depth/time limits, safe parser, isolated worker, no code execution | Fuzzing, malformed and oversized input tests |
| Raw data leakage in logs/traces | Redaction, allowlisted log fields, payload logging disabled | Log inspection with synthetic secrets |
| Validator/schema drift | Pin validator, manifest digest, and runtime version per job | Reproducibility test with same source and pinned versions |
| Backup restore resurrects deleted data | Deletion ledger replay and restore verification | Restore-and-delete regression test |
| Prompt injection inside account strings | Treat all JSON values as untrusted data, never executable instructions | Adversarial string fixtures and downstream sanitization tests |
| Privileged support misuse | Separate break-glass role, approval, time limit, audit | Privileged-access negative/positive tests |

### 10.1 Minimum security controls

- TLS in transit; encryption at rest for database and object storage.
- Envelope encryption with managed keys; rotation and access audit.
- Separate runtime, worker, migration, and support identities.
- Least privilege and no public object access.
- No raw JSON, tokens, keys, or full UAP payloads in official Samantha Git, public/shared repositories, CI artifacts, shared Projects, or issue trackers. Raw JSON/UAP may be held only in the Client's own private repository when that optional storage path is chosen, or in an approved private SJI backend. Never commit tokens or keys.
- Rate limits, request quotas, abuse monitoring, dependency scanning, secret scanning, and vulnerability response.
- Data minimization in downstream prompts and responses.
- Documented incident response and access review.

## 11. Test and acceptance matrix

No tests were run for this documentation-only task. The following are **required future tests**, not completed evidence.

| ID | Priority | Test | Pass condition |
|---|---|---|---|
| SJI-SEC-001 | P0 | Unauthenticated request | Rejected; no data disclosed |
| SJI-SEC-002 | P0 | Invalid issuer/audience/signature/expired token | Rejected |
| SJI-SEC-003 | P0 | Tenant ID spoofing | Client-supplied tenant ignored/rejected |
| SJI-SEC-004 | P0 | User A accesses User B account/import/UAP/source | Denied with no existence leak |
| SJI-SEC-005 | P0 | Cross-tenant create/update/export/delete | Denied |
| SJI-SEC-006 | P0 | DB RLS and pooled connection isolation | No tenant context leakage |
| SJI-SEC-007 | P0 | Object storage isolation and signed URL scope | No cross-tenant access or public object |
| SJI-DATA-001 | P0 | Raw JSON byte preservation | Stored digest matches original bytes; immutable |
| SJI-DATA-002 | P0 | Unknown top-level/nested fields | Recoverable from raw source and explicitly reported |
| SJI-DATA-003 | P0 | Raw/UAP separation | UAP persistence contains source reference, not duplicate raw payload |
| SJI-DATA-004 | P0 | Provenance through extraction/handoff | Every material value traceable to source or user statement |
| SJI-DATA-005 | P0 | Schema/manifest pinning | Job records exact validator and manifest digest |
| SJI-DATA-006 | P0 | Unsupported/unknown version | Explicit protocol status; no guessed compatibility |
| SJI-DATA-007 | P0 | Correction and revision history | New revision created; old revision remains traceable |
| SJI-DATA-008 | P0 | Delete and restore | Data is purged per policy; restore cannot resurrect deleted account |
| SJI-API-001 | P1 | Idempotent upload/import | Retry does not create duplicate logical import |
| SJI-API-002 | P1 | Upload size/depth/time boundaries | Limits enforced and errors explicit |
| SJI-API-003 | P1 | Export | Complete tenant-scoped export with provenance |
| SJI-API-004 | P1 | Manual-first and hybrid provenance | USER_STATEMENT values remain distinct from JSON values |
| SJI-OPS-001 | P1 | Logs/metrics redaction | No raw payload or credentials in observability |
| SJI-OPS-002 | P1 | Key rotation and access revocation | Old access is revoked without cross-tenant exposure |
| SJI-CHATGPT-001 | P0 | Per-user ChatGPT authentication | Stable verified subject maps to exactly one tenant |
| SJI-CHATGPT-002 | P0 | ChatGPT adapter compatibility | Chosen App/Action route works without assuming unsupported simultaneous integrations |
| SJI-E2E-001 | P0 | Upload → validate → retrieve UAP for same user | Reproducible end-to-end with synthetic accounts |
| SJI-E2E-002 | P0 | Two-user end-to-end isolation | User A never sees User B data across all stages |

### 11.1 Release gates

Do not accept production storage until all P0 security/data tests pass, the chosen identity provider is verified, the retention/deletion policy is approved, and the ChatGPT adapter can authenticate each user independently.

Do not call SJI operational until import, validation, persistence, retrieval, correction, export, deletion, tenant isolation, and end-to-end account-context handoff have been tested in the actual target runtime.

## 12. Operations and observability

- Correlate each request/import/job with an opaque request ID and tenant-scoped IDs.
- Record authentication outcome, authorization decision, processing status, validator/manifest versions, duration, and failure code.
- Never record raw JSON, access tokens, encryption keys, or unredacted account field values in routine logs.
- Alert on cross-tenant denial spikes, unusual export/delete activity, validation-worker failures, queue backlog, storage errors, key-management failures, and repeated malformed uploads.
- Define backup/restore drills, key rotation, dependency patching, incident response, and access reviews before production.
- Set SLOs, RPO/RTO, throughput, payload limits, and cost ceilings only after provider selection and representative load testing.

## 13. Decisions still required from the Owner

| Decision | Recommended direction | Current state |
|---|---|---|
| Database | PostgreSQL-compatible DB with enforced RLS | Recommendation only; provider not selected |
| Raw JSON storage | Managed SJI backend private object storage OR optional Client-owned private GitHub repository | Owner-approved storage options; no backend provider selected and no Client repo integration proven |
| Identity provider | OIDC/OAuth with stable per-user `iss` + `sub` | Not selected |
| ChatGPT adapter | Choose one supported App/MCP or Action/OpenAPI route after inspecting actual GPT configuration | Blocked by unknown actual configuration |
| Data residency/region | Select based on user requirements and legal obligations | Unknown |
| Raw JSON retention | Explicit, configurable, disclosed policy; no indefinite default | No duration approved |
| UAP/provenance retention | Defined separately from raw-source retention | No duration approved |
| Deletion SLA/backups | Define purge deadline and backup expiry; replay deletion ledger on restore | Unknown |
| User consent | Explicit consent before persistent transfer/storage | Required design control; UI not implemented |
| Multi-account behavior | Allow multiple account containers per tenant if product requirement confirms | Proposed; not yet confirmed |
| Support/admin access | No routine cross-tenant support access; audited break-glass only | Proposed; policy approval required |

## 14. Implementation sequence (separate authorization required)

1. Resolve the SJI README naming/module-architecture conflict in a separately scoped documentation task.
2. Select identity provider and prove the ChatGPT per-user OAuth subject flow.
3. Select database, object store, KMS, region, backup, and operational providers.
4. Approve retention, export, correction, deletion, and consent policy.
5. Freeze the API/OpenAPI and database schema design.
6. Implement authentication and tenant authorization before accepting any real account data.
7. Implement tenant-scoped storage and RLS/object-store controls.
8. Implement import worker with pinned validator/manifest and a status-normalization adapter.
9. Add unit, contract, integration, security, negative, restore, and E2E tests using synthetic fixtures.
10. Conduct independent security review and obtain a new explicit implementation authorization.
11. Deploy only after Owner approval and release gates pass.

## 15. Evidence classification and limitations

### Verified facts
- MasterPrompt and SJI_PROTOCOL assign account data/UAP to SJI and universal game knowledge to GKB.
- SJI_PROTOCOL explicitly labels itself a protocol specification, not implementation evidence.
- TestAccount contains a versioned manifest-driven validator and a draft manifest.
- The validator has no authentication, tenant authorization, database, object storage, or persistence code in the inspected source.
- The REL host contract does not establish direct ChatGPT execution of repository-local Node modules.
- Branch refs verified at preflight: AUDIT `2a7929ee141ce4593669bf79aae4732ad90ef1ef`; TestAccount `0d884be1f02536ebfd01dbf5d3093fb734335526`; SJI `743c73938735d08465c51f4fb20eacb8ca5c842b`; GKB `e0edb39b562f510e51ba25f79dde5cca84fbf760`; SDE `5bae96a6a14469669112735ae25f3eb4a6ab1141`; SOP `fc7486f07f05e21638c47c100d48b1fa161b307c`; main `4cb2c1424cb4689ace1c8d4cba234181b45f7cd3`.

### Source claims
- SJI_PROTOCOL specifies manual-first, JSON-first, hybrid input, UAP provenance, account isolation, status outcomes, and required acceptance tests. These are normative protocol claims, not proof that behavior exists.

### Inference / recommendation
- A stateless API plus relational metadata and private raw-object storage is a suitable reference architecture for the approved per-user SJI storage boundary.
- PostgreSQL RLS and object-level tenant scoping provide defense in depth when correctly configured and tested.

### Assumptions
- The intended product may support multiple save/account containers per authenticated user.
- A future approved identity integration can provide a stable, verifiable per-user subject. This is not currently proven.

### Unknown
- Provider, region, identity provider, ChatGPT adapter route, retention periods, legal basis, user consent UI, operational SLOs, and production runtime.

### Conflict
- SJI README uses legacy module names and “Samantha JSON Intelligence”; MasterPrompt and SJI_PROTOCOL govern the current name and architecture.
- Validator status strings do not exactly match protocol status identifiers.
- Validator's in-memory `raw_account_data` output needs an explicit persistence adapter to avoid duplicate raw storage and preserve exact original bytes.

### Unsupported
- Any claim that SJI backend, tenant isolation, persistent account storage, authentication, encryption, or ChatGPT end-to-end integration is already implemented or operational.

## 16. Scope and validation record

- **Files changed by this task:** this design document and AUDIT project-level tracking documents only.
- **Files not changed:** MasterPrompt, SJI branch, TestAccount branch, GKB, SDE, SOP, main, code, schemas, manifests, account JSON, Project settings, GitHub permissions, branch protection, GitHub Apps, hosting, and deployment.
- **Tests/CI:** not run; documentation-only task.
- **Status:** DESIGN DRAFT RECORDED / CLIENT-MANAGED GITHUB OPTION OWNER-APPROVED / BACKEND IMPLEMENTATION NOT AUTHORIZED.
- **Next action:** Owner review of decisions in section 13; implementation requires a separate explicit authorization after the design gates are resolved.


## 17. Owner-approved Client-managed GitHub storage option (2026-12-04)

The Owner has approved a second optional storage path for player-specific account data:

1. A Client may store that Client's own raw account JSON, validated UAP, and account-linked provenance/validation records in a separate private GitHub repository owned and controlled by that Client.
2. This repository must never be the official Samantha repository, a public/shared repository, or another Client's repository. Official Samantha files remain Owner-controlled and Client-read-only.
3. Samantha repository access is read-only by default. A GitHub connector connection does not prove repository access, write capability, synchronization, or durable retention. Any write-back needs a supported permission and separate explicit authorization.
4. A Client without GitHub may use files in that Client's private ChatGPT environment as a contextual fallback. This is not a guaranteed durable database or backup.
5. This optional path does not replace the proposed authenticated SJI backend for any future centrally managed service. The managed backend still requires verified per-user identity, consent, tenant isolation, retention/deletion controls, and P0 acceptance tests.
6. The current document remains a backend design draft. No GitHub integration, backend, storage, credentials, or runtime was implemented or validated by this decision.


## 18. Superseding Owner decision — centralized SJI backend design is not an approved architecture (2026-12-04)

The Project Owner has selected exactly two environments for Samantha: ChatGPT and GitHub. This supersedes the target architecture in this document wherever it proposes a stateless HTTPS API, API gateway, PostgreSQL-compatible service, managed object storage, identity-provider integration, hosted adapter, deployment environment, or any separate SJI backend. **None of those services may be provisioned or deployed.** This document is retained as historical technical exploration and must not be used as an implementation plan under the current architecture.

SJI remains a logical data/validation responsibility. Player account context may be supplied by the user within ChatGPT (for example, through an uploaded file or explicit values) and processed only to the extent supported by available ChatGPT tools. GitHub may store official SJI code, schemas, instructions, tests, and other approved artifacts; player-private account records must remain separate from official Samantha and GKB. If a user-managed private GitHub repository is used for personal account artifacts, it is still a GitHub repository controlled by that user, not a Samantha-hosted service.

No automatic synchronization, durable per-user database, tenant-aware service, server-side authorization, or persistent account storage is implied. Do not claim such capabilities. If account parsing or persistence cannot be performed within ChatGPT + GitHub, state the limitation and use a supported manual/contextual alternative. No code, schema, account data, connector configuration, or deployment change is authorized by this addendum.
