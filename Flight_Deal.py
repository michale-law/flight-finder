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
import json
class Flight_Finder():
    def __init__(self, Flight_file):
        with open( Flight_file,'r') as json_file:
            self. Flight_file=json.load(json_file)
            self.best_flight=None

    def find_flight(self):
        self.all_flights=self. Flight_file.get("bestFlights",[])+ self. Flight_file.get("otherFlights",[])
        for flight in self.all_flights:
            if "price" in flight:
                if self.best_flight is None or flight["price"]  < self.best_flight["price"]:
                    self.best_flight=flight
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

