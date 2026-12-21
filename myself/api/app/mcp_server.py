"""Authenticated domain-specific MCP tools for the dedicated Myself database."""
from __future__ import annotations

import hashlib
import json
from datetime import date, datetime, time
from zoneinfo import ZoneInfo

from mcp.server.fastmcp import FastMCP
from sqlalchemy import text

from .config import settings
from .database import get_engine
from .schedule_registry import SCHEDULES
from .metrics import (
    compare_prediction, digit_profile, gap_summary, pair_counts, triple_counts,
)
from .advanced_metrics import (
    digit_uniformity_test, position_uniformity_tests, serial_dependence,
)
from .backtest import walk_forward
from .models import position_frequency_pick, uniform_random_pick
from .advanced_models import recency_weighted_pick, transition_pick

mcp = FastMCP("Myself Lottery Research", stateless_http=True, json_response=True)
TZ = ZoneInfo("Asia/Kolkata")


def _engine():
    engine = get_engine()
    if engine is None:
        raise RuntimeError("Myself database is not configured")
    return engine


def _validate_draw_key(draw_key: str):
    if draw_key not in SCHEDULES:
        raise ValueError(f"Unknown draw_key. Choose one of: {', '.join(SCHEDULES)}")
    return SCHEDULES[draw_key]


def _history(draw_key: str):
    _validate_draw_key(draw_key)
    with _engine().connect() as conn:
        rows = conn.execute(text("""
            select d.draw_date::text as draw_date, d.draw_id,
                   d.scheduled_at::text as scheduled_at,
                   p.winning_number, p.number_width, p.series, p.verification_status
            from public.draw_schedules s
            join public.draws d on d.schedule_id=s.id
            join public.prize_results p on p.draw_id=d.id
            where s.draw_key=:key and p.prize_rank=1
              and p.verification_status='verified'
            order by d.scheduled_at, d.draw_date, d.draw_id
        """), {"key": draw_key}).mappings().all()
    return [dict(row) for row in rows]


@mcp.tool()
def list_schedules() -> dict:
    """List the four independent lottery draw schedules and required number widths."""
    with _engine().connect() as conn:
        rows = conn.execute(text("""
            select draw_key, display_name, number_width, timezone, scheduled_time::text
            from public.draw_schedules order by scheduled_time
        """)).mappings().all()
    return {"schedules": [dict(row) for row in rows]}


@mcp.tool()
def get_coverage() -> dict:
    """Report database coverage, date range, verified and unverified rows for every draw stream."""
    with _engine().connect() as conn:
        rows = conn.execute(text("""
            select s.draw_key, s.display_name,
              count(distinct d.id)::int as draw_count,
              min(d.draw_date)::text as first_date,
              max(d.draw_date)::text as last_date,
              count(p.id)::int as prize_rows,
              count(p.id) filter(where p.verification_status='verified')::int as verified_prize_rows,
              count(p.id) filter(where p.verification_status='unverified')::int as unverified_prize_rows
            from public.draw_schedules s
            left join public.draws d on d.schedule_id=s.id
            left join public.prize_results p on p.draw_id=d.id
            group by s.draw_key, s.display_name order by s.draw_key
        """)).mappings().all()
    return {"coverage": [dict(row) for row in rows], "note": "Only verified first-prize results are used for confirmatory analyses."}


@mcp.tool()
def get_draw_history(draw_key: str, limit: int = 100) -> dict:
    """Get the latest verified first-prize results for exactly one lottery stream."""
    _validate_draw_key(draw_key)
    limit = max(1, min(int(limit), 500))
    rows = _history(draw_key)
    return {"draw_key": draw_key, "count": min(len(rows), limit), "total_verified": len(rows), "results": rows[-limit:][::-1]}


@mcp.tool()
def analyze_draw(draw_key: str) -> dict:
    """Run digit, positional, pair/triple, gap, uniformity and serial-dependence analysis from verified first-prize history."""
    spec = _validate_draw_key(draw_key)
    rows = _history(draw_key)
    if not rows:
        return {"draw_key": draw_key, "sample_size": 0, "status": "no_verified_history", "message": "No verified historical results are stored yet. Import source-verified data before analysis."}
    width = spec["number_width"]
    numbers = [row["winning_number"] for row in rows if int(row["number_width"]) == width]
    if not numbers:
        return {"draw_key": draw_key, "sample_size": 0, "status": "no_matching_width"}
    return {
        "draw_key": draw_key,
        "sample_size": len(numbers),
        "first_date": rows[0]["draw_date"],
        "last_date": rows[-1]["draw_date"],
        "number_width": width,
        "digit_profile": digit_profile(numbers, width),
        "pairs": pair_counts(numbers, width),
        "triples": triple_counts(numbers, width),
        "gaps": gap_summary(numbers, width),
        "digit_uniformity": digit_uniformity_test(numbers, width),
        "position_uniformity": position_uniformity_tests(numbers, width),
        "serial_dependence": serial_dependence(numbers, width),
        "interpretation": "Descriptive statistics only. Frequency, gaps, and correlations do not establish that an independent future draw is predictable."
    }


