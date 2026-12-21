from datetime import date, datetime
from pydantic import BaseModel, Field, field_validator

class Candidate(BaseModel):
    number: str
    series: str | None = None
    rank: int = Field(default=1, ge=1)

class PredictionCreate(BaseModel):
    draw_key: str
    target_draw_date: date
    model_name: str
    model_version: str
    training_cutoff: datetime
    dataset_sha256: str = Field(min_length=64,max_length=64)
    parameters: dict = Field(default_factory=dict)
    candidates: list[Candidate] = Field(min_length=1,max_length=20)

class PredictionScore(BaseModel):
    prediction_run_id: str
