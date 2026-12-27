# =============================================================================
# Flight_Serch.py — External Flight API Client + Local JSON Cache
# Called by: api.py (GET /search-flights) -> hands cache file path to Flight_Deal.py
# =============================================================================
import json
import os
import requests
from dotenv import load_dotenv

load_dotenv()
my_secret = os.getenv("HASDATA_API_KEY")

# Checks if this exact route/date search was already cached locally to save API credits.
# If uncached, calls HasData's Google Flights API, saves the JSON response, and returns the filename.
def get_or_fetch_flights(origin:str,destination:str,outbound_date:str,return_date:str,):
    cache_file=f"cache_{origin}_{destination}_{outbound_date}_{return_date}.json"
    if not os.path.exists(cache_file):
        print("calling live API...")
        url = "https://api.hasdata.com/scrape/google/flights"
        querystring = {
            "departureId": origin,
            "arrivalId": destination,
            "outboundDate": outbound_date,
            "returnDate": return_date
        }
        headers = {
            "Content-Type": "application/json",
            "x-api-key": my_secret
        }
        response = requests.get(url, params=querystring, headers=headers)
        print("status code:", response.status_code)
        if response.status_code != 200:
            response.raise_for_status()
            print(response.text)
        with open(cache_file,"w") as file:
            json.dump(response.json(),file,indent=4)
            print("using cached file (0 credits)!")
    return cache_file