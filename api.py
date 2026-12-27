# =============================================================================
# api.py — Central FastAPI Router (The Bridge Between Next.js & All Python Modules)
# Run locally: python -m uvicorn api:app --reload
# Deployed on Render: uvicorn api:app --host 0.0.0.0 --port $PORT
# =============================================================================
from fastapi import FastAPI,HTTPException,Depends
from fastapi.middleware.cors import CORSMiddleware
import Flight_Serch as fs
import members as m
import NotifcationManager as NM
import Scrape as sc
from sqlalchemy.orm import Session
from database import get_db
from Flight_Deal import Flight_Finder
import watches as w

# Initialize FastAPI application and reusable service objects
app = FastAPI()
notifier = NM. MemberFlightNotifier()
Scraper =sc.HotelScrapper()

# CORS allows your Next.js frontend (localhost:3000 & Vercel) to call this API from a browser
app.add_middleware(CORSMiddleware, allow_origins=["*"],allow_headers=["*"],allow_methods=["*"])

# ROUTE 1 (Flights + Auto Email Alert):
# Fetches or loads cached flights -> picks cheapest deal -> emails Postgres members if <= $400
@app.get('/search-flights')
def search_flights(origin: str, destination: str, outbound_date: str, return_date: str, db: Session = Depends(get_db)):
    cache_file=fs.get_or_fetch_flights(
        origin.strip().upper(),
        destination.strip().upper(),
        outbound_date.strip(),
        return_date.strip(), )
    flights=Flight_Finder(cache_file)
    Best_Flight =flights.find_flight()
    notifier.MemberGather(Best_Flight,db)
    return Best_Flight

# ROUTE 2 (Flight Club Signup -> Supabase "members" table):
# Receives MemberSignUP JSON from Next.js and saves the subscriber to Postgres
@app.post("/members/signup")
def signup_route(member: m.MemberSignUP, db: Session = Depends(get_db)):
    return m.join_flight_club(member,db)

# ROUTE 3 (Airport Hotels Web Scraper -> Scrape.py):
# Scrapes Wikivoyage Sleep listings for the given IATA airport code and returns JSON
@app.get("/hotels")
def hotel_finder(airport:str):
    return Scraper.Find_hotel(airport)

# ROUTES 4–7 (Full REST CRUD for Price Watchlist -> Supabase "Price_watches" table):
# GET = Read all watches | POST = Create watch | PATCH = Update max_price | DELETE = Remove watch
@app.get('/watches')
def watches(db: Session = Depends(get_db)):
    return w.get_watch(db)

@app.post("/watches", status_code=201)
def create_watch(watch: w.WatchCreate, db: Session = Depends(get_db)):
    return w.create_watch(watch,db)

@app.patch("/watches/{watch_id}")
def update_watch(watch_id: int, update: w.WatchUpdate, db: Session = Depends(get_db)):
    return w.update_watch(watch_id,update, db)

@app.delete("/watches/{watch_id}")
def delete_watch(watch_id: int, db: Session = Depends(get_db)):
     return w.delete_watch(watch_id,db)

def root():
    return {"message": "Hello World"}
