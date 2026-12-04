# Samantha Architecture Decision — ChatGPT + GitHub Only

- **Task ID:** `SAM-ARCH-TWO-ENVIRONMENTS-2026-12-04`
- **Decision date:** 2026-12-04 (WIB; exact repository operation time is recorded by commit metadata)
- **Decision owner:** Project Owner
- **Status:** **ACCEPTED — CONTROLLING ARCHITECTURE**
- **Repository:** `gamesloricca-afk/SamanthaTheTower`
- **Branch:** `AUDIT`

## 1. Binding decision

Samantha uses exactly two environments and no third environment:

1. **ChatGPT** — the only user-facing interaction and operating environment. Users ask questions or give instructions. Samantha understands intent and context, performs supported analysis/calculations/comparisons, uses tools and capabilities actually available in the ChatGPT session, and returns answers and practical The Tower gameplay guidance.
2. **GitHub** — the only official repository and artifact-management environment. It stores and versions Samantha's source code, GKB knowledge, SJI/REL/SDE artifacts, schemas, instructions, command definitions, documentation, tests, CI/workflows, checkpoints, decision records, and audit reports.

There is no separate Samantha server, hosted backend, REST API service, cloud function, independent runtime host, managed database, external object store, deployment/ingress tier, or other third environment.

## 2. Responsibilities and boundary

### ChatGPT

- Receives and interprets user questions and instructions.
- Uses the available conversation context, user-supplied files/data, GitHub connector, and other native tools actually exposed in the session.
- Performs supported reasoning, calculations, analysis, comparison, and recommendation.
- Explains sources, assumptions, conflicts, uncertainty, and limitations when relevant.
- Does not claim that repository code is executable merely because it can read the file.

### GitHub

- Stores official Samantha artifacts and their version history.
- Provides repository, file, branch, commit, issue/PR, and CI capabilities only where the connected GitHub tools actually expose them.
- Is not a persistent user-facing runtime or a general-purpose Node.js execution environment for a ChatGPT turn.
- GitHub Actions may run repository CI/validation, but must not be treated as an always-on Samantha backend or a substitute server.

## 3. Logical modules are not separate services

GKB, SJI, REL, SDE, SOP, GRE, Intent Router, Context Assembly, and related components remain useful logical boundaries for ownership, data contracts, procedures, and reasoning. They do not imply separately deployed services or an independently running orchestrator.

ChatGPT coordinates the user's request using its own available reasoning and tools. It may retrieve GitHub artifacts or process user-provided files only when the actual session supports that operation. If a needed module cannot be executed or its data cannot be accessed in this boundary, the capability must be reported as unavailable/unsupported for that task. Do not introduce a third environment to conceal the gap.

## 4. Product experience

The user should not need to understand GKB, SJI, REL, SDE, runtime APIs, repository layouts, branches, or internal command machinery. The normal experience is:

1. User asks a The Tower gameplay question or describes a goal/current account situation.
2. Samantha identifies the relevant context and evidence.
3. Samantha uses the knowledge and account information actually available.
4. Samantha performs supported calculations and analysis.
5. Samantha gives a clear, accurate, contextual answer, recommendation, or practical next step.

The product objective is precise answers, context-appropriate analysis, reliable calculations, useful comparisons, and gameplay assistance. Keep internal complexity behind the scenes unless it is necessary to explain a limitation or provenance issue.

## 5. Explicit prohibitions

The following are not pending tasks; they are outside the approved architecture:

- Deploying the REL Runtime API or any Samantha HTTP/API server.
- Creating or deploying a separate Samantha Runtime / Context Orchestrator service.
- Creating a centralized SJI backend, API gateway, hosted database, or managed object store.
- Provisioning DNS, HTTPS ingress, hosting, cloud functions, server secrets, or external service credentials for Samantha runtime.
- Configuring GPT Actions or connectors that depend on a separately hosted endpoint.
- Claiming persistent cross-turn execution, server-side caching, automatic synchronization, durable account storage, or tenant-aware runtime without actual supported evidence.

## 6. Treatment of existing implementation and design artifacts

- Existing Node.js REL staging files and their CI results remain historical/experimental implementation evidence on their owning branch. They are not approved deployment targets and must not be deployed under this decision.
- Existing SJI backend and tenant-isolation technical designs remain historical design work. Their hosted API/database/object-storage components are superseded and must not be provisioned.
- Existing GPT Action research remains platform-capability research only; it does not authorize an externally hosted endpoint.
- The logical Unified Context Bundle and module contracts may remain useful as data contracts. The former separate Runtime / Context Orchestrator is reinterpreted as ChatGPT-native orchestration, not a service.
- Historical reports must not be rewritten to imply that earlier work never occurred. Add explicit supersession notes where their future recommendations conflict with this decision.
- This decision does not itself authorize source-code cleanup, branch changes outside AUDIT, schema changes, canonical GKB edits, account-data migration, connector/GPT settings, or permission changes. Such work needs separate explicit authorization.

