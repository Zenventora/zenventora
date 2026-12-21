"""Chronological walk-forward evaluation; never trains on future rows."""
from __future__ import annotations
from .metrics import compare_prediction, exact_hit_rate, wilson_interval
from .models import position_frequency_pick, uniform_random_pick


def walk_forward(numbers: list[str], width: int, min_train: int = 60, seed: int = 20261221) -> dict:
    if len(numbers) <= min_train:
        raise ValueError(f"Need more than {min_train} ordered observations; received {len(numbers)}")
    scored = []
    # At index i, the model sees numbers[:i] only. The actual at i is held out.
    for i in range(min_train, len(numbers)):
        history = numbers[:i]
        actual = numbers[i]
        freq = position_frequency_pick(history, width)
        random_pick = uniform_random_pick(width, seed + i)
        scored.append({
            "test_index": i,
            "train_size": i,
            "actual": actual,
            "frequency_prediction": freq,
            "frequency_score": compare_prediction(freq, actual, width),
            "random_prediction": random_pick,
            "random_score": compare_prediction(random_pick, actual, width),
        })
    freq_success = sum(r["frequency_score"]["exact_match"] for r in scored)
    random_success = sum(r["random_score"]["exact_match"] for r in scored)
    return {
        "method": "expanding_window_position_frequency",
        "width": width,
        "train_minimum": min_train,
        "test_draws": len(scored),
        "frequency_exact_hits": freq_success,
        "frequency_exact_hit_rate": exact_hit_rate([r["frequency_score"] for r in scored]),
        "frequency_wilson_95": wilson_interval(freq_success, len(scored)),
        "random_exact_hits": random_success,
        "random_exact_hit_rate": exact_hit_rate([r["random_score"] for r in scored]),
        "random_wilson_95": wilson_interval(random_success, len(scored)),
        "frequency_mean_digit_accuracy": sum(r["frequency_score"]["digit_accuracy"] for r in scored) / len(scored),
        "random_mean_digit_accuracy": sum(r["random_score"]["digit_accuracy"] for r in scored) / len(scored),
        "rows": scored,
        "interpretation": "Exploratory only. No predictive edge is established by this run; compare on a final untouched holdout and account for repeated model searches.",
    }
