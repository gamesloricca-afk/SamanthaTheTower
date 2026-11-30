# GKB Integration Workflows

This directory documents source-ingestion contracts and crosswalks. It is not canonical mechanics storage.

## Documents

- [GRE + TheTowerSDK → Samantha GKB Ingestion Pipeline](GRE-SDK-INGESTION-PIPELINE.md) — dual-source capture, staging, validation, review, and explicit publication lifecycle.
- [GRE to TheTowerSDK domain crosswalk](gre-sdk-domain-crosswalk.json) — 20-domain candidate navigation map. Mappings are not semantic equivalence assertions.

## Operating boundary

- Run the new staging workflow from branch `GKB`: `.github/workflows/gkb-gre-sdk-ingestion.yml`.
- GRE source branch is `TestAccount`; each run captures its exact commit.
- SDK source is pinned to TheTowerSDK release commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`, whose package manifest declares `thetowersdk@0.14.1`.
- The workflow is read-only and uploads staging artifacts. It does not write canonical claims.
- Only reviewed controlled previews may be passed to `GKB/adapter/canonical-publisher.mjs` with explicit `--publish`.

See the pipeline document for evidence levels, version separation, review requirements, failure handling, and publication commands.
