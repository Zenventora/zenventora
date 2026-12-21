from sqlalchemy import create_engine
from .config import settings

_engine=None

def get_engine():
    global _engine
    if not settings.database_url:
        return None
    if _engine is None:
        _engine=create_engine(settings.database_url,pool_pre_ping=True,pool_size=3,max_overflow=5)
    return _engine
