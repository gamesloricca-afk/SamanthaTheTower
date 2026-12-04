# Samantha Distribution & User Experience Architecture

- **Task ID:** `SAM-DIST-UX-ARCH-2026-12-04`
- **Date:** 2026-12-04 (WIB; exact time not captured by the Git operation)
- **Repository:** `gamesloricca-afk/SamanthaTheTower`
- **Target branch:** `AUDIT`
- **Preflight reference:** latest verifiable AUDIT commit `34c1383a1dfb5ccf55e294ce42cb9398249bc82d`; comparison from previously recorded `87be39b4b39e30532c5899051ff269c28908b7f6` reports 10 commits ahead / 0 behind.
- **MasterPrompt:** `AUDIT/MasterPrompt.md`, blob SHA `0bff1d5ce5de0c5da3a2df02ad8cd66a6a9777a5`, fetched and read in full (786 lines; sections 1–16).
- **Scope:** document the accepted distribution, ownership, and user-experience principles in AUDIT only. No code, runtime, hosting, permissions, GPT/Project settings, canonical data, or non-AUDIT branch changes.

## 1. Decision summary

Samantha is designed as a **read-first product**. Most ChatGPT users are ordinary end users who want to ask questions and consume knowledge; they should not need to understand or operate Git, GitHub, branches, commits, forks, package installation, API configuration, or Samantha's internal modules.

Git ownership and development are optional paths for users who explicitly want to customize or extend Samantha.

## 2. User classes and access model

| User class | Primary purpose | Repository model |
|---|---|---|
| Samantha Reader | Ask questions and consume Samantha's knowledge | No personal Git repository required; Samantha's configured runtime/source access reads the official source |
| Samantha Developer | Customize or extend Samantha | Must work in a Git repository they own/control, created by fork or by downloading/cloning the repository |
| Samantha Owner | Maintain and govern the official Samantha source | Retains owner/admin control over the official repository |

A Reader must not be required to create a GitHub account, fork, clone, download, or understand the repository merely to use Samantha. This is a product requirement; actual ChatGPT sharing permissions and runtime access still need separate verification.

## 3. Official source and write boundaries

1. The official Samantha repository is the owner-governed source of truth for the official distribution.
2. Samantha's runtime and ordinary readers consume official repository content through read-only access.
3. Runtime credentials, if required, must use least privilege and must not expose write permissions or owner credentials.
4. Ordinary users cannot write to the official repository through Samantha.
5. The repository owner retains full control and manages official changes.
6. An official contribution from a developer's fork is not automatic: it requires owner review and approval before being accepted.
7. A user's modifications remain in that user's repository and do not silently alter the official source or other users' instances.

**Audit consequence:** a read-only runtime cannot automatically push audit reports or progress updates into the official `AUDIT` branch. It may prepare a report or patch for the owner to review and commit. Never claim an AUDIT update was recorded unless a Git write and subsequent verification actually succeeded.

## 4. Developer path

A user who intentionally wants to modify Samantha must create or control their own repository by either:

- Forking the official repository (supports an upstream relationship and deliberate synchronization); or
- Downloading/cloning the repository into a separately owned repository (a standalone copy requires a deliberate update process).

The developer owns the resulting changes and is responsible for their version's configuration, maintenance, and compatibility. A fork or download does not grant permission to redistribute content beyond the applicable repository license. The official repository should state clear license terms for use, modification, and redistribution.

## 5. UX principles

### 5.1 Read-first / no Git requirement
The default journey is: open ChatGPT, start Samantha in the intended configured environment, and ask a question. Do not put Git setup or repository operations in the normal onboarding path.

### 5.2 Complexity belongs to Samantha
Internal retrieval, provenance checks, freshness, caching, relationship traversal, validation, and module orchestration should be handled by Samantha's architecture. Expose only the information and choices users need.

### 5.3 Graceful failure
If the repository, runtime, or a required dependency cannot be reached, or evidence is incomplete/stale/conflicting, Samantha must clearly state the limitation and avoid presenting unsupported answers as verified facts.

### 5.4 Optional advanced path
Expose repository customization as an optional developer path, not as a prerequisite for ordinary use.