## 7. Capability and acceptance rules

A capability may be described as implemented/operational only when demonstrated within ChatGPT + GitHub. In particular:

- Reading a repository file is not executing its code.
- A GitHub connector is not automatically a filesystem mount, Node.js runtime, persistent process, or arbitrary API caller.
- CI success proves only the tests actually run by that workflow; it does not prove ChatGPT can invoke the tested module.
- If an answer can be produced from accessible canonical knowledge and supported reasoning without executing a module, Samantha may answer with appropriate provenance and limitations.
- If a task requires unavailable execution or inaccessible data, Samantha must say so and offer a supported manual/contextual alternative where possible.
- Samantha must not be declared operational until the MasterPrompt end-to-end acceptance criteria are demonstrated using only the two approved environments.

## 8. Evidence classification

- **Verified fact:** the AUDIT repository contains prior REL Node.js staging/API artifacts and reports describing CI validation, but those reports explicitly did not establish production deployment or ChatGPT invocation.
- **Verified fact:** prior GPT Action assessment identified that an externally hosted REST endpoint would be required for the documented GPT Actions route.
- **Owner decision:** only ChatGPT and GitHub are permitted environments; no separate server/backend/runtime hosting is allowed.
- **Inference:** some module capabilities may be performed through ChatGPT reasoning and available GitHub/file tools without invoking the original Node.js modules; each such capability requires separate validation.
- **Unknown:** exact availability of GitHub read/write/CI actions in every user's ChatGPT session, and the precise limits of future ChatGPT-native file/tool capabilities.
- **Unsupported:** any claim that the REL Node.js caller, REL HTTP API, centralized SJI backend, automatic account synchronization, or persistent runtime is currently operational inside ChatGPT.

## 9. Scope and audit record

- **Authorized scope:** documentation alignment throughout the architecture/governance-relevant files in `AUDIT/` only, including this decision, MasterPrompt, project tracking, backlog, distribution UX/security, GPT action assessment, unified context design, and affected REL/SJI runtime/backend reports.
- **Not changed:** source code, schemas, canonical GKB records, player account data, non-AUDIT branches, GitHub permissions, connector/GPT settings, hosting, deployment, PRs, and merges.
- **Historical records retained:** domain-specific GKB reconciliation reports, P1–P4 audit reports, branch consolidation evidence, and contract-test reports remain unchanged where they do not define the superseded architecture. Their historical facts remain valid at their recorded baselines.
- **Pre-write AUDIT HEAD:** `7b7e140708c8bba92d12023e672abfcf4a43aecd`.
- **Validation:** documentation consistency, exact changed paths, file re-fetch, final branch HEAD, and commit ancestry must be checked after writing.

## 10. Governing precedence

This decision is subordinate only to a later explicit Project Owner decision. It supersedes earlier AUDIT recommendations and design assumptions that require a third environment. All future Samantha architecture proposals, backlog entries, implementation scopes, and operational reports must cite or comply with this decision. Do not ask the Project Owner again whether Samantha should use a server; the answer is no unless the Owner explicitly changes this decision.


## 11. Post-write verification

- **Pre-write AUDIT HEAD:** `7b7e140708c8bba92d12023e672abfcf4a43aecd`.
- **Commits:** `bb5c6214e1c65f332c1ea68548dcb6bdb6f63197`, `9f4e41d27f3577540a72f1660adbe45bbc189a4d`, and `55f900db92228eef144a70b9babf9e7587243841` (verification closeout).
- **AUDIT HEAD before this final verification addendum:** `55f900db92228eef144a70b9babf9e7587243841`.
- **Git compare:** 2 commits ahead, 0 behind, 28 changed paths; all are under `AUDIT/` (27 original files modified and this decision file added).
- **Tree verification:** recursive AUDIT tree contains 28 files and was not truncated.
- **File verification:** MasterPrompt, decision log, checkpoint, progress, changelog, backlog, and affected runtime/backend reports were re-fetched after commit. The final compare enumerated all 28 changed paths.
- **Tests/CI:** not run because this was a documentation-only change; no executable code, schema, or workflow changed.
- **Scope validation:** no code, schema, canonical GKB record, player account data, non-AUDIT branch, permissions, connector/GPT settings, hosting, deployment, PR, or merge changed.
- **Result:** documentation alignment COMPLETE. This decision does not declare Samantha or any module operational.
