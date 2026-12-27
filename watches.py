# =============================================================================
# watches.py — Full CRUD Logic (Create, Read, Update, Delete) for Price Watches
# Called by: api.py (/watches routes) | Uses: models.PriceWatch + Supabase Postgres
# =============================================================================
from fastapi import Depends, FastAPI, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from models import PriceWatch

# Pydantic schema for POST /watches (creating a new tracked route)
class WatchCreate(BaseModel):
    origin: str
    destination: str
    max_price: int

# Pydantic schema for PATCH /watches/{watch_id} (updating target max price)
class WatchUpdate(BaseModel):
    max_price: int

# READ: Returns every saved PriceWatch row from Supabase as a list
def get_watch(db: Session ):
    return db.query(PriceWatch).all()

# CREATE: Normalizes airport codes to uppercase, inserts a new PriceWatch into Postgres,
# and returns the saved row (including its new Postgres `id`).
def create_watch(watch: WatchCreate, db: Session):
    new_watch = PriceWatch(origin=watch.origin.strip().upper(),destination=watch.destination.strip().upper(), max_price=watch.max_price)
    db.add(new_watch)
    db.commit()
    db.refresh(new_watch)
    return new_watch

# UPDATE: Finds one PriceWatch by ID (raises 404 if missing), updates its max_price,
# commits the change to Postgres, and returns the updated row.
def update_watch(watch_id: int, update: WatchUpdate, db: Session):
    row = db.query(PriceWatch).filter(PriceWatch.id == watch_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="watch not found")
    row.max_price = update.max_price
    db.commit()
    db.refresh(row)
    return row

# DELETE: Finds one PriceWatch by ID (raises 404 if missing), removes it from Postgres,
# and returns confirmation with the deleted ID.
def delete_watch(watch_id: int, db: Session):
    row =db.query(PriceWatch).filter(PriceWatch.id == watch_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="watch not found")
    db.delete(row)
    db.commit()
    return {"deleted_id": watch_id}