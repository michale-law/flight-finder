# =============================================================================
# database.py — Cloud PostgreSQL Connection Bridge (Supabase + SQLAlchemy)
# Used by: models.py (to define tables) and api.py (via Depends(get_db))
# =============================================================================
import os
from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, DeclarativeBase

# Load secret environment variables (including DATABASE_URL) from .env locally
load_dotenv()
DATABASE_URL = os.getenv("DATABASE_URL")

# Engine = main connection pool linking Python to your Supabase Postgres server
engine = create_engine(DATABASE_URL)

# SessionLocal = factory that creates a fresh DB session ("workspace") per API request
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base = parent class that every SQLAlchemy table class in models.py inherits from
class Base(DeclarativeBase):
    pass

# FastAPI dependency: opens a DB session for each request, yields it to the route,
# and guarantees db.close() runs afterward so connections never leak.
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()