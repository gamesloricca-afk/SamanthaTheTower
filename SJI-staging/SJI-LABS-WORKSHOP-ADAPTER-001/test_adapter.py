import unittest

from adapter import AdapterInputError, PRODUCER, SDK_COMMIT, SDK_VERSION, adapt_sdk_extraction


def valid_envelope():
    return {
        "sdkVersion": SDK_VERSION,
        "sdkCommit": SDK_COMMIT,
        "producer": PRODUCER,
        "labs": {
            "labsUnlocked": 5,
            "researchesComplete": 10,
            "researchedCount": 1,
            "researches": [{"index": 0, "displayName": "Attack Speed", "level": 7}],
            "activeQueue": [{"slotIndex": 0, "researchInt": 0,
                             "research": {"displayName": "Attack Speed", "level": 7}}],
        },
        "workshop": {
            "meta": {"currentPreset": 0, "presetNames": ["Synthetic Fark"]},
            "active": {"levels": {"Damage": 12}, "enhancementLevels": {"Damage+": 4}},
            "presets": [{"levels": {"Damage": 12}, "enhancementLevels": {"Damage+": 4}}],
        },
    }


class AdapterTests(unittest.TestCase):
    def test_adapts_sdk_labs_and_workshop_results(self):
        result = adapt_sdk_extraction(valid_envelope())
        self.assertEqual(result["adapter"]["sdkVersion"], SDK_VERSION)
        self.assertEqual(result["labs"]["researches"][0]["name"], "Attack Speed")
        self.assertEqual(result["workshop"]["active"]["levels"]["Damage"], 12)
        self.assertEqual(result["activePresetComparison"]["status"], "MATCH")

    def test_rejects_wrong_sdk_version(self):
        payload = valid_envelope()
        payload["sdkVersion"] = "0.14.0"
        with self.assertRaises(AdapterInputError):
            adapt_sdk_extraction(payload)

    def test_rejects_unpinned_commit(self):
        payload = valid_envelope()
        payload["sdkCommit"] = "not-the-pinned-commit"
        with self.assertRaises(AdapterInputError):
            adapt_sdk_extraction(payload)

    def test_rejects_raw_observation_producer(self):
        payload = valid_envelope()
        payload["producer"] = "python-raw-observation-reader"
        with self.assertRaises(AdapterInputError):
            adapt_sdk_extraction(payload)

    def test_rejects_missing_typed_arrays(self):
        payload = valid_envelope()
        del payload["labs"]["researches"]
        with self.assertRaises(AdapterInputError):
            adapt_sdk_extraction(payload)

    def test_rejects_malformed_workshop(self):
        payload = valid_envelope()
        payload["workshop"]["active"] = []
        with self.assertRaises(AdapterInputError):
            adapt_sdk_extraction(payload)

    def test_does_not_mutate_input(self):
        payload = valid_envelope()
        before = repr(payload)
        adapt_sdk_extraction(payload)
        self.assertEqual(repr(payload), before)


if __name__ == "__main__":
    unittest.main()