@mcp.tool()
def suggest_candidates(draw_key: str, target_draw_date: str, candidate_count: int = 5) -> dict:
    """Create exploratory candidate numbers from verified prior draws; suggestions are not forecasts or improved odds."""
    spec = _validate_draw_key(draw_key)
    target_date = date.fromisoformat(target_draw_date)
    target_time = datetime.combine(target_date, time.fromisoformat(spec["scheduled_time"])).replace(tzinfo=TZ)
    now = datetime.now(TZ)
    if now >= target_time:
        raise ValueError("The scheduled draw time has passed; do not generate a pre-draw candidate retrospectively.")
    rows = [r for r in _history(draw_key) if r["scheduled_at"] and datetime.fromisoformat(r["scheduled_at"]) < now.isoformat()]
    width = spec["number_width"]
    numbers = [r["winning_number"] for r in rows if int(r["number_width"]) == width]
    if len(numbers) < settings.min_train_draws:
        raise ValueError(f"Insufficient verified history: {len(numbers)} rows; require at least {settings.min_train_draws}.")
    count = max(1, min(int(candidate_count), 10))
    seed = int(hashlib.sha256(f"{draw_key}|{target_date.isoformat()}".encode()).hexdigest()[:8], 16)
    methods = [
        ("position_frequency", position_frequency_pick(numbers, width)),
        ("recency_weighted", recency_weighted_pick(numbers, width)),
        ("lag1_transition", transition_pick(numbers, width)),
    ]
    suggestions = []
    seen = set()
    for name, value in methods:
        if value not in seen:
            suggestions.append({"number": value, "method": name, "status": "exploratory"})
            seen.add(value)
    i = 0
    while len(suggestions) < count:
        value = uniform_random_pick(width, seed + i)
        if value not in seen:
            suggestions.append({"number": value, "method": "uniform_random_control", "status": "control"})
            seen.add(value)
        i += 1
    return {
        "draw_key": draw_key, "target_draw_date": target_date.isoformat(),
        "generated_at": now.isoformat(), "training_cutoff": now.isoformat(),
        "training_draws": len(numbers),
        "dataset_sha256": hashlib.sha256("|".join(numbers).encode()).hexdigest(),
        "candidates": suggestions[:count],
        "disclaimer": "No predictive edge is established. Candidate selection does not increase the mathematical chance of winning a fair independent draw."
    }


@mcp.tool()
def lock_predictions(draw_key: str, target_draw_date: str, candidates: list[str], model_name: str = "exploratory_candidate_set") -> dict:
    """Timestamp and lock up to 10 user-selected candidates before the scheduled result is published."""
    spec = _validate_draw_key(draw_key)
    target_date = date.fromisoformat(target_draw_date)
    target_time = datetime.combine(target_date, time.fromisoformat(spec["scheduled_time"])).replace(tzinfo=TZ)
    now = datetime.now(TZ)
    if now >= target_time:
        raise ValueError("Cannot lock a pre-draw prediction after the scheduled draw time.")
    if not candidates or len(candidates) > 10 or len(set(candidates)) != len(candidates):
        raise ValueError("Provide 1 to 10 unique candidate numbers.")
    width = spec["number_width"]
    for candidate in candidates:
        if not str(candidate).isdigit() or len(str(candidate)) != width:
            raise ValueError(f"Every candidate must contain exactly {width} digits.")
    schedule_id = None
    with _engine().begin() as conn:
        schedule_id = conn.execute(text("select id from public.draw_schedules where draw_key=:key"), {"key": draw_key}).scalar_one()
        exists = conn.execute(text("""
            select count(*) from public.draws d join public.prize_results p on p.draw_id=d.id
            where d.schedule_id=:sid and d.draw_date=:target
              and p.prize_rank=1 and p.verification_status='verified'
        """), {"sid": schedule_id, "target": target_date}).scalar_one()
        if exists:
            raise ValueError("A verified result already exists for this draw; prediction cannot be backdated.")
        history = conn.execute(text("""
            select p.winning_number from public.draws d
            join public.prize_results p on p.draw_id=d.id
            where d.schedule_id=:sid and d.scheduled_at < :cutoff
              and p.prize_rank=1 and p.verification_status='verified'
            order by d.scheduled_at
        """), {"sid": schedule_id, "cutoff": now}).scalars().all()
        digest = hashlib.sha256("|".join(history).encode()).hexdigest()
        run_id = conn.execute(text("""
            insert into public.prediction_runs(schedule_id,target_draw_date,model_name,model_version,training_cutoff,dataset_sha256,parameters)
            values (:sid,:target,:model,'0.1',:cutoff,:hash,cast(:params as jsonb)) returning id
        """), {"sid": schedule_id, "target": target_date, "model": model_name, "cutoff": now, "hash": digest, "params": json.dumps({"candidate_count": len(candidates), "note": "locked prospectively by MCP"})}).scalar_one()
        for rank, candidate in enumerate(candidates, 1):
            conn.execute(text("""
                insert into public.predictions(prediction_run_id,candidate_rank,predicted_number,number_width,rationale)
                values (:run,:rank,:number,:width,cast(:rationale as jsonb))
            """), {"run": run_id, "rank": rank, "number": str(candidate), "width": width, "rationale": json.dumps({"source": "Myself MCP user-selected candidates"})})
    return {"prediction_run_id": str(run_id), "draw_key": draw_key, "target_draw_date": target_date.isoformat(), "locked_at": now.isoformat(), "training_cutoff": now.isoformat(), "training_draws": len(history), "dataset_sha256": digest, "candidates_locked": candidates}


