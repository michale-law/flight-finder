

# =============================================================================
# Scrape.py — Live BeautifulSoup4 Airport Hotel Scraper (Wikivoyage)
# Called by: api.py (GET /hotels?airport=LAX) -> displayed on Next.js /hotels page
# =============================================================================
import requests
from bs4 import BeautifulSoup
import re

class HotelScrapper:
    # Maps 3-letter airport IATA codes to their closest Wikivoyage travel guide slug
    def __init__(self):
        self.AIRPORT_PAGES = {
            "LAX": "El_Segundo",
            "JFK": "New_York_City/Queens",
            "MIA": "Miami",
            "LAS": "Las_Vegas",
            "DEN": "Denver",
        }

    # Downloads the destination's Wikivoyage page, parses ONLY the "Sleep" section's .vcard
    # hotel listings with BeautifulSoup, extracts prices via regex, and identifies the cheapest hotel.
    def Find_hotel(self ,airport:str):
        headers = {"User-Agent": "FlightFinderApp"}
        page = self.AIRPORT_PAGES.get(airport.upper(), airport)
        response = requests.get(
            f"https://en.wikivoyage.org/wiki/{page}",
            headers=headers
        )
        response.raise_for_status()
        print(response.status_code)
        soup = BeautifulSoup(response.text, "html.parser")
        # CSS selector: grab every .vcard listing INSIDE the <section aria-labelledby="Sleep">
        cards = soup.select('section[aria-labelledby="Sleep"] .vcard')
        hotels = []
        for card in cards:
            name_tag = card.select_one(' .listing-name')
            name =name_tag.get_text(strip=True)  if name_tag else None
            name_address = card.select_one(' .listing-address')
            address = name_address.get_text(strip=True) if name_address else None
            link_tag = card.select_one(' .listing-name a')
            url = link_tag.get('href') if link_tag else None
            # Regex extracts the first dollar amount (e.g. "$75" -> integer 75) if listed
            match = re.search(r"\$(\d+)", card.get_text(strip=True))
            price = int(match.group(1)) if match else None

            hotels.append({
                "name": name,
                "address": address,
                "price": price,
                "url": url,

            })
        # Filter to hotels that have a numeric price and find the minimum
        priced_hotels= [H for H in hotels if H["price"]is not None ]
        cheapest = min(priced_hotels, key=lambda H: H["price"])if priced_hotels else None
        return {
            "airport": airport.upper(),
            "cheapest_hotel": cheapest,
            "hotels": hotels
        }

# Standalone local test (does NOT run when imported by api.py)
if __name__ == "__main__":
    scraper = HotelScrapper()
    print(scraper.Find_hotel("LAX"))