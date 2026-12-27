# =============================================================================
# models.py — SQLAlchemy Database Table Blueprints (1 Class = 1 Postgres Table)
# Used by: members.py, NotifcationManager.py, and watches.py
# =============================================================================
from sqlalchemy import String, Integer
from sqlalchemy.orm import Mapped, mapped_column
from database import Base

# Table 1: "members" — Stores Flight Club subscribers permanently in Supabase
class Member(Base):
    __tablename__ = "members"
    id: Mapped[int]=mapped_column(Integer, primary_key=True, index=True)  # Auto-increment row ID
    username: Mapped[str]=mapped_column(String, nullable=False)            # Member display name
    email: Mapped[str]=mapped_column(String, unique=True, nullable=False)  # Unique email (blocks duplicates)
    password: Mapped[str]=mapped_column(String, nullable=False)            # Password (hashing upgraded in Sprint S4)

# Table 2: "Price_watches" — Stores target routes & max budgets for Full CRUD (/watches)
class PriceWatch(Base):
    __tablename__ = "Price_watches"
    id: Mapped[int]=mapped_column(Integer, primary_key=True, index=True)  # Auto-increment watch ID
    origin: Mapped[str]=mapped_column(String, nullable=False)              # Departure IATA code (e.g. JFK)
    destination: Mapped[str]=mapped_column(String, nullable=False)         # Arrival IATA code (e.g. LAX)
    max_price: Mapped[int]=mapped_column(Integer, nullable=False)          # Max target fare in USD

# Running `python models.py` directly creates any missing tables in Supabase
if __name__ == "__main__":
    from database import engine
    Base.metadata.create_all(engine)
    print("Tables created in Supabase!")