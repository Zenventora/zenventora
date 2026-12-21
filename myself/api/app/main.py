from __future__ import annotations
import csv
import io
from datetime import date
from fastapi import FastAPI, File, HTTPException, UploadFile
from .config import settings
from .metrics import digit_profile, pair_counts, triple_counts, gap_summary
from .backtest import walk_forward

app = FastAPI(title=settings.app_name, version="0.1.0", description="Chronological statistical research and validation workspace")
# In-memory demo store only. Production persistence is provided by the PostgreSQL migration and is wired after DB provisioning.
DRAW_STORE: dict[str, list[dict]] = {}

@app.get("/health")
def health():
    return {"status": "ok", "app": settings.app_name, "environment": settings.app_env, "database_configured": bool(settings.database_url)}

@app.get("/draws")
def list_draws(draw_key: str | None = None):
    if draw_key:
        return {"draw_key": draw_key, "results": DRAW_STORE.get(draw_key, [])}
    return {key: len(value) for key, value in DRAW_STORE.items()}

@app.post("/imports/csv")
async def import_csv(file: UploadFile = File(...)):
    if not file.filename or not file.filename.lower().endswith(".csv"):
        raise HTTPException(400, "Upload a CSV file")
    raw = await file.read()
    try:
        text = raw.decode("utf-8-sig")
        reader = csv.DictReader(io.StringIO(text))
        required = {"draw_key", "draw_date", "draw_time", "draw_id", "prize_rank", "winning_number", "source_url", "verification_status"}
        if not reader.fieldnames or not required.issubset(set(reader.fieldnames)):
            raise ValueError(f"CSV must include columns: {', '.join(sorted(required))}")
        rows = list(reader)
        seen = set()
        for row in rows:
            width = int(row.get("number_width") or len(row["winning_number"]))
            if width not in (5, 6) or len(row["winning_number"]) != width or not row["winning_number"].isdigit():
                raise ValueError(f"Invalid winning_number/number_width for draw {row.get('draw_id')}")
            key = (row["draw_key"], row["draw_id"], row["prize_rank"], row["winning_number"])
            if key in seen:
                raise ValueError(f"Duplicate row in upload: {key}")
            seen.add(key)
            if row["verification_status"] not in {"verified", "unverified", "rejected"}:
                raise ValueError("verification_status must be verified, unverified, or rejected")
        for row in rows:
            DRAW_STORE.setdefault(row["draw_key"], []).append(row)
        return {"imported": len(rows), "draw_keys": sorted({r["draw_key"] for r in rows}), "note": "Demo memory import; connect PostgreSQL before production use."}
    except Exception as exc:
        raise HTTPException(400, str(exc)) from exc

@app.get("/analysis/{draw_key}")
def analyze(draw_key: str):
    rows = [r for r in DRAW_STORE.get(draw_key, []) if r["prize_rank"] == "1" and r["verification_status"] == "verified"]
    rows.sort(key=lambda r: (r["draw_date"], r["draw_time"], r["draw_id"]))
    if not rows:
        raise HTTPException(404, "No verified first-prize data for this draw key")
    width = int(rows[-1].get("number_width") or len(rows[-1]["winning_number"]))
    nums = [r["winning_number"] for r in rows]
    return {"draw_key": draw_key, "verified_first_prize_draws": len(nums), "width": width, "profile": digit_profile(nums, width), "pairs": pair_counts(nums, width), "triples": triple_counts(nums, width), "gaps": gap_summary(nums, width)}

@app.post("/backtests/{draw_key}")
def backtest(draw_key: str):
    rows = [r for r in DRAW_STORE.get(draw_key, []) if r["prize_rank"] == "1" and r["verification_status"] == "verified"]
    rows.sort(key=lambda r: (r["draw_date"], r["draw_time"], r["draw_id"]))
    if not rows:
        raise HTTPException(404, "No verified first-prize data for this draw key")
    width = int(rows[-1].get("number_width") or len(rows[-1]["winning_number"]))
    try:
        return walk_forward([r["winning_number"] for r in rows], width, settings.min_train_draws)
    except ValueError as exc:
        raise HTTPException(422, str(exc)) from exc
