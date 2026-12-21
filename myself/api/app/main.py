from __future__ import annotations
import csv, io
from datetime import date, time
from fastapi import FastAPI, File, HTTPException, UploadFile, Request
from fastapi.responses import JSONResponse
import hmac
from contextlib import asynccontextmanager
from .mcp_server import mcp
from sqlalchemy import text
from .config import settings
from .database import get_engine
from .ingestion import validate_csv_bytes, sha256_bytes
from .metrics import digit_profile, pair_counts, triple_counts, gap_summary
from .advanced_metrics import digit_uniformity_test, position_uniformity_tests, serial_dependence, rolling_profiles
from .backtest import walk_forward
from .schedule_registry import SCHEDULES
from .prediction_schemas import PredictionCreate, PredictionScore
from .metrics import validate_number, compare_prediction
from datetime import datetime
from zoneinfo import ZoneInfo

@asynccontextmanager
async def lifespan(application: FastAPI):
    async with mcp.session_manager.run():
        yield

app = FastAPI(title="Myself", version="0.3.0", description="Private statistical research and validation workspace", lifespan=lifespan)
app.mount("/mcp", mcp.streamable_http_app())

@app.middleware("http")
async def authenticate_api(request: Request, call_next):
    # Public health endpoint exposes status only. Every data/API/MCP route requires a secret.
    if request.url.path == "/health":
        return await call_next(request)
    expected = settings.api_key
    if not expected:
        return JSONResponse({"detail": "API authentication is not configured"}, status_code=503)
    supplied = request.headers.get("x-api-key")
    authorization = request.headers.get("authorization", "")
    if authorization.lower().startswith("bearer "):
        supplied = authorization[7:].strip()
    if not supplied or not hmac.compare_digest(supplied, expected):
        return JSONResponse({"detail": "Unauthorized"}, status_code=401)
    return await call_next(request)

@app.get("/health")
def health():
    engine = get_engine()
    if not engine or not settings.api_key:
        raise HTTPException(503, "Myself API or database credentials are not configured")
    try:
        with engine.connect() as conn:
            conn.execute(text("select 1"))
    except Exception as exc:
        raise HTTPException(503, "Myself database connection failed") from exc
    return {"status": "ok", "app": "Myself", "database_connected": True, "api_auth_configured": True}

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
                if any(int(row["number_width"]) != spec["number_width"] for row in group.to_dict(orient="records") if int(row["prize_rank"]) == 1):
                    raise ValueError(f"First-prize number width does not match schedule {draw_key}")
                if any(int(x) not in (1,2,3,4,5,6) for x in group["number_width"]):
                    raise ValueError("Prize number widths must be between 1 and 6 digits")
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
                        values (:schedule_id,:draw_date,:draw_id,(cast(:draw_date as timestamp) + cast(:draw_time as time)) at time zone :timezone,:source_url,:source_sha256,:status)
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
def analyze(draw_key: str, prize_rank: int = 1):
    if draw_key not in SCHEDULES: raise HTTPException(404,"Unknown draw schedule")
    engine=get_engine()
    if not engine: raise HTTPException(503,"Database is not configured")
    with engine.connect() as conn:
        rows=conn.execute(text("""
            select p.winning_number,p.number_width,p.series,d.draw_date,d.draw_id
            from public.draw_schedules s join public.draws d on d.schedule_id=s.id
            join public.prize_results p on p.draw_id=d.id
            where s.draw_key=:key and p.prize_rank=:rank and p.verification_status='verified'
            order by d.scheduled_at,d.draw_date,d.draw_id
        """),{"key":draw_key,"rank":prize_rank}).mappings().all()
    if not rows: raise HTTPException(404,"No verified data for this prize rank")
    grouped={}
    for width in sorted({int(r["number_width"]) for r in rows}):
        nums=[r["winning_number"] for r in rows if int(r["number_width"])==width]
        grouped[str(width)]={"sample_size":len(nums),"profile":digit_profile(nums,width),
          "pairs":pair_counts(nums,width),"triples":triple_counts(nums,width),"gaps":gap_summary(nums,width),
          "uniformity":digit_uniformity_test(nums,width),"position_tests":position_uniformity_tests(nums,width),
          "serial_dependence":serial_dependence(nums,width),"rolling_profiles":rolling_profiles(nums,width)}
    return {"draw_key":draw_key,"prize_rank":prize_rank,"sample_size":len(rows),"by_number_width":grouped}

