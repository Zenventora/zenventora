"""CSV validation and provenance helpers. Never silently guess or auto-verify."""
from __future__ import annotations
import hashlib
from datetime import datetime, timezone
import pandas as pd

REQUIRED = {"draw_key","draw_date","draw_time","draw_id","prize_rank","winning_number","number_width","source_url","verification_status"}
ALLOWED_STATUS = {"verified","unverified","rejected"}

def sha256_bytes(raw: bytes) -> str:
    return hashlib.sha256(raw).hexdigest()

def validate_csv_bytes(raw: bytes):
    digest = sha256_bytes(raw)
    frame = pd.read_csv(pd.io.common.BytesIO(raw), dtype={"winning_number":"string","draw_id":"string","series":"string"})
    missing = REQUIRED - set(frame.columns)
    if missing:
        raise ValueError(f"Missing columns: {sorted(missing)}")
    if frame.empty:
        raise ValueError("CSV contains no rows")
    if frame[list(REQUIRED)].isna().any().any():
        raise ValueError("Required fields cannot be blank")
    frame["number_width"] = frame["number_width"].astype(int)
    for row in frame.itertuples(index=False):
        number, width = str(row.winning_number), int(row.number_width)
        if width not in (1,2,3,4,5,6) or len(number) != width or not number.isdigit():
            raise ValueError(f"Invalid number {number!r}; expected {width} digits")
        if row.verification_status not in ALLOWED_STATUS:
            raise ValueError(f"Invalid verification status: {row.verification_status}")
        if int(row.prize_rank) < 1:
            raise ValueError("prize_rank must be >= 1")
    key_cols = ["draw_key","draw_date","draw_id","prize_rank","winning_number"]
    if frame.duplicated(key_cols).any():
        raise ValueError("Duplicate draw/prize/number rows in upload")
    return frame, {"sha256":digest,"rows":int(len(frame)),"validated_at":datetime.now(timezone.utc).isoformat()}
