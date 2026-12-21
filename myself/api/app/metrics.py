"""Leakage-safe descriptive statistics and evaluation metrics."""
from __future__ import annotations
from collections import Counter
from math import log2
from typing import Iterable
import numpy as np


def validate_number(number: str, width: int) -> str:
    value = str(number).strip()
    if len(value) != width or not value.isdigit():
        raise ValueError(f"Expected exactly {width} digits; received {value!r}")
    return value


def digit_profile(numbers: Iterable[str], width: int) -> dict:
    values = [validate_number(n, width) for n in numbers]
    if not values:
        return {"sample_size": 0, "digit_counts": {str(i): 0 for i in range(10)}, "position_counts": []}
    all_digits = Counter("".join(values))
    positions = [Counter(value[i] for value in values) for i in range(width)]
    return {
        "sample_size": len(values),
        "digit_counts": {str(i): all_digits[str(i)] for i in range(10)},
        "position_counts": [{str(d): counter[str(d)] for d in range(10)} for counter in positions],
        "sum_mean": float(np.mean([sum(map(int, n)) for n in values])),
        "sum_std": float(np.std([sum(map(int, n)) for n in values], ddof=1)) if len(values) > 1 else 0.0,
        "odd_digit_share": float(sum(int(d) % 2 for n in values for d in n) / (len(values) * width)),
        "unique_digit_mean": float(np.mean([len(set(n)) for n in values])),
        "entropy_bits": float(-sum((c / (len(values) * width)) * log2(c / (len(values) * width)) for c in all_digits.values() if c)),
    }


def pair_counts(numbers: Iterable[str], width: int) -> list[dict]:
    values = [validate_number(n, width) for n in numbers]
    result = []
    for start in range(width - 1):
        c = Counter(n[start:start + 2] for n in values)
        result.append({"positions": [start, start + 1], "counts": dict(sorted(c.items()))})
    return result


def triple_counts(numbers: Iterable[str], width: int) -> list[dict]:
    values = [validate_number(n, width) for n in numbers]
    result = []
    for start in range(width - 2):
        c = Counter(n[start:start + 3] for n in values)
        result.append({"positions": [start, start + 1, start + 2], "counts": dict(sorted(c.items()))})
    return result


def gap_summary(numbers: Iterable[str], width: int) -> dict:
    values = [validate_number(n, width) for n in numbers]
    out = {}
    for pos in range(width):
        out[str(pos)] = {}
        for digit in map(str, range(10)):
            hits = [i for i, n in enumerate(values) if n[pos] == digit]
            gaps = np.diff(hits).tolist()
            out[str(pos)][digit] = {
                "count": len(hits),
                "current_gap": (len(values) - 1 - hits[-1]) if hits else len(values),
                "mean_gap": float(np.mean(gaps)) if gaps else None,
                "max_gap": int(max(gaps)) if gaps else None,
            }
    return out


def compare_prediction(predicted: str, actual: str, width: int) -> dict:
    p, a = validate_number(predicted, width), validate_number(actual, width)
    matches = [i for i, (x, y) in enumerate(zip(p, a)) if x == y]
    return {
        "exact_match": p == a,
        "matched_positions": len(matches),
        "matched_position_indices": matches,
        "digit_accuracy": len(matches) / width,
        "absolute_digit_distance": sum(abs(int(x) - int(y)) for x, y in zip(p, a)),
    }


def exact_hit_rate(rows: list[dict]) -> float | None:
    return float(np.mean([bool(r["exact_match"]) for r in rows])) if rows else None


def wilson_interval(successes: int, trials: int, z: float = 1.96) -> tuple[float, float] | None:
    if trials <= 0:
        return None
    p = successes / trials
    denom = 1 + z * z / trials
    center = (p + z * z / (2 * trials)) / denom
    margin = z * np.sqrt((p * (1 - p) / trials) + z * z / (4 * trials * trials)) / denom
    return float(max(0, center - margin)), float(min(1, center + margin))
