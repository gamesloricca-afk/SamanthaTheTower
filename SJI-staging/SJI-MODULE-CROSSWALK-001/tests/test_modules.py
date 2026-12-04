import sys
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
PROJECT = HERE.parent
sys.path.insert(0, str(PROJECT.parent / "SJI-PYTHON-PARSER-001"))
from module_extractor import extract_modules, MODULE_CATALOG, MODULE_EFFECT_CATALOG, _index_catalog_rows
from tower_sdk_compat import coerce_save_number
from parity_compare import sdk_json_equal


class ModuleExtractorTests(unittest.TestCase):
    def test_catalog_has_52_named_rows_and_preserves_gap(self):
        self.assertEqual(len(MODULE_CATALOG), 52)
        self.assertNotIn(49, MODULE_CATALOG)
        self.assertEqual(MODULE_CATALOG[51]["name"], "Gilded Sniper")

    def test_effect_catalog_row_count_and_unique_keys(self):
        self.assertEqual(len(MODULE_EFFECT_CATALOG), 331)
        self.assertEqual(len(set(MODULE_EFFECT_CATALOG)), 331)

    def test_sdk_unknown_cluster_row_preserves_null_category(self):
        self.assertEqual(MODULE_EFFECT_CATALOG[327]["label"], "Unknown Stat 0")
        self.assertIsNone(MODULE_EFFECT_CATALOG[327]["clusterCategory"])

    def test_catalog_validator_rejects_duplicate_ids(self):
        payload = {"rows": [
            {"id": 1, "name": "First"},
            {"id": 1, "name": "Duplicate"}
        ]}
        with self.assertRaisesRegex(ValueError, "Duplicate catalog id"):
            _index_catalog_rows(payload, rows_key="rows", id_key="id",
                                required={"id": int, "name": str})

    def test_catalog_validator_rejects_invalid_schema_types(self):
        payload = {"rows": [{"id": True, "name": "Boolean is not an integer ID"}]}
        with self.assertRaisesRegex(ValueError, "invalid type/value"):
            _index_catalog_rows(payload, rows_key="rows", id_key="id",
                                required={"id": int, "name": str})

    def test_primary_four_slot_order_and_identity(self):
        root = {
            "moduleEquipped": [
                {"infoIndex": 1, "currentRarity": 1, "level": 20, "effects": [6, 0], "effectLocked": [True, False]},
                {"infoIndex": 17, "currentRarity": 10, "level": 200, "effects": [92], "effectLocked": [False]},
                {"infoIndex": 27, "currentRarity": 10, "level": 200, "effects": [], "effectLocked": []},
                {"infoIndex": 38, "currentRarity": 9, "level": 160, "effects": [], "effectLocked": []}
            ],
            "assistModuleSlots": [],
            "inventory": []
        }
        result = extract_modules(root)
        self.assertEqual([item["slotKey"] for item in result["equipped"]],
                         ["primary:Cannon", "primary:Armor", "primary:Generator", "primary:Core"])
        self.assertEqual(result["equipped"][0]["moduleName"], "Energy Cannon")
        self.assertEqual(result["equipped"][1]["rarity"], "Ancestral")
        self.assertEqual(result["equipped"][0]["effectLocked"], [True, False])
        self.assertEqual(result["equipped"][0]["decodedEffects"][0]["label"], "Attack Speed")
        self.assertEqual(result["equipped"][0]["decodedEffects"][0]["rarity"], "Ancestral")
        self.assertTrue(result["equipped"][0]["decodedEffects"][0]["locked"])

    def test_assist_type_and_unique_effect_ladder(self):
        root = {"moduleEquipped": [], "inventory": [], "assistModuleSlots": [
            {"type": {"value__": 0}, "equippedModule": {"infoIndex": 51, "currentRarity": 10, "level": 200},
             "level": 202, "uniqueEffectEfficiencyLevel": 2}
        ]}
        result = extract_modules(root)
        assist = result["equipped"][0]
        self.assertEqual(assist["moduleName"], "Gilded Sniper")
        self.assertEqual(assist["category"], "Cannon")
        self.assertEqual(assist["assistSlotUniqueRarity"], "Mythic")
        self.assertEqual(assist["effectiveUniqueRarity"], "Mythic")

    def test_slot_level_migration(self):
        root = {"moduleEquipped": [{"infoIndex": 1, "currentRarity": 1, "level": 3}],
                "slotLevels": [24], "hasMigratedModuleLevelsToSlots": True,
                "assistModuleSlots": [], "inventory": []}
        self.assertEqual(extract_modules(root)["equipped"][0]["level"], 24)

    def test_inventory_live_list_size_and_unknown_preservation(self):
        root = {"moduleEquipped": [], "assistModuleSlots": [],
                "inventory": {"_items": [
                    {"infoIndex": 51, "currentRarity": 10, "level": 182, "effects": [1]},
                    {"infoIndex": 999, "currentRarity": 10, "level": 100},
                    {"infoIndex": 1, "currentRarity": 1, "level": 0, "effects": [0]}
                ], "_size": 2}}
        result = extract_modules(root)
        self.assertEqual(len(result["inventoryObservations"]), 2)
        self.assertEqual(len(result["inventory"]), 1)
        self.assertEqual(result["inventoryObservations"][1]["classificationReason"],
                         "UNKNOWN_INFO_INDEX_OR_IDENTITY")
        self.assertEqual(result["inventory"][0]["moduleName"], "Gilded Sniper")

    def test_inventory_filter_matches_sdk_owned_predicate(self):
        root = {"moduleEquipped": [], "assistModuleSlots": [], "inventory": [
            {"infoIndex": 51, "currentRarity": 10, "level": 0, "effects": [1]},
            {"infoIndex": 1, "currentRarity": 1, "level": 0, "effects": [0]},
            {"infoIndex": 1, "currentRarity": 0, "level": 20, "effects": [0]}
        ]}
        result = extract_modules(root)
        self.assertEqual(len(result["inventory"]), 1)
        self.assertEqual(result["inventory"][0]["moduleName"], "Gilded Sniper")

    def test_unknown_index_and_category_mismatch_warning(self):
        root = {"moduleEquipped": [{"infoIndex": 999}, {"infoIndex": 1}],
                "assistModuleSlots": [{"type": 1, "equippedModule": {"infoIndex": 51}}],
                "inventory": []}
        result = extract_modules(root)
        self.assertTrue(any("Unknown module infoIndex 999" in w for w in result["warnings"]))
        self.assertTrue(any("does not match expected primary Armor" in w for w in result["warnings"]))
        self.assertTrue(any("does not match assist type Armor" in w for w in result["warnings"]))

    def test_effect_output_includes_sdk_metadata_and_target_id(self):
        root = {"moduleEquipped": [
            {"infoIndex": 1, "currentRarity": 1, "effects": [6], "effectLocked": [True]}
        ], "assistModuleSlots": [], "inventory": []}
        effect = extract_modules(root)["equipped"][0]["decodedEffects"][0]
        self.assertEqual(effect["label"], "Attack Speed")
        self.assertEqual(effect["targetSubstatId"], "cannon-attack-speed")
        self.assertEqual(effect["moduleType"], 0)
        self.assertEqual(effect["benefitType"], 1)
        self.assertEqual(effect["rarityValue"], 10)
        self.assertEqual(effect["displayValue"], "+5")
        self.assertEqual(effect["decodeStatus"], "DECODED")

    def test_unknown_effect_uses_sdk_fallback_diagnostics(self):
        root = {"moduleEquipped": [
            {"infoIndex": 1, "currentRarity": 1, "effects": [999], "effectLocked": [False]}
        ], "assistModuleSlots": [], "inventory": []}
        effect = extract_modules(root)["equipped"][0]["decodedEffects"][0]
        self.assertEqual(effect["label"], "Unknown Effect 999")
        self.assertEqual(effect["tier"], "Unknown")
        self.assertEqual(effect["rarity"], "Common")
        self.assertEqual(effect["rarityValue"], 0)
        self.assertEqual(effect["clusterIndex"], -1)
        self.assertEqual(effect["benefitValue"], 0)
        self.assertEqual(effect["targetSubstatId"], "cannon-unknown-effect-999")
        self.assertEqual(effect["decodeStatus"], "UNKNOWN_EFFECT_ID")

    def test_effect_category_mismatch_uses_slot_category_chart_fallback(self):
        root = {"moduleEquipped": [
                    {},
                    {"infoIndex": 17, "currentRarity": 10, "effects": [25], "effectLocked": [False]}
                ], "assistModuleSlots": [], "inventory": []}
        effect = extract_modules(root)["equipped"][0]["decodedEffects"][0]
        self.assertEqual(effect["label"], "Damage / Meter")
        self.assertEqual(effect["category"], "Cannon")
        self.assertEqual(effect["displayValue"], "+0.005")
        self.assertIn("belongs to Cannon, not Armor", effect["error"])

    def test_rarity_enum_is_one_based_and_zero_is_none(self):
        root = {"moduleEquipped": [{"infoIndex": 1, "currentRarity": 1}],
                "assistModuleSlots": [], "inventory": []}
        item = extract_modules(root)["equipped"][0]
        self.assertEqual(item["rarity"], "Common")
        empty_rarity = extract_modules({"moduleEquipped":[{"infoIndex":1,"currentRarity":0}],
                                        "assistModuleSlots":[],"inventory":[]})
        self.assertIsNone(empty_rarity["equipped"][0]["rarity"])

    def test_sdk_numeric_values_are_not_floored(self):
        root = {
            "moduleEquipped": [{"infoIndex": 51.8, "currentRarity": 10.8,
                                "level": 20.8, "effects": [6.8]}],
            "assistModuleSlots": [{"type": 1.8, "equippedModule": {"infoIndex": 51}}],
            "inventory": []
        }
        result = extract_modules(root)
        primary = result["equipped"][0]
        self.assertEqual(primary["infoIndex"], 51.8)
        self.assertIsNone(primary["moduleName"])
        self.assertEqual(primary["rarityEnum"], 10.8)
        self.assertIsNone(primary["rarity"])
        self.assertEqual(primary["level"], 20.8)
        self.assertEqual(primary["effects"], [6.8])
        self.assertTrue(any("unknown type 1.8" in warning for warning in result["warnings"]))

    def test_malformed_effect_normalizes_like_sdk_and_preserves_raw(self):
        root = {"moduleEquipped": [], "assistModuleSlots": [],
                "moduleCannonShards": 1,
                "inventory": [{"infoIndex": 51, "currentRarity": 10,
                               "level": 0, "effects": ["not-a-number"]}]}
        result = extract_modules(root)
        observation = result["inventoryObservations"][0]
        self.assertEqual(observation["effects"], [0])
        self.assertEqual(observation["effectsRaw"], ["not-a-number"])
        self.assertFalse(observation["sdkOwnedItemEligible"])

    def test_assist_upgrade_requires_raw_number_integer_in_range(self):
        def decode(value):
            root = {"moduleEquipped": [], "inventory": [], "assistModuleSlots": [
                {"type": 0, "equippedModule": {"infoIndex": 51, "currentRarity": 10},
                 "uniqueEffectEfficiencyLevel": value}
            ]}
            return extract_modules(root)["equipped"][0]["assistUniqueEffectUpgradeLevel"]

        self.assertEqual(decode(2), 2)
        self.assertEqual(decode(2.0), 2)
        for invalid in (2.8, "2", True, {"value__": 2}, 4, -1):
            self.assertIsNone(decode(invalid))

    def test_migration_uses_javascript_safe_integer_semantics(self):
        def primary_level(slot_level, migrated_marker=None):
            root = {"moduleEquipped": [{"infoIndex": 1, "currentRarity": 1, "level": 7}],
                    "slotLevels": [slot_level], "assistModuleSlots": [], "inventory": []}
            if migrated_marker is not None:
                root["hasMigratedModuleLevelsToSlots"] = migrated_marker
            return extract_modules(root)["equipped"][0]["level"]

        self.assertEqual(primary_level(10.0), 10)
        self.assertEqual(primary_level(10.8), 7)
        self.assertEqual(primary_level(2**53), 7)
        self.assertEqual(primary_level(10.8, True), 7)
        self.assertEqual(primary_level("10", True), 10)
        self.assertEqual(primary_level(10, False), 7)

    def test_assist_migration_uses_javascript_safe_integer_semantics(self):
        def assist_level(slot_level, migrated_marker=None):
            root = {"moduleEquipped": [], "inventory": [], "assistModuleSlots": [
                {"type": 0, "equippedModule": {"infoIndex": 51, "currentRarity": 10, "level": 7},
                 "level": slot_level}
            ]}
            if migrated_marker is not None:
                root["hasMigratedModuleLevelsToSlots"] = migrated_marker
            return extract_modules(root)["equipped"][0]["level"]

        self.assertEqual(assist_level(10.0), 10)
        self.assertEqual(assist_level(10.8), 7)
        self.assertEqual(assist_level(2**53), 7)
        self.assertEqual(assist_level(10.8, True), 7)
        self.assertEqual(assist_level("10", True), 10)
        self.assertEqual(assist_level(10, False), 7)

    def test_huge_integer_coercion_is_safe(self):
        self.assertIsNone(coerce_save_number(10**1000))

    def test_oracle_comparator_distinguishes_boolean_from_number(self):
        self.assertFalse(sdk_json_equal(True, 1))
        self.assertFalse(sdk_json_equal({"x": [False]}, {"x": [0]}))
        self.assertTrue(sdk_json_equal(10, 10.0))
        self.assertTrue(sdk_json_equal({"x": [1, 2.0]}, {"x": [1.0, 2]}))


    def test_effects_preserve_exactly_eight_positions_and_empty_slots(self):
        root = {"moduleEquipped": [
            {"infoIndex": 1, "currentRarity": 1,
             "effects": [6, 0, 7], "effectLocked": [True, False, True]}
        ], "assistModuleSlots": [], "inventory": []}
        module = extract_modules(root)["equipped"][0]
        slots = module["decodedEffects"]
        self.assertEqual(len(slots), 8)
        self.assertEqual(slots[0]["slotIndex"], 0)
        self.assertEqual(slots[0]["effectId"], 6)
        self.assertEqual(slots[0]["displayValue"], "+5")
        self.assertTrue(slots[0]["locked"])
        self.assertEqual(slots[1]["slotIndex"], 1)
        self.assertTrue(slots[1]["isEmpty"])
        self.assertFalse(slots[1]["locked"])
        self.assertEqual(slots[2]["label"], "Critical Chance")
        self.assertEqual(slots[2]["displayValue"], "+2%")
        self.assertTrue(slots[2]["locked"])
        self.assertEqual(slots[3:], [None, None, None, None, None])

    def test_effect_slot_shape_and_malformed_lock_diagnostics(self):
        root = {"moduleEquipped": [
            {"infoIndex": 1, "currentRarity": 1,
             "effects": [6, 0, 7, 0, 0, 0, 0, 0, 123],
             "effectLocked": [True, "not-a-lock"]}
        ], "assistModuleSlots": [], "inventory": []}
        result = extract_modules(root)
        module = result["equipped"][0]
        diagnostics = module["effectSlotDiagnostics"]
        self.assertEqual(diagnostics["effectsLength"], 9)
        self.assertEqual(diagnostics["effectLockedLength"], 2)
        self.assertFalse(diagnostics["effectsShapeValid"])
        self.assertFalse(diagnostics["effectLockedShapeValid"])
        self.assertEqual(diagnostics["lockInputValidity"][:2], [True, False])
        self.assertEqual(diagnostics["lockInputValidity"][2:], [None, None, None, None, None, None])
        self.assertEqual(module["decodedEffects"][1]["locked"], None)
        self.assertFalse(module["decodedEffects"][1]["lockInputValid"])
        self.assertEqual(len(module["decodedEffects"]), 8)
        self.assertTrue(any("Effects array has 9 entries" in w for w in module["effectSlotWarnings"]))
        self.assertTrue(any("EffectLocked array has 2 entries" in w for w in module["effectSlotWarnings"]))
        self.assertTrue(any("Effects array has 9 entries" in w for w in result["warnings"]))

    def test_empty_effect_array_still_returns_eight_empty_positions(self):
        root = {"moduleEquipped": [
            {"infoIndex": 1, "currentRarity": 1, "effects": [], "effectLocked": []}
        ], "assistModuleSlots": [], "inventory": []}
        module = extract_modules(root)["equipped"][0]
        self.assertEqual(len(module["decodedEffects"]), 8)
        self.assertTrue(all(slot is None for slot in module["decodedEffects"]))
        self.assertEqual(module["effectSlotDiagnostics"]["effectsLength"], 0)

    def test_display_formatter_uses_pinned_chart_for_fallback_rarity(self):
        root = {"moduleEquipped": [
            {"infoIndex": 1, "currentRarity": 1, "effects": [7], "effectLocked": [False]}
        ], "assistModuleSlots": [], "inventory": []}
        effect = extract_modules(root)["equipped"][0]["decodedEffects"][0]
        self.assertEqual(effect["displayValue"], "+2%")
        self.assertEqual(effect["decodeStatus"], "DECODED")



    def test_integer_valued_float_effect_id_matches_sdk_numeric_key(self):
        root = {"moduleEquipped": [
            {"infoIndex": 1, "currentRarity": 1, "effects": [6.0], "effectLocked": [False]}
        ], "assistModuleSlots": [], "inventory": []}
        effect = extract_modules(root)["equipped"][0]["decodedEffects"][0]
        self.assertEqual(effect["label"], "Attack Speed")
        self.assertEqual(effect["displayValue"], "+5")
        self.assertEqual(effect["effectId"], 6.0)



    def test_duplicate_effect_label_matches_sdk_preview_diagnostic(self):
        root = {"moduleEquipped": [
            {"infoIndex": 1, "currentRarity": 10,
             "effects": [6, 0, 6], "effectLocked": [False, False, True]}
        ], "assistModuleSlots": [], "inventory": []}
        slots = extract_modules(root)["equipped"][0]["decodedEffects"]
        self.assertTrue(slots[1]["isEmpty"])
        self.assertEqual(slots[2]["label"], "Attack Speed")
        self.assertEqual(slots[2]["error"], "Duplicate substat 'Attack Speed' on this module")



if __name__ == "__main__":
    unittest.main()
