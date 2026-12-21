# Research and validation protocol

## Questions the project can answer

- What digit and positional patterns are present in the observed sample?
- Are those patterns stable across time windows and draw families?
- Does any candidate method beat a uniform baseline on unseen future draws?
- Are apparent improvements robust to different start dates and holdout periods?

## Questions the project cannot assume

- A hot digit is not inherently more likely in the next independent draw.
- A long absence does not make a digit due.
- A pattern discovered after inspecting the full history is not a valid prospective prediction.
- Digit-wise overlap is not an exact winning-number hit.
- A high score on a small sample is not evidence of a durable edge.

## Required experiments

1. Uniform random baseline, with multiple seeds and exact-match theoretical baseline.
2. Most-frequent digit per position.
3. Smoothed position-frequency sampling.
4. Pair/triple frequency model, only if training sample supports it.
5. Markov/transition models, with smoothing and a complexity penalty.
6. Regularized ML models, only with adequate sample size.
7. Ensemble only if its weights are fixed on training/validation data, not the test set.

## Evaluation

- Expanding-window and rolling-window walk-forward tests.
- Final chronological holdout untouched until model selection is frozen.
- Exact full-number hit rate as primary outcome.
- Per-position hit rate and mean matched digits as secondary descriptive metrics.
- Compare against random and simple baselines on the same test draws.
- Wilson intervals for hit rates; bootstrap intervals for paired differences.
- Correct for multiple testing/model selection (e.g., Holm or Benjamini-Hochberg as appropriate).
- Report sample size and uncertainty; never convert frequency counts into an unsupported probability of winning.

## Data quality

- Keep winning numbers as strings to preserve leading zeroes.
- Use one row per draw and prize rank.
- Record source URL, source publication time, capture time, and verification state.
- Do not treat a missing result as zero or infer an unpublished number.
- Keep corrected results as a new version/audit event, not silent overwrites.
- Deduplicate by source/draw/prize identity and preserve provenance.
- Mark scraped data unverified until checked against the official source.

## Leakage controls

- Sort by scheduled draw timestamp, not import timestamp.
- For target index i, only rows strictly earlier than i may enter training.
- Do not include source pages updated after the draw in the training features.
- Prediction rows must be timestamped and immutable before actual results are ingested.
