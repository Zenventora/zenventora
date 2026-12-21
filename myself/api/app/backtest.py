"""Chronological walk-forward evaluation; never trains on future rows."""
from __future__ import annotations
from hashlib import sha256
from .metrics import compare_prediction, exact_hit_rate, wilson_interval
from .models import position_frequency_pick, uniform_random_pick
from .advanced_models import recency_weighted_pick, transition_pick

def walk_forward(numbers: list[str], width: int, min_train: int=60, seed: int=20261221) -> dict:
    if len(numbers)<=min_train:
        raise ValueError(f"Need more than {min_train} ordered observations; received {len(numbers)}")
    digest=sha256("|".join(numbers).encode()).hexdigest()
    methods={"position_frequency":[],"recency_weighted":[],"lag1_transition":[],"uniform_random":[]}
    rows=[]
    for i in range(min_train,len(numbers)):
        history=numbers[:i]
        actual=numbers[i]
        picks={
          "position_frequency":position_frequency_pick(history,width),
          "recency_weighted":recency_weighted_pick(history,width),
          "lag1_transition":transition_pick(history,width),
          "uniform_random":uniform_random_pick(width,seed+i)
        }
        scores={name:compare_prediction(pick,actual,width) for name,pick in picks.items()}
        for name in methods: methods[name].append(scores[name])
        rows.append({"test_index":i,"train_size":i,"actual":actual,"predictions":picks,"scores":scores})
    summary={}
    for name,scores in methods.items():
        hits=sum(bool(s["exact_match"]) for s in scores)
        summary[name]={
          "exact_hits":hits,
          "exact_hit_rate":exact_hit_rate(scores),
          "exact_hit_wilson_95":wilson_interval(hits,len(scores)),
          "mean_digit_accuracy":sum(s["digit_accuracy"] for s in scores)/len(scores),
          "mean_matched_positions":sum(s["matched_positions"] for s in scores)/len(scores)
        }
    n=len(rows)
    return {
      "evaluation":"expanding_window_walk_forward",
      "dataset_sha256":digest,
      "width":width,
      "train_minimum":min_train,
      "test_draws":n,
      "models":summary,
      "theoretical_uniform_exact_probability":10**(-width),
      "theoretical_expected_exact_hits_uniform":n*(10**(-width)),
      "theoretical_random_per_position_accuracy":0.1,
      "rows":rows,
      "interpretation":"Exploratory only. A short backtest cannot estimate rare exact hits precisely. No predictive edge is established; freeze an untouched holdout and correct for model/parameter searches."
    }
