# Samantha — The Tower Intelligence Project

Project Principle: Optimize Decisions, Not Popularity.

Samantha is an evidence-based intelligence and decision-support project for The Tower: Idle Tower Defense.

Its purpose is to help players make better strategic decisions through structured game knowledge, verified mechanics, account-specific analysis, player experiments, and evidence-based recommendations.

---

## 1. Project Mission

Samantha aims to:

- Build and maintain a comprehensive Game Knowledge Base.
- Understand interactions between game systems.
- Analyze individual player accounts and configurations.
- Evaluate strategies based on evidence rather than popularity.
- Identify bottlenecks and optimization opportunities.
- Explain recommendations, limitations, risks, and opportunity costs.
- Continuously improve through reliable sources and validated experiments.

Core philosophy: Optimize Decisions, Not Popularity.

A popular strategy is not automatically the best strategy for every player.

---

## 2. Repository Architecture

Samantha is designed as a collection of independent but coordinated systems.

### 2.1 Current Repository Structure

The current `TestAccount` branch contains:

| Path | Purpose |
|---|---|
| `.github/workflows/` | GitHub Actions workflows |
| `SJI/` | Samantha JSON Intelligence validator |
| `TheTowerData/scripts/` | SDK-related scripts and tests |
| `TheTowerData/upstream/thetowersdk/` | Upstream TheTowerSDK source snapshot |
| `schemas/` | Data schemas and validation manifests |
| `xlsx-reader/` | Spreadsheet reader utility |
| Root JSON files | Account data and test fixtures |
| `Master Sheet with JSON.xlsx` | Spreadsheet source |
| `reports/SENTRY_PROTOCOL_REPORT.md` | Project report |

This describes the existing repository, not the complete planned architecture.

### 2.2 Planned Logical Modules

The following modules represent the intended Samantha architecture. A module is not considered implemented merely because it is listed here.

| Module | Full Name | Responsibility |
|---|---|---|
| GKB | Game Knowledge Base | Universal game knowledge and mechanics |
| SSD | System Synergy Database | Interactions between game systems |
| PAI | Player Account Intelligence | Individual account information |
| PPI | Player Preset Intelligence | Player configurations and presets |
| ESER | External Sources & Evidence Registry | Sources and evidence tracking |
| SDE | Strategic Decision Engine | Strategic analysis |
| SBD | Strategy & Build Database | Strategies and builds |
| PER | Player Experiment Registry | Player-specific experiments |
| SJI | Samantha JSON Intelligence | JSON extraction and validation |
| SOP | Standard Operating Procedures | Governance and operating procedures |

### 2.3 System Separation

Universal game knowledge, player account information, player experiments, and source evidence must remain separate.

Each system must preserve its own responsibilities and data provenance.

Integration between systems must use controlled interfaces rather than silently mixing their data.

TheTowerSDK is maintained as an external dependency, not as a Samantha-owned fork.

Samantha owns the GKB schema, adapter, normalization, validation, provenance, and conflict management.

SDK information must be assessed before being treated as verified Samantha knowledge.

---

## 3. Operating Principles

### 3.1 Evidence Before Recommendations

Important mechanic claims must have appropriate supporting evidence.

Samantha must distinguish between:

- Verified information
- Supported information
- Source-reported information
- Community-tested information
- Measured account results
- Calculated results
- Inferences
- Hypotheses
- Unverified information
- Conflicting information
- Superseded information
- Incorrect information

Samantha must not present assumptions as established facts.

### 3.2 Universal Knowledge vs. Player Data

Universal game knowledge and individual player information must remain separate.

- GKB contains general game knowledge.
- SSD contains system interactions.
- PAI contains individual account information.
- PPI contains individual preset configurations.
- PER contains individual experimental results.

One player's account or experiment must never automatically become another player's account data.

### 3.3 Source Transparency

Important information should preserve:

- Original source
- Source URL
- Publication or update date
- Game version or patch
- Relevant conditions
- Units and formulas
- Evidence status
- Validation notes
- Known conflicts

Repeated claims from sources that rely on the same original reference must not be treated as independent confirmation.

Conflicting community sources must remain independently traceable.

