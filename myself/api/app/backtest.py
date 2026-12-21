"""Chronological walk-forward evaluation; never trains on future rows."""
from __future__ import annotations
from hashlib import sha256
from .metrics import compare_prediction, exact_hit_rate, wilson_interval
from .models import position_frequency_pick, uniform_random_pick

def walk_forward(numbers: list[str], width: int, min_train: int = 60, seed: int = 20261221) -> dict:
    if len(numbers) <= min_train:
        raise ValueError(f"Need more than {min_train} ordered observations; received {len(numbers)}")
    digest=sha256("|".join(numbers).encode()).hexdigest()
    scored=[]
    for i in range(min_train,len(numbers)):
        history=numbers[:i]
        actual=numbers[i]
        freq=position_frequency_pick(history,width)
        random_pick=uniform_random_pick(width,seed+i)
        scored.append({"test_index":i,"train_size":i,"actual":actual,
          "frequency_prediction":freq,"frequency_score":compare_prediction(freq,actual,width),
          "random_prediction":random_pick,"random_score":compare_prediction(random_pick,actual,width)})
    f_hits=sum(r["frequency_score"]["exact_match"] for r in scored)
    r_hits=sum(r["random_score"]["exact_match"] for r in scored)
    n=len(scored)
    return {
      "method":"expanding_window_position_frequency","width":width,"dataset_sha256":digest,
      "train_minimum":min_train,"test_draws":n,
      "frequency_exact_hits":f_hits,"frequency_exact_hit_rate":exact_hit_rate([r["frequency_score"] for r in scored]),
      "frequency_wilson_95":wilson_interval(f_hits,n),
      "random_exact_hits":r_hits,"random_exact_hit_rate":exact_hit_rate([r["random_score"] for r in scored]),
      "random_wilson_95":wilson_interval(r_hits,n),
      "frequency_mean_digit_accuracy":sum(r["frequency_score"]["digit_accuracy"] for r in scored)/n,
      "random_mean_digit_accuracy":sum(r["random_score"]["digit_accuracy"] for r in scored)/n,
      "theoretical_uniform_exact_probability":10**(-width),
      "theoretical_expected_exact_hits_uniform":n*(10**(-width)),
      "theoretical_random_per_position_accuracy":0.1,
      "rows":scored,
      "interpretation":"Exploratory only. The sample is far too small to estimate rare exact hits precisely. No predictive edge is established; use a frozen untouched holdout and multiple-testing correction."
    }
