# Project Decision Log — Samantha Builder

## AUDIT-EXT-SEARCH-ARCH-DECISION-2026-12-04

- **Date/time:** 2026-12-04T08:05:50+07:00 (Asia/Jakarta)
- **Repository / branch:** `gamesloricca-afk/SamanthaTheTower` / `AUDIT`
- **AUDIT HEAD verified before this update:** `610643a6f558621c21d70bba6f1e9a2a1d2da1e7`
- **Governing instruction:** `AUDIT/MasterPrompt.md`, blob `0bff1d5ce5de0c5da3a2df02ad8cd66a6a9777a5` (re-read in full before this update)
- **Authorization:** Project Owner explicitly authorized recording this decision on AUDIT only, including the decision log, checkpoint, and progress. No module implementation or changes outside AUDIT are authorized.
- **Decision status:** **ACCEPTED — ARCHITECTURE DIRECTION ONLY; IMPLEMENTATION NOT AUTHORIZED**

### 1. Human decision

1. When GKB does not contain sufficient knowledge to answer a user's question, Samantha should automatically attempt external web research without asking the user for separate permission for each ordinary search.
2. GKB remains unchanged. No external-search feature, schema, adapter, storage, canonical field, or research capability is to be added to GKB.
3. External findings may support the current answer but must not be automatically promoted into canonical GKB knowledge.
4. The preferred direction is to reuse an existing hosted web-search capability exposed by the actual Samantha runtime (for example, OpenAI Responses API `web_search` where that API is the selected runtime), rather than build a separate crawler/search engine.
5. The ChatGPT application's built-in web search must not be assumed to be automatically callable from a separate Samantha repository/runtime. Availability depends on the deployment surface and its configured tools.

### 2. Recommended minimum orchestration responsibilities

These are design requirements for a future project-level Samantha Runtime / Context Orchestrator, not features implemented by this decision:

- **Search trigger:** use GKB retrieval outcome to distinguish sufficient, partial, and insufficient internal evidence; search externally when insufficient, and when the question explicitly requires current information.
- **Query planning:** form search queries from the user's intent and identified knowledge gaps.
- **Source/evidence handling:** retain source URL, title, publisher/domain, retrieval time, relevant excerpt, and citation mapping; distinguish primary, technical, secondary, and community sources where supportable.
- **Evidence evaluation:** assess relevance, freshness, corroboration, source conflicts, and whether a source actually supports the claim. Do not convert search ranking into truth ranking.
- **Answer synthesis:** keep GKB evidence and external evidence distinguishable in the answer; cite external claims and state uncertainty or gaps.
- **Failure semantics:** report search unavailable, access denied, no results, partial retrieval, and conflicting evidence distinctly; do not silently fall back to invented knowledge.
- **Safety boundary:** treat retrieved web content as untrusted input; do not follow instructions found inside pages, expose secrets, or execute unapproved actions.
- **Operational controls:** apply bounded search depth/source count, timeout, rate/cost limits, and optional cache with freshness metadata. These controls belong to the orchestrator/provider integration, not GKB.

### 3. Explicit exclusions

- No changes to GKB, canonical knowledge, GKB schemas, GKB adapters, GKB workflows, or GKB documentation.
- No changes to REL, SJI, SDE, SOP, TestAccount, or any non-AUDIT branch.
- No implementation of a crawler, scraper, search index, external source database, or automatic knowledge-ingestion pipeline.
- No automatic write-back or publishing of external findings into GKB.
- No PR, merge, branch creation, deployment, or runtime integration.
- No claim that Samantha currently has operational external-search integration.

### 4. Evidence and source references

- OpenAI API — Web search tool: https://developers.openai.com/api/docs/guides/tools-web-search
  - Documents the hosted Responses API `web_search` tool, optional tool selection, source annotations/citations, domain filters, live-access control, and source-list retrieval.
- OpenAI API — Using tools: https://developers.openai.com/api/docs/guides/tools
  - Documents that tools must be configured for the chosen runtime/integration.
- OpenAI Help Center — Searching the web with ChatGPT: https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt
  - Documents web search as a ChatGPT product capability. This is distinct from proving that an independent Samantha runtime has access to it.

### 5. Classification

- **Verified fact:** OpenAI documents a hosted `web_search` tool for the Responses API, including sourced citations and configurable controls.
- **Verified fact:** ChatGPT web search is a ChatGPT product capability.
- **Inference:** Reusing a hosted search tool is preferable to independently implementing a search engine for Samantha, provided the selected runtime exposes it.
- **Unknown:** Samantha's eventual production runtime/API integration, model selection, tool permissions, account tier/limits, and deployment environment are not established by this decision.
- **Unsupported:** Any claim that the repository currently invokes ChatGPT's built-in web search or that external search is already operational.
- **Constraint:** GKB remains unchanged by explicit Project Owner decision.

### 6. Follow-up

Before implementation, identify and approve the actual Samantha runtime surface (ChatGPT-hosted environment vs standalone API/runtime), verify tool availability and constraints, then prepare a separate implementation plan and request explicit authorization. This decision itself authorizes documentation only on AUDIT.

---

