# Source and Evidence Audit — Chain Lightning Pilot

**Inspection date:** 2026-12-31  
**Scope:** read-only inspection of existing SJI, GKB, SDE, and TestAccount files.

## SJI findings

1. The pinned SDK save-format fixture documents `ultimateWeaponUnlocked` as a boolean list indexed by weapon order; index 0 is Chain Lightning.
2. The same fixture documents `stones` as a raw save-root balance candidate.
3. The SDK 0.14.1 Ultimate Weapons reader exposes typed `slots`, `meta`, `warnings`, and `baseStatChunkingPlausible`.
4. The staged SJI bridge lists 17 SDK reader bindings, including `readUltimateWeaponsFromSaveRoot`.
5. The current browser entrypoint `SJI-BROWSER-BUNDLE-001/sji-towersdk-browser.mjs` imports all 17 readers and calls the staged bridge. Browser-bundle CI run `48581724624` passed with the actual pinned TowerSDK 0.14.1 and synthetic export; the SJI README records 13 readers as read, 2 no_data, 2 empty, and zero unavailable/error states.
6. Older `SDK-TO-UAP-MAPPING.md` and `SDK-READER-INVENTORY.md` text still describes the original seven-reader runner or says browser integration is pending. A separate `SJI-STAGING-002` four-fixture harness also exercises seven readers. These are older artifacts and must not be mistaken for the current 17-reader browser entrypoint.
7. The Chain Lightning pilot additionally executed the actual TowerSDK 0.14.1 parser and current 17-reader bridge against a synthetic save. GitHub Actions run `52886030187` passed the SDK reader, SJI field mapper, adapter, and canonical SDE v3 path.

## SDK/game-version compatibility

- The inspected TowerSDK 0.14.1 save-format fixture contains nine UW slots and maps slot 0 to Chain Lightning.
- A newer TestAccount MyTower Help snapshot describes ten UWs, including The Dome.
- The newer Help snapshot does not state an applicable game version.
- Therefore the 0.14.1 nine-slot mapping cannot be assumed to match every current save version. A version-tuple compatibility check and UW reader warning review are required before live account data can be used.

## GKB findings

- `GKB/domains/ultimate-weapons/MASTER-INDEX.md` requires each claim record to be read directly; index presence is not evidence of verification.
- Existing Chain Lightning targeting and kill-trigger claims are marked `EXTERNAL-UNVERIFIED`, have no applicable game version, and cite the MyTower Help page.
- `MyTower.App/UltimateWeapons.md` is an older nine-UW snapshot. It lists the first nine positional unlock costs and says the first nine unlocks total 9,705 stones.
- `MyTower.App/Files/UltimateWeapons` is a newer Help snapshot describing ten UWs and a tenth unlock cost. The page is community-authored and has no explicit applicable game version in the inspected text.
- No canonical, eligible GKB claim for the current positional UW unlock-cost table was identified in the inspected evidence. The older and newer source snapshots are not promoted to verified GKB evidence by this pilot.

## SDE findings

- Decision Request v3 supports evidence-bounded alternatives, hard constraints, costs, benefits, risks, and nine criteria.
- The current evaluation policy has no numeric weights or scalar score.
- The evaluator returns `comparative_only` when multiple alternatives remain feasible; it does not rank them.
- Cost provenance is expected to resolve to GKB in the v3 validator.
- SDE does not retrieve or validate upstream SJI/GKB data; the adapter must supply correctly registered evidence references.

## Consequence for this pilot

The adapter and CI fixtures use clearly labelled synthetic evidence only. A real player recommendation is **BLOCKED** until:
1. SJI confirms the current game-version tuple is compatible with the SDK UW catalog and reader output;
2. SJI's real SDK-backed UW reader is exercised against an approved synthetic or otherwise authorized test export;
3. GKB provides a canonical, eligible, version-matched positional unlock-cost claim;
4. the player confirms Chain Lightning is in the current offered choices;
5. the relevant strategic objective and any material build synergy are supplied.

No canonical GKB or SJI file was modified during this audit.


## Pilot runtime follow-up — 2026-12-31

The pilot now executes the actual TowerSDK 0.14.1 JSON export reader and the existing TestAccount SJI bridge against a synthetic save-root fixture.

- The SDK parser requires at least one recognized save signature field (`researchLevel`, `battleHistory`, `upgradeWorkshopLevel`, or `inventory`). The first minimal fixture omitted these and was rejected as unrelated JSON. Adding an empty `researchLevel` array satisfied the signature check.
- The real SJI bridge invoked the real SDK public API. The UW reader returned status `read`, nine slots, Chain Lightning at slot 0 locked, three synthetic owned UWs, and no warnings.
- The normalized SJI envelope then passed through the staging adapter and the canonical SDE v3 evaluator. The final result was `comparative_only`.
- GitHub Actions run `52885638568` passed the adapter tests, SDK/SJI bridge step, and canonical SDE integration step.

This is stronger than a fake-reader unit test, but it remains synthetic. The SDK parser's signature check does not prove that a current player export's version tuple is compatible with the nine-slot catalog. The live compatibility gate remains open.


## Current Power Stones balance mapping

The SDK lifetime reader maps `totalStonesEarned` to `stonesEarned` (lifetime earned); it does not provide the current spendable `stones` balance. The pilot reads the raw save-root `stones` field and passes it through the canonical SJI `extractMappedFacts()` helper using a synthetic, version-matched GKB field-mapping evidence record. It then wraps the mapped value in a synthetic SJI snapshot evidence reference for the SDE request.

This proves the staging field-mapping path, but the GKB field-mapping record is synthetic. A live decision still requires an eligible, version-applicable canonical mapping for the current `stones` field. Do not substitute `totalStonesEarned` for the current balance.
