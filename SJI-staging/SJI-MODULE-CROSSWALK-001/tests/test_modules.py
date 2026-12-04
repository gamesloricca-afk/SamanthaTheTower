import sys
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
PROJECT = HERE.parent
sys.path.insert(0, str(PROJECT.parent / "SJI-PYTHON-PARSER-001"))
from module_extractor import extract_modules, MODULE_CATALOG


class ModuleExtractorTests(unittest.TestCase):
    def test_catalog_has_52_named_rows_and_preserves_gap(self):
        self.assertEqual(len(MODULE_CATALOG), 52)
        self.assertNotIn(49, MODULE_CATALOG)
        self.assertEqual(MODULE_CATALOG[51]["name"], "Gilded Sniper")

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
        self.assertEqual(result["equipped"][0]["effectLocked"], [True, False])\n        self.assertEqual(result["equipped"][0]["decodedEffects"][0]["label"], "Attack Speed")\n        self.assertEqual(result["equipped"][0]["decodedEffects"][0]["rarity"], "Ancestral")\n        self.assertTrue(result["equipped"][0]["decodedEffects"][0]["locked"])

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

    def test_effect_category_mismatch_is_explicit(self):
        root = {"moduleEquipped": [
                    {"infoIndex": 17, "currentRarity": 10, "effects": [6], "effectLocked": [False]}
                ], "assistModuleSlots": [], "inventory": []}
        effect = extract_modules(root)["equipped"][0]["decodedEffects"][0]
        self.assertEqual(effect["label"], "Attack Speed")
        self.assertEqual(effect["category"], "Cannon")
        self.assertIn("belongs to Cannon, not Armor", effect["error"])

    def test_rarity_enum_is_one_based_and_zero_is_none(self):
        root = {"moduleEquipped": [{"infoIndex": 1, "currentRarity": 1}],
                "assistModuleSlots": [], "inventory": []}
        item = extract_modules(root)["equipped"][0]
        self.assertEqual(item["rarity"], "Common")
        empty_rarity = extract_modules({"moduleEquipped":[{"infoIndex":1,"currentRarity":0}],
                                        "assistModuleSlots":[],"inventory":[]})
        self.assertIsNone(empty_rarity["equipped"][0]["rarity"])


if __name__ == "__main__":
    unittest.main()
