

import requests
from bs4 import BeautifulSoup
import re

class HotelScrapper:
    def __init__(self):


        self.AIRPORT_PAGES = {
            "LAX": "El_Segundo",
            "JFK": "New_York_City/Queens",
            "MIA": "Miami",
            "LAS": "Las_Vegas",
            "DEN": "Denver",
        }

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
        cards = soup.select('section[aria-labelledby="Sleep"] .vcard')
        hotels = []
        for card in cards:
            name_tag = card.select_one(' .listing-name')
            name =name_tag.get_text(strip=True)  if name_tag else None
            name_address = card.select_one(' .listing-address')
            address = name_address.get_text(strip=True) if name_address else None
            link_tag = card.select_one(' .listing-name a')
            url = link_tag.get('href') if link_tag else None
            match = re.search(r"\$(\d+)", card.get_text(strip=True))
            price = int(match.group(1)) if match else None

            hotels.append({
                "name": name,
                "address": address,
                "price": price,
                "url": url,

            })
        priced_hotels= [H for H in hotels if H["price"]is not None ]
        cheapest = min(priced_hotels, key=lambda H: H["price"])if priced_hotels else None
        return {
            "airport": airport.upper(),
            "cheapest_hotel": cheapest,
            "hotels": hotels
        }
if __name__ == "__main__":
    scraper = HotelScrapper()
    print(scraper.Find_hotel("LAX"))