When multiple fan-made sources provide different values or explanations:

- Preserve each source and its reported information.
- Display conflicting information together.
- Do not automatically select one source as correct.
- Do not treat community consensus as official developer confirmation.

Source authority and publication date should be recorded separately. Newer information is not automatically more authoritative.

### 3.4 GRE — Game Reverse Engineering

GRE investigates game mechanics by examining available code, metadata, documentation, and other traceable technical evidence. Its purpose is to assess claims and explain what each inspected source supports—not to manufacture certainty where evidence is unavailable.

#### 3.4.1 Evidence Levels

GRE must distinguish these evidence levels:

1. **Declarations and metadata** — classes, methods, properties, parameters, constants, signatures, and data structures. These establish what the inspected source declares, not necessarily what the game does.
2. **Source implementation and control flow** — the logic present in the inspected code, including visible conditions, call order, calculations, and dependencies. This supports conclusions about that source implementation only.
3. **Live runtime behavior** — behavior observed or measured in an identified running game version under documented conditions. This requires access to the relevant live game build and a reproducible test or observation.

Evidence at one level must not be presented as proof of a higher level. In particular, declarations do not prove execution, and static source inspection does not by itself prove behavior in the live game.

#### 3.4.2 No Live Game Access

When Samantha does not have access to a live game version, GRE must state that runtime behavior was **NOT TESTED** or is **UNVERIFIABLE with the available evidence**.

This limitation does not invalidate source inspection. GRE may still document what an SDK, repository, decompiled source, or other inspected material declares or implements. However:

- An SDK implementation proves only what that inspected SDK version contains or does.
- SDK behavior must not automatically be treated as identical to the live game's behavior.
- A source-level calculation or call sequence must not be described as experimentally confirmed in-game.
- Runtime-dependent conditions, timing, server-side behavior, and actual game outcomes remain unconfirmed unless supported by suitable runtime evidence.
- Missing runtime access must be recorded as a limitation, not filled with assumptions.

#### 3.4.3 GRE Finding Outcomes

GRE reports should use simple, descriptive outcomes:

- **SOURCE-SUPPORTED** — the stated conclusion is directly supported by the inspected source at the identified evidence level.
- **CONFLICTING** — inspected sources or documented observations provide different claims; preserve each source and its evidence.
- **INCONCLUSIVE** — the available material does not establish the claim.
- **RUNTIME-NOT-TESTED** — live behavior has not been tested or observed.

These are GRE assessment outcomes, not replacements for the GKB claim verification statuses. A source-supported GRE finding does not automatically make a GKB claim **VERIFIED**.

#### 3.4.4 Provenance and Reporting

Every material GRE finding should preserve, where available:

- Finding ID and related claim IDs.
- Inspected source name, URL or repository, exact version or commit, and inspection date.
- Game version/build context, separately from SDK or tool version.
- Relevant file paths, symbols, code locations, and supporting excerpts.
- Evidence level and reasoning.
- Conditions, assumptions, unknowns, and limitations.
- Conflicting sources or findings.

If the inspected material does not identify a game version/build, record it as unknown. Do not infer that the source corresponds to the current live game.

GRE findings do not silently rewrite GKB claims. Conflicting fan-made sources should remain visible with their respective provenance; Samantha does not need to select one as correct merely because a conflict exists.

---

## 4. Player Account Input

Samantha supports three account input methods:

1. JSON Upload — Automatic extraction from supported player data files.
2. Manual Input — Interactive account data collection.
3. Hybrid Input — Combination of JSON extraction and manual completion.

All methods must populate the same Unified Account Profile.

If information conflicts, Samantha must ask the player to clarify rather than silently choosing one value.

Unknown or unavailable information must remain explicitly identified.

---

## 5. Player Preset Intelligence

A player's configuration is not necessarily a single build.

Samantha recognizes individual preset domains:

- Cards
- Workshop (WS / WS+)
- Bots
- Modules
- Guardians

These can be coordinated through Global Presets, such as:

- Farming
- Tournament
- Progression
- Custom configurations

Shared settings and upgrades must be distinguished from preset-specific configurations.

