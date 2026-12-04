import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from parity_compare import sdk_json_equal


class SDKJsonParityComparatorTests(unittest.TestCase):
    def test_boolean_is_not_equal_to_number(self):
        self.assertFalse(sdk_json_equal(True, 1))
        self.assertFalse(sdk_json_equal(False, 0))

    def test_json_integer_and_decimal_use_number_semantics(self):
        self.assertTrue(sdk_json_equal(1, 1.0))
        self.assertTrue(sdk_json_equal(0, -0.0))

    def test_nested_structures_compare_recursively(self):
        self.assertTrue(sdk_json_equal({"a": [1, True]}, {"a": [1.0, True]}))
        self.assertFalse(sdk_json_equal({"a": [1, True]}, {"a": [1.0, 1]}))

    def test_non_finite_and_huge_numbers_do_not_match(self):
        self.assertFalse(sdk_json_equal(10**10000, 1))
        self.assertFalse(sdk_json_equal(float("inf"), float("inf")))


if __name__ == "__main__":
    unittest.main()
