"""Type-aware JSON comparison with JavaScript Number semantics for SDK oracle checks."""
from __future__ import annotations

import math
from typing import Any


def sdk_json_equal(left: Any, right: Any) -> bool:
    """Compare JSON values without Python's bool/int equality false positives.

    JSON integers and decimals both map to JavaScript Number. Booleans remain a
    separate JSON type. Numeric values are compared after finite IEEE-754
    conversion, matching the number representation used by the SDK oracle.
    """
    if isinstance(left, bool) or isinstance(right, bool):
        return isinstance(left, bool) and isinstance(right, bool) and left is right

    if isinstance(left, (int, float)) and isinstance(right, (int, float)):
        try:
            left_number = float(left)
            right_number = float(right)
        except OverflowError:
            return False
        return math.isfinite(left_number) and math.isfinite(right_number) and left_number == right_number

    if type(left) is not type(right):
        return False
    if isinstance(left, list):
        return len(left) == len(right) and all(sdk_json_equal(a, b) for a, b in zip(left, right))
    if isinstance(left, dict):
        return left.keys() == right.keys() and all(sdk_json_equal(left[key], right[key]) for key in left)
    return left == right