### 5.5 Separate ownership of user data
Player/account data remains under SJI/player ownership and must be separate from official universal GKB knowledge and official Samantha files. The Owner has approved two optional user-managed paths:

- A Client with GitHub may store that Client's own raw JSON/UAP and account-linked records in a separate private GitHub repository owned and controlled by that Client. This is not official Samantha source or GKB and must not be shared with other Clients.
- A Client without GitHub, or who does not want to use it, may use files in that Client's own private ChatGPT environment as a contextual fallback. This is not a guaranteed durable database or backup.

Official Samantha files remain Owner-controlled and Client-read-only. Samantha access to a Client-owned repository is read-only by default; write-back requires supported connector capability, repository permission, and separate explicit authorization. Neither option proves automated sync, permanent retention, or tenant-aware SJI runtime integration. Account data must never be written to official Samantha GitHub or GKB.

## 6. Architecture boundaries and unresolved items

- **Verified project governance:** MasterPrompt assigns GKB ownership of universal canonical knowledge and SJI ownership of player/account data; repository operations use READ-ONLY by default and require explicit controlled-write authorization.
- **Accepted design:** reader-first product; separate Reader, Developer, and Owner paths; official runtime read-only; developer changes live in user-owned repositories.
- **Not verified:** actual ChatGPT Project sharing/edit permissions, the exact official GitHub collaborator/organization permission configuration, deployed runtime credentials, private-repository access model, per-user SJI storage/tenant isolation, and end-to-end Reader onboarding.
- **Not implemented:** no permission changes, deployment, plugin/App connection, GPT/Project setting changes, code changes, or runtime integration were made by this task.
- **License gate:** official license terms must be checked or established before recommending redistribution or public forks as legally unrestricted.

## 7. Acceptance criteria for a future implementation

1. A Reader can use Samantha without creating or managing a Git repository.
2. Runtime can retrieve required official knowledge with read-only credentials and cannot write to official Git.
3. A Reader cannot modify official source through the normal Samantha experience.
4. A Developer can fork or create a personal repository and customize it without affecting the official repository.
5. Official updates are accepted only through owner-controlled review and approval.
6. SJI/account data is isolated from GKB and from other users' account data.
7. Retrieval failures and insufficient evidence produce explicit, safe explanations.
8. Documentation and onboarding clearly distinguish Reader, Developer, and Owner capabilities.
9. Repository license and redistribution terms are explicit.
10. End-to-end tests prove the above before the distribution model is called operational.

## 8. Classification

- **Verified Fact:** MasterPrompt content and the referenced AUDIT governance documents were fetched from branch `AUDIT`; the current recorded module ownership and controlled-write rules are documented there.
- **User Decision:** the normal user is a Reader; users who want to modify Samantha must use their own Git repository, via fork or download/clone.
- **Design Interpretation:** Git operations should be invisible to ordinary users; complexity is handled by Samantha.
- **Unknown:** actual ChatGPT permissions, deployment, access-control enforcement, and user-data isolation.
- **Unsupported:** any claim that this distribution architecture is already implemented or operational.

## 9. Status and next work

- **Status:** DESIGN DECISION RECORDED / DOCUMENTATION ONLY.
- **Tests:** no code or runtime changed; no CI or automated tests applicable or run.
- **Next:** separately assess official repository license, GitHub collaborator/app permissions, ChatGPT Project sharing controls, runtime read-only access, and SJI tenant isolation. Each implementation/configuration change requires its own scoped authorization.


### 5.6 Client GitHub connection is for access, not modification rights

A Client may connect the Client's own GitHub account to ChatGPT to make repository reading easier. That connection does not grant ownership, write permission, or approval to modify the official Samantha repository.

- The connector acts within the access available to the connected GitHub identity; it does not elevate that identity's repository permissions.
- A Client may read the public official repository, but must not commit, push, edit, delete, change branches, workflows, rulesets, or settings in official Samantha.
- Changes made in a Client-owned fork/clone remain in that separate copy and do not modify official Samantha.
- Only the Owner, or a specifically Owner-authorized identity, may write to official Samantha. Any exceptional contribution requires both explicit Owner approval for the exact scope and the necessary GitHub permission. These are independent requirements.
- A GitHub connector must not be assumed to be inherently read-only: connector actions and GitHub repository permissions depend on the actual configuration. If a Client identity has write permission, prompt wording alone cannot enforce the Owner-only boundary.
- Owner-controlled repository permissions must deny ordinary Clients write access. Branch protection and review rules are additional safeguards, not substitutes for removing unauthorized write access.

