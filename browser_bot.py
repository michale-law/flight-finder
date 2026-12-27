import json


from playwright.sync_api import sync_playwright

results = []

with sync_playwright() as p:
    browser = p.chromium.launch(headless=False)
    page = browser.new_page()
    page.goto("https://quotes.toscrape.com/js/")

    for _ in range(2):
        page.wait_for_selector(".quote")
        name = page.locator(".quote").all()

    for quote in name :
        text = quote.locator(".text").inner_text()
        author= quote.locator('.author').inner_text()
        results.append({"quote":text,"author":author})

        next_btn = page.locator("li.next a")

        if next_btn.count() > 0:
            next_btn.click()

        page.wait_for_load_state("networkidle")

    browser.close()

    with open("results.json", "w") as f:
        json.dump(results, f,indent=2)


print(len(results),results[0])