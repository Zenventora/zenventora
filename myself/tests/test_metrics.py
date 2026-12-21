from app.metrics import validate_number, digit_profile, compare_prediction, wilson_interval
from app.backtest import walk_forward
import pytest

def test_leading_zero_is_preserved():
    assert validate_number("012345", 6) == "012345"

def test_rejects_wrong_width():
    with pytest.raises(ValueError):
        validate_number("1234", 5)

def test_profile_counts_all_digits():
    p = digit_profile(["00123", "99999"], 5)
    assert p["sample_size"] == 2
    assert p["digit_counts"]["0"] == 2
    assert p["digit_counts"]["9"] == 5

def test_position_accuracy():
    s = compare_prediction("12345", "12945", 5)
    assert s["matched_positions"] == 4
    assert s["exact_match"] is False

def test_wilson_interval_bounds():
    lo, hi = wilson_interval(5, 10)
    assert 0 <= lo < hi <= 1

def test_walk_forward_uses_only_prior_rows():
    values = [f"{i:05d}" for i in range(80)]
    report = walk_forward(values, 5, min_train=60)
    assert report["test_draws"] == 20
    assert report["rows"][0]["train_size"] == 60
    assert report["rows"][0]["actual"] == values[60]
