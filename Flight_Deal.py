# =============================================================================
# Flight_Deal.py — JSON Flight Parser & Cheapest Deal Extractor
# Called by: api.py (GET /search-flights) using the cache file from Flight_Serch.py
# =============================================================================
import json

class Flight_Finder():
    # Loads the raw Google Flights JSON file from disk into memory
    def __init__(self, Flight_file):
        with open( Flight_file,'r') as json_file:
            self. Flight_file=json.load(json_file)
            self.best_flight=None

    # Combines "bestFlights" and "otherFlights", scans every option for the lowest "price",
    # and returns a clean flat dictionary ready for FastAPI JSON & email alerts.
    def find_flight(self):
        self.all_flights=self. Flight_file.get("bestFlights",[])+ self. Flight_file.get("otherFlights",[])
        for flight in self.all_flights:
            if "price" in flight:
                if self.best_flight is None or flight["price"]  < self.best_flight["price"]:
                    self.best_flight=flight
        # Extract airline, flight number, and departure time from the first leg ("flights"[0])
        self.best_time = self.best_flight["flights"][0]["departureAirport"]["time"]
        self.best_flightNUM = self.best_flight["flights"][0]["flightNumber"]
        self.best_flightName = self.best_flight["flights"][0]["airline"]
        return {
            "Flight Name": self.best_flightName,
            "Flight Number": self.best_flightNUM,
            "Flight Time": self.best_time,
            "Price":self.best_flight["price"],
        }

        print(F"The best Flight is {self.best_flightName}{self.best_flightNUM}that cost {self.best_flight['price']}it leaves at {self.best_time}")