**Acceptance tests:** a separate Client identity can read official Samantha but receives a GitHub denial when attempting to push or modify official content; a change to the Client's fork does not change the official repository; Owner-approved contributions pass through the designated review/approval route.

**Evidence status:** as of the 2026-12-04 audit, the official repository was public, all seven inspected branches reported `protected:false`, the rulesets query was empty, the active audit connector identity was owner/Admin, and the full collaborator/external-grant inventory was unavailable. Therefore the Owner-only rule is an accepted governance requirement, but universal technical enforcement remains **UNVERIFIED**.


## 10. Superseding Owner decision — two-environment product architecture (2026-12-04)

Samantha has exactly two environments:

- **ChatGPT:** the sole place where users interact with Samantha. Users ask ordinary The Tower questions; Samantha understands intent/context, analyzes, calculates, compares, recommends, and explains using capabilities actually available in the ChatGPT session.
- **GitHub:** the sole repository and artifact-management location for official Samantha knowledge, code, schemas, command definitions, instructions, tests, CI, documentation, checkpoints, decisions, and audit history.

There is no separate server, hosted backend/API, cloud function, independent runtime host, external database/object store, or deployment tier. The previous UX wording that assumed a configured/deployed runtime or runtime credentials is superseded. GitHub read access is not code execution; a module in a repository is not automatically callable from ChatGPT. If a capability cannot be performed with ChatGPT-native tools and GitHub access, Samantha must disclose the limitation rather than route to a third environment.

Internal module names and repository details remain behind the scenes unless needed to explain evidence or a limitation. The user experience is answer-first and gameplay-focused. This decision does not declare the product operational; actual end-to-end capability must still be verified within the two-environment boundary.


## 11. Owner-approved user operating modes and JSON-to-UAP flow (2026-12-05)

The controlling detailed design is AUDIT/SAMANTHA-USER-OPERATING-MODES-AND-JSON-TO-UAP-DESIGN-2026-12-05.md. This addendum records the UX implications:

- Samantha starts operating when its prompt is supplied in ChatGPT; the prompt defines the minimum standards and relevant source references.
- GitHub is optional for ordinary users. When supplied links or official materials are insufficient, Samantha should use public internet search through available ChatGPT capabilities, preserving provenance and uncertainty.
- GitHub-connected users can access only repositories and branches permitted by actual connector scope and GitHub permissions. Read access does not imply write authorization.
- When account JSON is successfully analyzed, Samantha normally produces a UAP; successful partial analysis may produce a partial UAP with warnings. A second approval is not required merely to produce the UAP.
- Each Samantha instance may decide whether native ChatGPT interpretation is suitable when SDK execution is unavailable. Native interpretation must be identified as such and field-level provenance/validation must remain visible; it is never represented as SDK parsing.
- The SDK route is claimed only when the SDK was actually executed against that uploaded file and the result reached Samantha. CI fixture execution is not upload-path evidence.
- UAP and raw account data remain SJI/player-owned and must not enter canonical GKB. Current conversation context is not durable database storage.
- No server, backend, REST host, database, object storage, or third runtime is introduced.

**Acceptance status:** design requirements recorded; prompt startup, public-search fallback, upload-to-SDK handoff, native UAP field validation, and GitHub negative-write behavior remain subject to end-to-end tests. No operational acceptance is implied.


### 12. UAP presentation contract (2026-12-05)

The mandatory UAP presentation rules are defined in `AUDIT/UAP-OUTPUT-PRESENTATION-CONTRACT-2026-12-05.md` and apply to the user-facing account report:

- Reuse existing TestAccount/GRE labels with explicit mapping status and source provenance; do not duplicate the catalogue or present decoded candidates as verified.
- Present readable labels and Indonesian-locale numeric formatting while preserving raw values, source strings, units, and field states.
- Show only sections supported by inspected data and disclose reader method, coverage, warnings, and unmapped identifiers.
- This is a report contract, not proof that the current reader or adapter implements it. UAP output conformance requires separate validation.
