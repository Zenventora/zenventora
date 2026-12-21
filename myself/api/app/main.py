from __future__ import annotations
import csv, io
from datetime import date, time
from fastapi import FastAPI, File, HTTPException, UploadFile
from sqlalchemy import text
from .config import settings
from .database import get_engine
from .ingestion import validate_csv_bytes, sha256_bytes
from .metrics import digit_profile, pair_counts, triple_counts, gap_summary
from .advanced_metrics import digit_uniformity_test, position_uniformity_tests, serial_dependence, rolling_profiles
from .backtest import walk_forward
from .schedule_registry import SCHEDULES

app = FastAPI(title="Myself", version="0.2.0", description="Private statistical research and validation workspace")

@app.get("/health")
def health():
    engine = get_engine()
    db_ok = False
    if engine:
        try:
            with engine.connect() as conn:
                conn.execute(text("select 1"))
            db_ok = True
        except Exception:
            db_ok = False
    return {"status": "ok" if db_ok else "degraded", "app": "Myself", "database_connected": db_ok, "database_configured": bool(settings.database_url)}

@app.get("/schedules")
def schedules():
    return {"schedules": list(SCHEDULES.values()), "timezone": settings.default_timezone}

@app.post("/imports/csv")
async def import_csv(file: UploadFile = File(...)):
    if not file.filename or not file.filename.lower().endswith(".csv"):
        raise HTTPException(400, "Upload a CSV file")
    engine = get_engine()
    if not engine:
        raise HTTPException(503, "Database is not configured yet")
    raw = await file.read()
    try:
        frame, meta = validate_csv_bytes(raw)
        imported = 0
        with engine.begin() as conn:
            for draw_key, group in frame.groupby("draw_key"):
                if draw_key not in SCHEDULES:
                    raise ValueError(f"Unknown draw_key: {draw_key}")
                spec = SCHEDULES[draw_key]
                if any(int(x) != spec["number_width"] for x in group["number_width"]):
                    raise ValueError(f"Number width does not match schedule {draw_key}")
                schedule_id = conn.execute(text("""
                    insert into public.draw_schedules(draw_key, display_name, number_width, timezone, scheduled_time)
                    values (:draw_key,:display_name,:width,:timezone,:scheduled_time)
                    on conflict(draw_key) do update set display_name=excluded.display_name,
                    number_width=excluded.number_width, timezone=excluded.timezone,
                    scheduled_time=excluded.scheduled_time
                    returning id
                """), {"draw_key":draw_key,"display_name":spec["display_name"],"width":spec["number_width"],"timezone":settings.default_timezone,"scheduled_time":spec["scheduled_time"]}).scalar_one()
                for row in group.to_dict(orient="records"):
                    draw_date = date.fromisoformat(str(row["draw_date"])[:10])
                    draw_time = time.fromisoformat(str(row["draw_time"])[:8])
                    draw_pk = conn.execute(text("""
                        insert into public.draws(schedule_id,draw_date,draw_id,scheduled_at,source_url,source_sha256,source_status)
                        values (:schedule_id,:draw_date,:draw_id,(:draw_date::timestamp + :draw_time::time) at time zone :timezone,:source_url,:source_sha256,:status)
                        on conflict(schedule_id,draw_date,draw_id) do update set
                          source_url=excluded.source_url, source_sha256=excluded.source_sha256,
                          source_status=excluded.source_status
                        returning id
                    """), {"schedule_id":schedule_id,"draw_date":draw_date,"draw_id":str(row["draw_id"]),"draw_time":draw_time,"timezone":settings.default_timezone,"source_url":row["source_url"],"source_sha256":meta["sha256"],"status":row["verification_status"]}).scalar_one()
                    series = row.get("series")
                    if series is not None and str(series).lower() == "nan": series = None
                    conn.execute(text("""
                        insert into public.prize_results(draw_id,prize_rank,series,winning_number,number_width,verification_status,verified_at,verified_by)
                        values (:draw_id,:rank,:series,:number,:width,:status,
                          case when :status='verified' then now() else null end,:verified_by)
                        on conflict do nothing
                    """), {"draw_id":draw_pk,"rank":int(row["prize_rank"]),"series":series,"number":str(row["winning_number"]),"width":int(row["number_width"]),"status":row["verification_status"],"verified_by":row.get("verified_by")})
                    imported += 1
            conn.execute(text("""
                insert into public.ingestion_events(source_url,source_sha256,rows_seen,rows_imported,rows_rejected,status,details)
                values (:source_url,:hash,:seen,:imported,0,'success',cast(:details as jsonb))
            """), {"source_url":str(frame.iloc[0]["source_url"]),"hash":meta["sha256"],"seen":len(frame),"imported":imported,"details":'{"filename":"'+file.filename.replace('"','')+'"}'})
        return {"imported":imported,"sha256":meta["sha256"],"draw_keys":sorted(frame["draw_key"].unique().tolist()),"verification_note":"Only rows explicitly marked verified are used in confirmatory analysis."}
    except Exception as exc:
        raise HTTPException(400, str(exc)) from exc

