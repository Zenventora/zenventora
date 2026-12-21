# Myself

A private-first statistical research workspace for time-stamped draw data.

The application name is **Myself**. It is designed to ingest historical results, preserve source evidence, run reproducible statistical analysis, and evaluate predictions using strict chronological walk-forward backtesting.

> Important: this software cannot guarantee or reliably infer a future lottery result. A fair independent draw has no exploitable memory. The system must report when models do not outperform the appropriate random baseline and must never label an unvalidated score as a win probability.

## Scope

- Store draw metadata and prize results without conflating different draw schedules.
- Import historical CSV data with source/provenance fields and duplicate checks.
- Preserve raw source references and manual verification status.
- Compute digit/position frequencies, pair/triple frequencies, sums, parity, entropy, gaps, autocorrelation, and transition statistics.
- Compare simple baselines against experimental models.
- Run chronological walk-forward backtests without future-data leakage.
- Log predictions before results are known, then score them after verified results arrive.
- Keep exact-match performance separate from digit-wise similarity.

## Repository layout

- `api/`: FastAPI service and analysis engine.
- `migrations/`: PostgreSQL schema and security policies.
- `tests/`: deterministic tests for metrics and leakage controls.
- `data/templates/`: CSV import template only; no fabricated results.
- `docs/`: research protocol, data dictionary, and validation rules.

## Local development

Python 3.11+ is recommended.

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r myself/requirements.txt
uvicorn app.main:app --app-dir myself/api --reload
```

Copy `.env.example` to `.env` and set `DATABASE_URL` to a PostgreSQL connection string and `API_KEY` to a long random secret. Protect every endpoint other than `/health` with `Authorization: Bearer $API_KEY`. Do not commit secrets.

## Data ingestion

Use the template at `data/templates/draw_results.csv`. Each row represents one prize result for one draw. Keep the winning number as a string so leading zeroes are retained. A draw's date, local scheduled time, draw identifier, lottery family, prize rank, source URL, source publication time, and verification state must be supplied.

Only official or independently verified sources should be marked `verified`. Never fill missing dates or numbers with estimates. Duplicate rows are rejected by a unique key.

## Research protocol

1. Freeze a dataset snapshot and record its hash.
2. Split strictly by draw timestamp; never randomly shuffle time-series data.
3. For each test draw, train only on earlier verified draws.
4. Compare every experimental method with a uniform-random baseline and simple frequency baseline.
5. Report exact-number hit rate, digit-wise hit rate, per-position hit rate, top-k coverage, log loss where meaningful, confidence intervals, and sample size.
6. Use a final untouched holdout and correct for multiple model/parameter searches.
7. If improvement is not statistically and practically credible, label the model **no demonstrated edge**.

No model is allowed to use the target draw, later results, or post-result information when generating a prediction.

## API

- `GET /health` (public status only)
- `POST /mcp` (authenticated Streamable HTTP MCP endpoint; requires `Authorization: Bearer $API_KEY`)
- `GET /schedules`, `GET /coverage`, `GET /draws`
- `GET /analysis/{draw_key}`, `POST /backtests/{draw_key}`
- `POST /predictions`, `POST /predictions/score`
- `GET /draws`
- `POST /imports/csv`
- `GET /analysis/{draw_key}`
- `POST /backtests/{draw_key}`
- `GET /predictions`

The service starts with an empty database. Historical results must be imported from verified sources before any backtest is meaningful. MCP tools include `list_schedules`, `get_coverage`, `get_draw_history`, `analyze_draw`, `suggest_candidates`, `lock_predictions`, `score_predictions`, and `run_walk_forward_backtest`. Candidate suggestions are exploratory and do not increase the odds of a fair independent lottery.
