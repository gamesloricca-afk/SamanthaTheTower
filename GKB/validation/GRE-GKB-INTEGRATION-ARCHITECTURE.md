# GRE–GKB Integration Architecture

## Purpose

GRE (Game Reverse Engineering evidence workspace) and GKB (Game Knowledge Base) work together, but they have different responsibilities. GRE collects, indexes, stages, and presents evidence for review. GKB remains the canonical repository for Samantha's universal game knowledge.

This document describes the repository boundary. It does not claim that a player-facing Samantha runtime or automatic canonical ingestion has been implemented.

## Responsibilities

### GRE — evidence and review subsystem

- Preserve source snapshots and their immutable provenance.
- Inventory structural metadata without inferring runtime behavior from names or signatures.
- Stage candidate claims while retaining source and conflict references.
- Normalize a reviewed claim for canonical preview.
- Record explicit reviewer decisions (APPROVE, REJECT, DEFER) append-only.
- Provide evidence navigation and source-separated comparison.

GRE outputs are evidence and review records. A successful structural check, metadata lookup, or review decision is not by itself proof that a game mechanic is true.

### GKB — canonical universal knowledge

- Own the canonical claim schema, domain taxonomy, source/provenance model, and relationship model.
- Store accepted universal claims and preserve their applicable game-version context.
- Retain conflicting source statements separately when sources disagree.
- Keep objective claims distinct from sentiment/community observations.
- Preserve verification status independently from a GRE reviewer decision.

## Evidence lifecycle

1. A source is captured with its source identity, reference, date/version context, and snapshot integrity data.
2. GRE adapters inventory or stage supported records without silently dropping unknown fields.
3. GRE normalizes candidate claims for review while preserving raw source material and links to related claims/conflicts.
4. A reviewer records an explicit decision. DEFER and REJECT remain traceable; APPROVE validates a canonical preview.
5. An approved preview is eligible for a separate, explicit GKB ingestion step. The current review CLI does not write canonical domain files.
6. GKB retains claim provenance, applicable game version, verification status, and conflict relationships. Approval must not automatically imply VERIFIED.

## Conflict policy

- Keep competing fanmade statements as separate source-backed claims.
- Display their source attribution and limitations side by side.
- Do not rank sources or select a winner merely to eliminate a conflict.
- Record unresolved disagreements as conflicts; do not overwrite one claim with another.
- Structural metadata and keyword matches are navigation evidence, not proof of semantic equivalence or runtime behavior.

## Runtime and dependency boundary

- GRE is an ingestion/review pipeline, not a mandatory runtime dependency of GKB.
- GKB must remain usable when GRE tooling is not running.
- GRE may consume GKB schemas and validators through explicit interfaces; it must not maintain a duplicate canonical claim store.
- The evidence navigator's derived index is rebuildable and is not a replacement for canonical GKB data.
- SJI, SCII, and XLSX Reader remain separate systems. Account-specific save data must not enter universal GKB without review and explicit approval.

## Current implementation boundary

Implemented in this integration branch: GRE source snapshot staging, structural inventory and lookup, metadata explorer, evidence navigator, review CLI, canonical preview validation, and focused tests/workflows.

Not implemented or not established by this branch alone:
- automatic promotion of reviewed claims into canonical GKB domain files;
- a player-facing evidence UI;
- proof of runtime behavior from structural metadata;
- complete wiki, Reddit, or player-experiment ingestion adapters;
- automatic conflict resolution or source ranking.

## Safety invariants

- Preserve raw source records and unknown fields where practical.
- Keep game version, SDK version, metadata version, and publication date distinct.
- Treat imported SDK/GRE assertions as externally unverified until assessed.
- Keep reviewer decision and Samantha verification status as separate fields.
- Do not promote account-specific information into universal knowledge.
- Do not modify main as part of this integration.