@mcp.tool()
def score_predictions(prediction_run_id: str) -> dict:
    """Score a locked prediction only after an official result has been imported and marked verified."""
    with _engine().begin() as conn:
        run = conn.execute(text("""
            select pr.id, pr.target_draw_date::text as target_date, pr.schedule_id,
                   ds.draw_key, ds.number_width
            from public.prediction_runs pr
            join public.draw_schedules ds on ds.id=pr.schedule_id
            where pr.id=:id
        """), {"id": prediction_run_id}).mappings().first()
        if not run:
            raise ValueError("Prediction run not found.")
        actual = conn.execute(text("""
            select p.winning_number, p.series
            from public.draws d join public.prize_results p on p.draw_id=d.id
            where d.schedule_id=:sid and d.draw_date=:target
              and p.prize_rank=1 and p.verification_status='verified'
            order by d.created_at desc limit 1
        """), {"sid": run["schedule_id"], "target": run["target_date"]}).mappings().first()
        if not actual:
            raise ValueError("No verified actual result exists yet; scoring is not available.")
        predictions = conn.execute(text("""
            select id, candidate_rank, predicted_number, predicted_series
            from public.predictions where prediction_run_id=:id order by candidate_rank
        """), {"id": prediction_run_id}).mappings().all()
        results = []
        for prediction in predictions:
            metrics = compare_prediction(prediction["predicted_number"], actual["winning_number"], run["number_width"])
            series_match = (prediction["predicted_series"] == actual["series"]) if prediction["predicted_series"] and actual["series"] else None
            conn.execute(text("""
                update public.predictions
                set exact_match=:exact, matched_positions=:matched,
                    series_match=:series, scored_at=now()
                where id=:id
            """), {"exact": metrics["exact_match"], "matched": metrics["matched_positions"], "series": series_match, "id": prediction["id"]})
            results.append({"candidate_rank": prediction["candidate_rank"], "predicted": prediction["predicted_number"], "actual": actual["winning_number"], "series_match": series_match, **metrics})
        conn.execute(text("update public.prediction_runs set status='scored' where id=:id"), {"id": prediction_run_id})
    return {"prediction_run_id": prediction_run_id, "draw_key": run["draw_key"], "target_draw_date": run["target_date"], "results": results}


@mcp.tool()
def run_walk_forward_backtest(draw_key: str, min_train: int = 60) -> dict:
    """Run a chronological walk-forward backtest against uniform-random baseline using verified history only."""
    spec = _validate_draw_key(draw_key)
    rows = _history(draw_key)
    width = spec["number_width"]
    numbers = [row["winning_number"] for row in rows if int(row["number_width"]) == width]
    report = walk_forward(numbers, width, max(10, min(int(min_train), 500)))
    metrics = {key: value for key, value in report.items() if key != "rows"}
    with _engine().begin() as conn:
        schedule_id = conn.execute(text("select id from public.draw_schedules where draw_key=:key"), {"key": draw_key}).scalar_one()
        conn.execute(text("""
            insert into public.backtest_runs(schedule_id,model_name,model_version,start_date,end_date,training_minimum,test_draws,metrics,dataset_sha256)
            values (:sid,'multiple_baselines','0.1',cast(:start as date),cast(:end as date),:train,:tests,cast(:metrics as jsonb),:hash)
        """), {"sid": schedule_id, "start": rows[0]["draw_date"], "end": rows[-1]["draw_date"], "train": report["train_minimum"], "tests": report["test_draws"], "metrics": json.dumps(metrics), "hash": report["dataset_sha256"]})
    return metrics
