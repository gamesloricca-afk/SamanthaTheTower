import unittest

from upload_probe import UploadInspectionError, inspect_json_bytes


class UploadProbeTests(unittest.TestCase):
    def test_valid_object_is_read_without_exposing_values(self):
        report = inspect_json_bytes(
            b'{"ExportVersion":1,"VersionNumber":25,"account":"private"}'
        )
        self.assertEqual(report["inspectionStatus"], "JSON_SYNTAX_VALID")
        self.assertEqual(report["rootFieldCount"], 3)
        self.assertEqual(report["versionMarkersPresent"], ["ExportVersion", "VersionNumber"])
        self.assertFalse(report["rawContentReturned"])
        self.assertFalse(report["accountValuesPersisted"])
        self.assertEqual(report["sdkExecutionStatus"], "BLOCKED_SDK_RUNTIME_UNAVAILABLE")
        self.assertNotIn("private", repr(report))

    def test_utf8_bom_is_supported(self):
        report = inspect_json_bytes(b'\xef\xbb\xbf{"ok":true}')
        self.assertEqual(report["inspectionStatus"], "JSON_SYNTAX_VALID")

    def test_duplicate_keys_rejected(self):
        with self.assertRaisesRegex(UploadInspectionError, "DUPLICATE_JSON_KEY"):
            inspect_json_bytes(b'{"a":1,"a":2}')

    def test_non_standard_numbers_rejected(self):
        with self.assertRaisesRegex(UploadInspectionError, "NON_STANDARD_JSON_NUMBER"):
            inspect_json_bytes(b'{"a":NaN}')

    def test_invalid_utf8_rejected(self):
        with self.assertRaisesRegex(UploadInspectionError, "INVALID_UTF8"):
            inspect_json_bytes(b'\xff')

    def test_invalid_json_rejected(self):
        with self.assertRaisesRegex(UploadInspectionError, "INVALID_JSON"):
            inspect_json_bytes(b'{"a":')

    def test_non_object_root_rejected(self):
        with self.assertRaisesRegex(UploadInspectionError, "ROOT_MUST_BE_OBJECT"):
            inspect_json_bytes(b'[1,2,3]')

    def test_size_limit_enforced(self):
        with self.assertRaisesRegex(UploadInspectionError, "FILE_SIZE_LIMIT_EXCEEDED"):
            inspect_json_bytes(b'{"a":1}', max_bytes=3)

    def test_depth_limit_enforced(self):
        with self.assertRaisesRegex(UploadInspectionError, "JSON_DEPTH_LIMIT_EXCEEDED"):
            inspect_json_bytes(b'{"a":{"b":1}}', max_depth=1)

    def test_node_limit_enforced(self):
        with self.assertRaisesRegex(UploadInspectionError, "JSON_NODE_LIMIT_EXCEEDED"):
            inspect_json_bytes(b'{"a":[1,2]}', max_nodes=2)


if __name__ == "__main__":
    unittest.main()
