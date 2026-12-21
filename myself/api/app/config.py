from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    app_name: str = "Myself"
    app_env: str = "development"
    database_url: str | None = None
    api_key: str | None = None
    default_timezone: str = "Asia/Kolkata"
    min_train_draws: int = 60
    backtest_holdout_draws: int = 30
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

settings = Settings()
