# So im gonna write out the step i think i need to do your job is to take those steps and break them down into smaller micro steps and give me a tip on how to solve each part whether it be a doc or a youtube video if i get stuck i will call you

# for a flight tracker the app needs to do 3 things 1 is be able prompt the user for what flight they want to take
# then we the algorithm will then make a call to google Flights api
# the api will store it as a JSON or google sheets s
#then pull the best one

# after we do this we will then create a website using next.js the game plan is to have this website up and running by 080012252026 lets go

# ============================================================
# FLIGHT TRACKER — MICRO-STEP GAME PLAN (Deadline: 12/25 08:00)
# ============================================================
#
# PHASE 1: PYTHON FLIGHT ENGINE (Today)
#
#
from datetime import datetime
import json
import os

import requests
from dotenv import load_dotenv
username= input("Hello user welcoeme to the flight finder. What is your name  ?")
departure_port=input(f"{username} what airport are you flying from").strip().upper()
departure_date= input(f"{username} what date are you flying from ?Type yyyy-mm-dd.").strip().upper()
datetime.strptime(departure_date,"%Y-%m-%d")
return_port= input(f"{username} what returning airport are you flying to").strip().upper()
return_date= input(f"{username} what date are you flying back?Type yyyy-mm-dd.").strip().upper()
datetime.strptime(return_date,"%Y-%m-%d")
load_dotenv()
my_secret= os.getenv("HASDATA_API_KEY")
url = "https://api.hasdata.com/scrape/google/flights"
querystring = {"departureId":departure_port,"arrivalId":return_port,"outboundDate":departure_date,"returnDate":return_date}
headers = {
    "Content-Type": "application/json",
    "x-api-key": my_secret
}
response = requests.get(url,params=querystring,headers=headers)
print("status code:",response.status_code)
if response.status_code !=200:
    response.raise_for_status()
    print(response.text)
data = response.json()

# Step 3 — Save the Response to JSON (Save API Credits!)
with open("Flight_data.json", "w") as json_file:
    json.dump(data,json_file,indent=4)
#   3a. Dump the raw API response to `flights_raw.json` with
#       `json.dump(data, f, indent=4)` right after your first live call.
#   3b. Open `flights_raw.json` in PyCharm to inspect the exact keys
#       (e.g. `bestFlights` / `otherFlights`, `price`, `flights`, `airline`).
#   3c. While building Step 4, load from `flights_raw.json` locally so
#       you can test 50 times without burning HasData credits!
#   -> Tip: Python `json` docs (same pattern from Micro-Project 1!).
#
# Step 4 — Extract & Pick the Best (Cheapest) Flight
#   4a. Create a `FlightDeal` class (or dict) storing key fields:
#       price, airline, departure_time, arrival_time, duration, stops.
#   4b. Loop through the flights list in the JSON, compare prices to
#       find the lowest price (or sort with `min(..., key=...)`).
#   4c. Print a clean summary of the cheapest flight AND save it to
#       `best_flight.json`.
#   4d. Refactor into clean classes (`FlightSearch`, `FlightParser`)
#       so Phase 2 can import and call them directly!
#   -> Tip: Look up Python `min()` with a `key=` function.
#
# PHASE 2: NEXT.JS WEBSITE (Tonight / Tomorrow -> Live by 12/25 08:00!)
#
# Step 5 — Expose Your Python Engine as a Local API (FastAPI)
#   5a. Install `fastapi` and `uvicorn`.
#   5b. Create a `GET /search-flights` endpoint that takes origin,
#       destination, outbound_date, return_date, calls your Phase 1
#       classes, and returns the cleanest JSON (best flight + top deals).
#   5c. Enable CORS middleware so Next.js (localhost:3000) can call it.
#   -> Tip: FastAPI Official Tutorial (first 15 mins covers everything!).
#
# Step 6 — Build the Next.js Frontend
#   6a. Run `npx create-next-app@latest flight-finder-web`.
#   6b. Build a clean search form (Origin, Destination, Dates, Submit).
#   6c. On submit, `fetch()` your FastAPI endpoint (or a Next.js Route
#       Handler in `app/api/flights/route.ts`!) and show loading/error states.
#   6d. Render the cheapest flight highlighted at the top + deal cards below.
#   -> Tip: Next.js App Router docs (`nextjs.org/docs`) + Tailwind CSS.
#
# Step 7 — Ship It Live!
#   7a. Put secrets in platform Environment Variables (never commit `.env`).
#   7b. Deploy Next.js on Vercel (Note: if you move the HasData API call
#       into a Next.js Route Handler, you only have 1 app to deploy!).
# ============================================================