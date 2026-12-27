s# Michale's Software Dev Milestones & Handoff (Dec 2026)

> **Purpose:** Context handoff for starting a new chat to plan Michale's **2027 Software Development Roadmap** (and for carrying forward his coaching rules and progress).

---

## 1. Developer Profile & Schedule Context
- **Name / GitHub:** Michale (`michale-law`)
- **Background:** Army Officer (LT preparing for Captains Career Course / CCC), building consistent daily coding habits alongside military duties.
- **Current Course Track:** *100 Days of Code (Python)* — currently at **Day 45 → Day 46** (actively upgrading course scripts into a real, live, multi-page full-stack web application so he learns Python backend + modern web frontend simultaneously).
- **Primary Project Folder:** `C:\Users\michale\PycharmProjects\Flight Finder`
- **GitHub Repo:** `https://github.com/michale-law/flight-finder`
- **Live Cloud URLs:**
  - **Frontend (Vercel):** `https://flight-finder-three-ruby.vercel.app`
  - **Backend API (Render):** `https://flight-finder-wq2e.onrender.com` (`/docs` for Swagger UI)

---

## 2. Coaching Rules & Learning Style (Carry Into New Chats!)
- **Learning Style:** Scaffolded Active Learning (tight "reinforcement learning" loop — small reps, immediate feedback, occasional zero-hint recall checks).
- **Strict No-Direct-Coding Rule for Logic:** Do **not** write Python or React/TS logic directly for Michale. Teach in 3 concise beats (**What it is → Short unrelated example → Your turn**), review line-by-line, and apply the **Pushback Pact** (give hints/questions for bugs/typos he can spot himself; explain genuinely new concepts clearly).
- **Explicitly Approved Exceptions:**
  1. Pure **Tailwind CSS / UI layout styling** (Michale plans to design visually in Figma/Canva/sketches and let AI generate the CSS).
  2. Plain-English explanatory comments when requested.
  3. Git/shell/deploy commands when requested.
- **Known Focus Area:** Slowing down to catch small typos (`Tab` autocomplete, reading the last line of tracebacks first) — concepts click quickly once typos are out of the way.

---

## 3. Milestones Achieved (4-Day Sprint: Dec 21–25, 2026)

### Python & Backend Engineering
- **OOP Refactoring (Days 16–17 warmup):** Refactored procedural Coffee Machine into OOP `CoffeeMachine` class; built a multi-file OOP Quiz Game with shuffled non-repeating questions.
- **External APIs & Caching (Day 39):** Integrated HasData Google Flights API (`Flight_Serch.py`) with local JSON file caching (`cache_*.json`) to save API credits and nested JSON parsing (`Flight_Deal.py`) to extract cheapest flights.
- **FastAPI REST Backend & Validation (Day 40):** Built `api.py` with CORS middleware, `GET /search-flights`, `POST /members/signup` (using Pydantic `MemberSignUP` + `HTTPException` in `members.py`), and `GET /hotels`.
- **Automated Email Alerts:** Built `NotifcationManager.py` using `smtplib.SMTP_SSL` (Gmail App Password stored safely in `.env`) to email Flight Club members automatically whenever a flight is `<= $400`. Verified live from Render to real Gmail inbox.
- **Web Scraping (Day 45 — BeautifulSoup4):** Learned browser DevTools HTML inspection, CSS descendant & attribute selectors (`section[aria-labelledby="Sleep"] .vcard`, `.listing-name a`, `.listing-address`), regex price extraction (`re.search`), and built OOP `HotelScrapper` (`Scrape.py`) scraping real airport hotels from Wikivoyage.
- **Cloud PostgreSQL + SQLAlchemy + Full REST CRUD (Sprint S1 — Dec 26, 2026):** Connected FastAPI to **Supabase PostgreSQL** (Session pooler) using `SQLAlchemy 2.0` + `psycopg[binary]` (`database.py`, `models.py` with `Member` & `PriceWatch` tables, `Depends(get_db)`), migrated Flight Club & email alerts off ephemeral `members.json` onto permanent Postgres, and built full REST CRUD (`GET / POST / PATCH / DELETE /watches` in `watches.py` + `api.py`).
- **Browser Automation (Sprint S2 — Dec 27, 2026):** Installed **Playwright + Chromium**, scraped JS-rendered multi-page data (`quotes.toscrape.com/js/`) with pagination into structured JSON (`browser_bot.py`), and built live E2E form-filling & button-clicking automation (`test_my_site.py`).

### Frontend Engineering & Cloud Deployment
- **Multi-Page Next.js 16 + React + TypeScript + Tailwind CSS App (Figma Redesign):**
  - Designed 3-screen obsidian-navy & mint-teal UI in **Figma** and translated into production Tailwind CSS across all pages.
  - Page 1 (`/` — `app/page.tsx`): Flight Search form + Flight Club signup form calling FastAPI via `fetch()` + `useState`.
  - Page 2 (`/hotels` — `app/hotels/page.tsx`): Airport hotel search form + clickable Supported Airports rendering live scraped hotel lists with `.map()`.
  - Page 3 (`/watches` — `app/watches/page.tsx`): Full CRUD Price Watchlist using `useEffect` auto-load + `POST`/`PATCH`/`DELETE` live against Supabase Postgres.
  - Shared Layout (`app/layout.tsx`): Persistent `<Link>` navigation bar (**Flights · Hotels · Watchlist · Flight Club**) + footer.
- **Git, Security Hygiene & CI/CD:** Configured `.gitignore` (protecting `.env`, `.venv`, caches), pushed clean commits to GitHub, deployed backend to **Render** and frontend to **Vercel** with environment variables (`NEXT_PUBLIC_API_URL`) and automatic redeploys on `git push`.

---

## 4. Current Tech Stack
- **Backend:** Python 3.15, FastAPI, Uvicorn, Pydantic, Requests, BeautifulSoup4, `smtplib`, `python-dotenv`
- **Frontend:** Next.js 16 (App Router), React, TypeScript, Tailwind CSS
- **Tooling & Cloud:** PyCharm, Git/GitHub, Render, Vercel, Chrome/Opera DevTools

---

## 5. Next Immediate Step & 2027 Roadmap
- **Finalized 2027 Roadmap:** Saved in `ROADMAP_2027.md` (anchored to **Aug 8, 2027 CCC**, ruthless *100 Days of Code* "Core 5" cut, Ed Donner AI course order, Army AI + $150k/yr monetization plan, and Q4 Hardware/UAS on-ramp).
- **Immediate Next Sprint (Phase 1, Sprint 1):** Migrate `members.json` on Render to **PostgreSQL (Supabase) + SQLAlchemy** (or optional 2-day Day 46 Spotify OAuth `/music` rep first if desired).
