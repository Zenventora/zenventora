# Validation plan

## Data horizon
Attempt to collect at least 24 months where official archives permit. Inventory available dates before import. Report observed dates divided by expected scheduled dates for each draw key. Never infer an absent draw.

## Source priority
- 1 PM and 8 PM: Nagaland State Lotteries official Result Gazettes and corresponding official PDF.
- 6 PM: Government of Sikkim official lottery results and official PDF.
- 3 PM: Kerala State Lotteries official LOTIS / State Lottery result PDFs.
- Third-party archives are discovery aids only; records remain unverified until matched against the relevant government document.

## Draw separation
Use four independent keys: dear_nagaland_1pm, kerala_3pm, dear_sikkim_6pm, dear_nagaland_8pm. Do not merge draws because they share a consumer-facing name. Preserve operator, schedule, series, number width, draw identifier, and prize rank.

## Backtest design
- Freeze dataset snapshots by SHA-256.
- Use expanding and rolling windows.
- Require at least 60 training observations for exploratory models; report when a schedule has too few.
- Keep the final 20–30% of the timeline untouched until model selection is frozen.
- Compare candidate methods with theoretical uniform and simple empirical baselines.
- Exact first-prize matching is primary. The theoretical exact-match chance is 1/10^5 for five digits and 1/10^6 for six digits when all numbers are equally likely. If series is part of the prize, score series separately.
- Digit overlap is secondary and is not first-prize accuracy.
- Use confidence intervals, paired bootstrap, multiple-testing correction, and pre-registered settings.
- Never publish accuracy without denominator, test dates, model version, and baseline.

## Acceptance gates
1. Provenance and duplicate checks pass.
2. No look-ahead leakage.
3. Frozen holdout is scored once.
4. Any claimed edge beats baseline with uncertainty bounds and survives correction for model search.
5. Otherwise display NO DEMONSTRATED EDGE.