def _verified_first_prize(draw_key: str):
    if draw_key not in SCHEDULES:
        raise HTTPException(404, "Unknown draw schedule")
    engine = get_engine()
    if not engine:
        raise HTTPException(503, "Database is not configured")
    with engine.connect() as conn:
        rows = conn.execute(text("""
            select d.draw_date,d.draw_id,d.scheduled_at,p.winning_number,p.number_width,p.series
            from public.draw_schedules s
            join public.draws d on d.schedule_id=s.id
            join public.prize_results p on p.draw_id=d.id
            where s.draw_key=:draw_key and p.prize_rank=1 and p.verification_status='verified'
            order by d.scheduled_at,d.draw_date,d.draw_id
        """), {"draw_key":draw_key}).mappings().all()
    return [dict(r) for r in rows]

@app.get("/draws")
def list_draws(draw_key: str | None = None):
    engine=get_engine()
    if not engine: raise HTTPException(503,"Database is not configured")
    query="""select s.draw_key,d.draw_date,d.draw_id,d.scheduled_at,d.source_status,
             p.prize_rank,p.series,p.winning_number,p.verification_status
             from public.draws d join public.draw_schedules s on s.id=d.schedule_id
             left join public.prize_results p on p.draw_id=d.id"""
    params={}
    if draw_key:
        query+=" where s.draw_key=:draw_key"; params["draw_key"]=draw_key
    query+=" order by d.scheduled_at desc nulls last,d.draw_date desc"
    with engine.connect() as conn:
        rows=conn.execute(text(query),params).mappings().all()
    return {"count":len(rows),"results":[dict(r) for r in rows]}

@app.get("/analysis/{draw_key}")
def analyze(draw_key: str):
    rows=_verified_first_prize(draw_key)
    if not rows: raise HTTPException(404,"No verified first-prize data for this draw schedule")
    width=SCHEDULES[draw_key]["number_width"]
    nums=[r["winning_number"] for r in rows]
    return {"draw_key":draw_key,"verified_first_prize_draws":len(nums),"width":width,
      "profile":digit_profile(nums,width),"pairs":pair_counts(nums,width),"triples":triple_counts(nums,width),
      "gaps":gap_summary(nums,width),"uniformity":digit_uniformity_test(nums,width),
      "position_tests":position_uniformity_tests(nums,width),"serial_dependence":serial_dependence(nums,width),
      "rolling_profiles":rolling_profiles(nums,width)}

@app.post("/backtests/{draw_key}")
def backtest(draw_key: str):
    rows=_verified_first_prize(draw_key)
    if not rows: raise HTTPException(404,"No verified first-prize data for this draw schedule")
    width=SCHEDULES[draw_key]["number_width"]
    try:
        return walk_forward([r["winning_number"] for r in rows],width,settings.min_train_draws)
    except ValueError as exc:
        raise HTTPException(422,str(exc)) from exc
