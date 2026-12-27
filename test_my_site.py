import json

from playwright.sync_api import Playwright, sync_playwright



results=[]

with sync_playwright() as p:
    browser=p.chromium.launch(headless=False)
    page =browser.new_page()
    page.goto("https://flight-finder-three-ruby.vercel.app/hotels")

    page.locator("input").fill("MIA")

    page.locator('button[type="submit"]').click()

    page.wait_for_selector('h3',timeout=60000)

    hotels= [h.inner_text() for h in page.locator("h3").all()]
    print(hotels)

    browser.close()