@app.get("/coverage")
def coverage():
    engine=get_engine()
    if not engine: raise HTTPException(503,"Database is not configured")
    with engine.connect() as conn:
        rows=conn.execute(text("""
          select s.draw_key,count(distinct d.id) as draw_count,
            min(d.draw_date) as first_date,max(d.draw_date) as last_date,
            count(p.id) as prize_rows,
            count(p.id) filter(where p.verification_status='verified') as verified_prize_rows,
            count(p.id) filter(where p.verification_status='unverified') as unverified_prize_rows
          from public.draw_schedules s left join public.draws d on d.schedule_id=s.id
          left join public.prize_results p on p.draw_id=d.id
          group by s.draw_key order by s.draw_key
        """)).mappings().all()
    return {"coverage":[dict(r) for r in rows]}

@app.post("/backtests/{draw_key}")
def backtest(draw_key: str):
    rows=_verified_first_prize(draw_key)
    if not rows: raise HTTPException(404,"No verified first-prize data for this draw schedule")
    width=SCHEDULES[draw_key]["number_width"]
    try:
        return walk_forward([r["winning_number"] for r in rows],width,settings.min_train_draws)
    except ValueError as exc:
        raise HTTPException(422,str(exc)) from exc


@app.post("/predictions")
def create_prediction(payload: PredictionCreate):
    if payload.draw_key not in SCHEDULES:
        raise HTTPException(404,"Unknown draw schedule")
    engine=get_engine()
    if not engine: raise HTTPException(503,"Database is not configured")
    spec=SCHEDULES[payload.draw_key]
    try:
        for candidate in payload.candidates:
            validate_number(candidate.number,spec["number_width"])
        target_time=datetime.combine(payload.target_draw_date,time.fromisoformat(spec["scheduled_time"])).replace(tzinfo=ZoneInfo(settings.default_timezone))
        cutoff=payload.training_cutoff
        if cutoff.tzinfo is None:
            raise ValueError("training_cutoff must include a timezone")
        if cutoff >= target_time:
            raise ValueError("training_cutoff must be earlier than the target draw")
        with engine.begin() as conn:
            schedule_id=conn.execute(text("select id from public.draw_schedules where draw_key=:key"),{"key":payload.draw_key}).scalar_one_or_none()
            if not schedule_id:
                raise ValueError("Schedule seed migration has not been applied")
            existing=conn.execute(text("""
                select count(*) from public.draws d join public.prize_results p on p.draw_id=d.id
                where d.schedule_id=:sid and d.draw_date=:target and p.prize_rank=1 and p.verification_status='verified'
            """),{"sid":schedule_id,"target":payload.target_draw_date}).scalar_one()
            if existing:
                raise ValueError("A verified result already exists for this target draw; predictions must be locked before publication")
            run_id=conn.execute(text("""
                insert into public.prediction_runs(schedule_id,target_draw_date,model_name,model_version,training_cutoff,dataset_sha256,parameters)
                values (:sid,:target,:model,:version,:cutoff,:hash,cast(:params as jsonb)) returning id
            """),{"sid":schedule_id,"target":payload.target_draw_date,"model":payload.model_name,"version":payload.model_version,"cutoff":cutoff,"hash":payload.dataset_sha256,"params":__import__("json").dumps(payload.parameters)}).scalar_one()
            for candidate in payload.candidates:
                conn.execute(text("""
                    insert into public.predictions(prediction_run_id,candidate_rank,predicted_number,predicted_series,number_width,rationale)
                    values (:run,:rank,:number,:series,:width,cast(:rationale as jsonb))
                """),{"run":run_id,"rank":candidate.rank,"number":candidate.number,"series":candidate.series,"width":spec["number_width"],"rationale":__import__("json").dumps({"model":payload.model_name,"version":payload.model_version})})
        return {"prediction_run_id":str(run_id),"locked":True,"candidate_count":len(payload.candidates),"target_draw_date":str(payload.target_draw_date),"draw_key":payload.draw_key}
    except Exception as exc:
        raise HTTPException(400,str(exc)) from exc

