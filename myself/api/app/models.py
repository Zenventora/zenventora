"""Experimental models. None is treated as a proven predictor."""
from __future__ import annotations
from collections import Counter
import numpy as np
from .metrics import validate_number


def position_frequency_pick(history: list[str], width: int, smoothing: float = 1.0) -> str:
    values = [validate_number(n, width) for n in history]
    if not values:
        raise ValueError("At least one historical draw is required")
    digits = []
    for pos in range(width):
        counts = Counter(n[pos] for n in values)
        # Stable tie-break is deterministic and documented; it does not imply extra probability.
        digits.append(max(range(10), key=lambda d: (counts[str(d)] + smoothing, -d)))
    return "".join(map(str, digits))


def uniform_random_pick(width: int, seed: int) -> str:
    rng = np.random.default_rng(seed)
    return "".join(str(int(x)) for x in rng.integers(0, 10, size=width))


def weighted_digit_pick(history: list[str], width: int, seed: int, alpha: float = 1.0) -> str:
    values = [validate_number(n, width) for n in history]
    if not values:
        raise ValueError("At least one historical draw is required")
    rng = np.random.default_rng(seed)
    out = []
    for pos in range(width):
        counts = np.array([sum(n[pos] == str(d) for n in values) for d in range(10)], dtype=float) + alpha
        probs = counts / counts.sum()
        out.append(str(int(rng.choice(10, p=probs))))
    return "".join(out)
