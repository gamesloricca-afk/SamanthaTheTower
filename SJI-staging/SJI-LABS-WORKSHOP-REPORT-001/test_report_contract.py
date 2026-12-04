import unittest

from report_contract import (
    build_labs_report,
    build_workshop_report,
    compare_active_to_selected_preset,
    format_tower_number,
)


class TowerNumberTests(unittest.TestCase):
    def test_suffix_sequence(self):
        self.assertEqual(format_tower_number(1234), "1.234K")
        self.assertEqual(format_tower_number(10**12), "1T")
        self.assertEqual(format_tower_number(10**15), "1q")
        self.assertEqual(format_tower_number(10**18), "1Q")
        self.assertEqual(format_tower_number(10**63), "1aj")

    def test_no_suffix_is_invented_past_known_table(self):
        self.assertTrue(format_tower_number(10**66).startswith("1E+66"))

    def test_invalid_values(self):
        self.assertIsNone(format_tower_number(True))
        self.assertIsNone(format_tower_number(None))


class LabsReportTests(unittest.TestCase):
    def test_names_and_queue_are_preserved(self):
        result = build_labs_report({
            "labsUnlocked": 5,
            "researchedCount": 2,
            "totalCoinsSpentOnResearch": 10**15,
            "researches": [{"index": 7, "displayName": "Attack Speed", "level": 90}],
            "activeQueue": [{"slotIndex": 0, "researchInt": 7,
                             "research": {"displayName": "Attack Speed", "level": 90}}],
        })
        self.assertEqual(result["researches"][0]["name"], "Attack Speed")
        self.assertEqual(result["activeQueue"][0]["researchName"], "Attack Speed")
        self.assertEqual(result["summary"]["totalCoinsSpentOnResearchDisplay"], "1q")


class WorkshopReportTests(unittest.TestCase):
    def test_active_and_presets_are_not_merged(self):
        result = build_workshop_report({
            "meta": {"currentPreset": 0, "presetNames": ["Fark", "Alt"]},
            "activeRaw": {"levels": {"Damage": 10}, "enhancementLevels": {"Damage+": 3}},
            "active": {"levels": {"Damage": 10}, "enhancementLevels": {"Damage+": 3}},
            "presets": [
                {"levels": {"Damage": 20}, "enhancementLevels": {"Damage+": 4}},
                {"levels": {"Damage": 0}, "enhancementLevels": {"Damage+": 0}},
            ],
        })
        self.assertEqual(result["active"]["levels"]["Damage"], 10)
        self.assertEqual(result["presets"][0]["levels"]["Damage"], 20)
        diff = compare_active_to_selected_preset(result, 0)
        self.assertEqual(diff["status"], "DIFFERENCES_FOUND")
        self.assertEqual(len(diff["differences"]), 2)

    def test_missing_preset_is_explicit(self):
        result = build_workshop_report({"meta": {}, "active": {}, "presets": []})
        self.assertEqual(compare_active_to_selected_preset(result, 4)["status"], "PRESET_NOT_FOUND")


if __name__ == "__main__":
    unittest.main()