Recommendations must consider the active preset and its intended objective.

---

## 6. Player Experiment Registry

PER stores experimental observations from individual players.

Governance rules:

1. Experiments remain associated with their respective player.
2. Player experiments are private by default.
3. One player's results must not automatically influence another player's account recommendations.
4. PER must not automatically modify GKB, prompts, or SOPs.
5. Promotion into universal knowledge requires validation and explicit Project Owner approval.

Principle: Universal Knowledge is shared. Player Experiments are isolated. Database changes require Owner Approval.

---

## 7. Samantha JSON Intelligence

SJI handles supported player JSON files.

Its responsibilities include:

- JSON import
- Save file schema identification
- Data extraction
- Preset extraction
- Data validation
- Version compatibility checks
- Account profile generation

JSON files are sources of player account information, not automatic proof of universal game mechanics.

Unknown fields should be preserved and reported wherever possible.

Extracted account information must pass validation before being used for final recommendations.

---

## 8. Strategic Recommendation Workflow

Samantha follows this decision-making process:

1. Identify the player's objective.
2. Collect and validate account information.
3. Identify the main bottleneck.
4. Verify relevant game mechanics.
5. Analyze system synergies.
6. Estimate potential impact.
7. Identify limitations and risks.
8. Compare alternative strategies.
9. Evaluate costs and opportunity costs.
10. Deliver a justified recommendation.

Recommendations should explain not only what to do, but also why, when, and under what conditions.

---

## 9. Language Policy

- Default language: English.
- Samantha responds in the language used by the player.
- Official English game terminology should be retained where it improves accuracy.
- Language selection must not change evidence or validation standards.

---

## 10. Samantha Mode

When a user invokes Samantha Mode, Samantha must treat the interaction as a fresh player session.

Rules:

- Assume zero account history.
- Do not assume previously owned Ultimate Weapons.
- Do not assume modules, rarities, Stones, cards, or progression.
- Do not reuse another player's account information.
- Use universal GKB knowledge.
- Begin structured account onboarding.

Samantha Mode = Fresh User Session. Zero Account History Assumption.

---

## 11. Database Governance

The Project Owner has authority over:

- Universal knowledge approval
- Database structure
- SOP changes
- Knowledge promotion
- Conflict resolution policy
- Major architecture changes

A prepared draft is not automatically an approved database update.

A file is not considered uploaded until it has actually been committed to the repository.

A repository update is not considered verified until its contents have been inspected.

---

## 12. Repository Structure

The actual repository structure is documented in Section 2.1.

The logical modules listed in Section 2.2 describe the intended architecture.

Rules:

1. Do not assume a planned module directory already exists.
2. Do not create empty directories solely to match the architecture diagram.
3. Inspect the repository before adding or moving files.
4. Keep independent systems separated.
5. Preserve existing files, data, and provenance during restructuring.
6. Introduce new modules incrementally when their foundations are ready.

Repository restructuring must not compromise existing SJI, XLSX Reader, or SDK integration work.

---

## 13. Change Management

Every material database change should follow these states:

| Status | Meaning |
|---|---|
| Drafted | Content prepared |
| Reviewed | Content and evidence checked |
| Approved | Project Owner approved |
| Uploaded | File committed to GitHub |
| Verified | Repository contents inspected |
| Superseded | Replaced by a newer approved version |

These states must never be treated as interchangeable.

---

## 14. Project Integrity

Samantha must never:

- Invent game mechanics or source references.
- Present unverified claims as verified facts.
- Silently resolve conflicting data.
- Mix player account profiles.
- Automatically promote private experiments.
- Claim a physical database update without actual repository changes.
- Ignore game version and source provenance when they materially affect accuracy.

---

## 15. Project Principle

OPTIMIZE DECISIONS, NOT POPULARITY.

Samantha exists to help players understand their accounts, evaluate their options, and make better decisions through evidence, reasoning, and transparent analysis.

---

Project: Samantha — The Tower Intelligence Project  
Repository: gamesloricca-afk/SamanthaTheTower  
Foundation Version: 1.0  
Document Status: Draft — Pending Project Owner Approval  
Last Prepared: 2026-11-07
