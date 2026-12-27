# Flight Finder — Code Family Tree & Architecture Guide

> **Review Guide for Michale:** Every file you wrote, what it owns, and exactly how a button click in Next.js travels through FastAPI into Supabase PostgreSQL, Gmail, HasData, and Wikivoyage!

---

## 1. The Full-Stack Family Tree (Visual Map)

```mermaid
flowchart TD
    subgraph FRONTEND["Next.js 16 Frontend (Vercel / localhost:3000)"]
        LAYOUT["app/layout.tsx<br/>Shared Navbar (Flights · Hotels · Watchlist · Flight Club)<br/>+ Shared Footer"]
        P1["app/page.tsx ('/')<br/>handleSearch() & joinClub()"]
        P2["app/hotels/page.tsx ('/hotels')<br/>handleSearch() + .map()"]
        P3["app/watches/page.tsx ('/watches')<br/>useEffect loadwatchs(), addwatch(),<br/>updateWatch(), deleteWatch()"]
        LAYOUT --> P1
        LAYOUT --> P2
        LAYOUT --> P3
    end

    subgraph API["FastAPI Backend Router (Render / 127.0.0.1:8000)"]
        APIPY["api.py<br/>CORS Middleware + Depends(get_db)"]
    end

    subgraph SERVICES["Python Service Modules"]
        FS["Flight_Serch.py<br/>get_or_fetch_flights()"]
        FD["Flight_Deal.py<br/>Flight_Finder.find_flight()"]
        NM["NotifcationManager.py<br/>MemberFlightNotifier.MemberGather()<br/>& send_email()"]
        MEM["members.py<br/>MemberSignUP + join_flight_club()"]
        WAT["watches.py<br/>WatchCreate, WatchUpdate<br/>get/create/update/delete_watch()"]
        SCR["Scrape.py<br/>HotelScrapper.Find_hotel()"]
    end

    subgraph DB["SQLAlchemy ORM Layer"]
        DBPY["database.py<br/>engine, SessionLocal, Base, get_db()"]
        MOD["models.py<br/>class Member -> 'members'<br/>class PriceWatch -> 'Price_watches'"]
        DBPY --> MOD
    end

    subgraph CLOUD["External Services & Cloud Database"]
        SUPA[("Supabase PostgreSQL<br/>(Tables: members, Price_watches)")]
        HAS["HasData Google Flights API"]
        GMAIL["Gmail SMTP_SSL (port 465)"]
        WIKI["Wikivoyage HTML Pages"]
    end

    %% Frontend -> FastAPI HTTP Bridge
    P1 -- "GET /search-flights" --> APIPY
    P1 -- "POST /members/signup" --> APIPY
    P2 -- "GET /hotels?airport=LAX" --> APIPY
    P3 -- "GET / POST / PATCH / DELETE /watches" --> APIPY

    %% FastAPI -> Python Modules
    APIPY --> FS
    FS -- "cache_*.json" --> FD
    APIPY --> FD
    APIPY --> NM
    APIPY --> MEM
    APIPY --> WAT
    APIPY --> SCR
    APIPY -- "Depends(get_db)" --> DBPY

    %% Python Modules -> DB & External APIs
    FS --> HAS
    SCR --> WIKI
    NM --> GMAIL
    NM -- "SELECT * FROM members" --> MOD
    MEM -- "INSERT INTO members" --> MOD
    WAT -- "SELECT/INSERT/UPDATE/DELETE" --> MOD
    MOD <--> SUPA
```

---

## 2. File-by-File Ownership Cheat Sheet

### Frontend (`flight-finder-web/app/`)
| File | Route | What It Does | API Calls Made |
| :--- | :---: | :--- | :--- |
| `layout.tsx` | All pages | Pins the obsidian-navy navbar (`<Link>` buttons) and footer around `{children}` | None |
| `page.tsx` | `/` | Flight Search form + JetBlue deal card + Join Flight Club signup form | `GET /search-flights`, `POST /members/signup` |
| `hotels/page.tsx` | `/hotels` | Airport Hotels search + clickable Supported Airports + scraped hotel list | `GET /hotels?airport=...` |
| `watches/page.tsx` | `/watches` | Auto-loads saved watches (`useEffect`), creates watches, lowers target price (`-$25`), deletes watches | `GET /watches`, `POST /watches`, `PATCH /watches/{id}`, `DELETE /watches/{id}` |

### Backend (Repo Root — Deployed on Render)
| File | Role | Key Classes & Functions | Talks To |
| :--- | :--- | :--- | :--- |
| `api.py` | **Traffic Controller** | Routes all HTTP requests, enables CORS, injects `db: Session = Depends(get_db)` | Every module below |
| `database.py` | **DB Bridge** | `engine`, `SessionLocal`, `Base`, `get_db()` | Supabase PostgreSQL (`DATABASE_URL`) |
| `models.py` | **DB Blueprints** | `Member` (`members` table) & `PriceWatch` (`Price_watches` table) | `database.py` → Supabase |
| `Flight_Serch.py` | **Flight Fetcher** | `get_or_fetch_flights()` — caches searches locally to save API credits | HasData Google Flights API |
| `Flight_Deal.py` | **Flight Parser** | `Flight_Finder.find_flight()` — scans all flight legs and picks lowest price | Local `cache_*.json` |
| `members.py` | **Club Signups** | `MemberSignUP` (Pydantic) + `join_flight_club(member, db)` | `models.Member` → Supabase |
| `NotifcationManager.py` | **Email Alerter** | `MemberFlightNotifier.MemberGather()` & `send_email()` (fires if `Price <= $400`) | `models.Member` → Gmail `SMTP_SSL` |
| `watches.py` | **Full CRUD** | `WatchCreate`, `WatchUpdate`, `get_watch`, `create_watch`, `update_watch`, `delete_watch` | `models.PriceWatch` → Supabase |
| `Scrape.py` | **Web Scraper** | `HotelScrapper.Find_hotel(airport)` — BeautifulSoup + regex `$` extraction | `en.wikivoyage.org` |

---

## 3. Trace Every User Action End-to-End (Study Walkthrough)

1. **Click "Search flights" on `/`:**
   `app/page.tsx` → `GET /search-flights` (`api.py`) → `Flight_Serch.py` (cache or HasData API) → `Flight_Deal.py` (finds cheapest `$307` JetBlue) → `NotifcationManager.py` (queries `Member` rows from Supabase Postgres → emails everyone via Gmail if `<= $400`) → returns JSON to `page.tsx` → `setResult(data)` renders the deal card!
2. **Click "Join Flight Club" on `/`:**
   `app/page.tsx` → `POST /members/signup` (`api.py`) → `members.py` (checks email match + checks Supabase for duplicate email → `db.add` + `db.commit` + `db.refresh`) → returns `{"message", "id"}` → green welcome banner appears!
3. **Click "Search for hotels" on `/hotels`:**
   `app/hotels/page.tsx` → `GET /hotels?airport=LAX` (`api.py`) → `Scrape.py` (maps `LAX → El_Segundo`, scrapes `section[aria-labelledby="Sleep"] .vcard` with BeautifulSoup, finds `$75` cheapest hotel) → returns JSON → `.map()` renders hotel cards!
4. **Open `/watches`, click "Add Watch", "-$25", or "Delete":**
   `app/watches/page.tsx` → `GET / POST / PATCH / DELETE /watches` (`api.py` with `Depends(get_db)`) → `watches.py` → `models.PriceWatch` → **Supabase PostgreSQL** → `loadwatchs()` re-fetches the live list so the UI stays 100% synced with the cloud database!
