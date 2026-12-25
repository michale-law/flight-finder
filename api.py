 #5a. Install `fastapi` and `uvicorn`.
#   5b. Create a `GET /search-flights` endpoint that takes origin,
#       destination, outbound_date, return_date, calls your Phase 1
#       classes, and returns the cleanest JSON (best flight + top deals).
#   5c. Enable CORS middleware so Next.js (localhost:3000) can call it.
#   -> Tip: FastAPI Official Tutorial (first 15 mins covers everything!)
from fastapi import FastAPI,HTTPException
from fastapi.middleware.cors import CORSMiddleware
import Flight_Serch as fs
import members as m
import NotifcationManager as NM
import Scrape as sc

from Flight_Deal import Flight_Finder

app = FastAPI()

notifier = NM. MemberFlightNotifier()
Scraper =sc.HotelScrapper()
app.add_middleware(CORSMiddleware, allow_origins=["*"],allow_headers=["*"],allow_methods=["*"])

@app.get('/search-flights')
def search_flights(origin:str,destination:str,outbound_date:str,return_date:str):
    cache_file=fs.get_or_fetch_flights(
        origin.strip().upper(),
        destination.strip().upper(),
        outbound_date.strip(),
        return_date.strip(), )
    flights=Flight_Finder(cache_file)
    Best_Flight =flights.find_flight()
    notifier.MemberGather(Best_Flight)
    return Best_Flight
# can i do  @ app.post members/signup here as well to then call the post or do i just call the app from here and it will work?
@app.post("/members/signup")
def signup_route(member:m.MemberSignUP):
    return m.join_flight_club(member)
def root():
    return {"message": "Hello World"}
@app.get("/hotels")
def hotel_finder(airport:str):
    return Scraper.Find_hotel(airport)