@app.post("/predictions/score")
def score_prediction(payload: PredictionScore):
    engine=get_engine()
    if not engine: raise HTTPException(503,"Database is not configured")
    try:
        with engine.begin() as conn:
            run=conn.execute(text("""
                select pr.id,pr.target_draw_date,pr.schedule_id,ds.draw_key,ds.number_width
                from public.prediction_runs pr join public.draw_schedules ds on ds.id=pr.schedule_id
                where pr.id=:id
            """),{"id":payload.prediction_run_id}).mappings().first()
            if not run: raise ValueError("Prediction run not found")
            actual=conn.execute(text("""
                select p.winning_number,p.series from public.draws d
                join public.prize_results p on p.draw_id=d.id
                where d.schedule_id=:sid and d.draw_date=:target and p.prize_rank=1 and p.verification_status='verified'
                order by d.created_at desc limit 1
            """),{"sid":run["schedule_id"],"target":run["target_draw_date"]}).mappings().first()
            if not actual: raise ValueError("No verified actual result exists for this target draw")
            preds=conn.execute(text("select id,predicted_number,predicted_series from public.predictions where prediction_run_id=:id order by candidate_rank"),{"id":payload.prediction_run_id}).mappings().all()
            scored=[]
            for pred in preds:
                metric=compare_prediction(pred["predicted_number"],actual["winning_number"],run["number_width"])
                series_match=(pred["predicted_series"]==actual["series"]) if pred["predicted_series"] and actual["series"] else None
                conn.execute(text("""
                    update public.predictions set exact_match=:exact,matched_positions=:matches,series_match=:series_match,scored_at=now()
                    where id=:id
                """),{"exact":metric["exact_match"],"matches":metric["matched_positions"],"series_match":series_match,"id":pred["id"]})
                scored.append({"predicted_number":pred["predicted_number"],"actual_number":actual["winning_number"],"series_match":series_match,**metric})
            conn.execute(text("update public.prediction_runs set status='scored' where id=:id"),{"id":payload.prediction_run_id})
        return {"prediction_run_id":payload.prediction_run_id,"draw_key":run["draw_key"],"target_draw_date":str(run["target_draw_date"]),"results":scored}
    except Exception as exc:
        raise HTTPException(400,str(exc)) from exc

@app.get("/predictions")
def list_predictions(draw_key: str | None = None):
    engine=get_engine()
    if not engine: raise HTTPException(503,"Database is not configured")
    query="""
      select ds.draw_key,pr.id as prediction_run_id,pr.target_draw_date,pr.model_name,pr.model_version,
             pr.training_cutoff,pr.dataset_sha256,pr.status,p.candidate_rank,p.predicted_number,
             p.predicted_series,p.exact_match,p.matched_positions,p.series_match,p.scored_at
      from public.prediction_runs pr join public.draw_schedules ds on ds.id=pr.schedule_id
      join public.predictions p on p.prediction_run_id=pr.id
    """
    params={}
    if draw_key:
        query+=" where ds.draw_key=:key"; params["key"]=draw_key
    query+=" order by pr.target_draw_date desc,p.candidate_rank"
    with engine.connect() as conn:
        rows=conn.execute(text(query),params).mappings().all()
    return {"count":len(rows),"predictions":[dict(r) for r in rows]}
