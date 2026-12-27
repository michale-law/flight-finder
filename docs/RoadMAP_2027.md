# Michale's 2027 Engineering, AI & Revenue Roadmap

> **Created:** Dec 25, 2026 | **Updated:** Dec 25, 2026 (synced with all 15 enrolled Udemy courses & verified syllabi)  
> **Companion Doc:** `DEV_MILESTONES.md` (carries full tech stack + strict No-Direct-Coding / Scaffolded Active Learning rules).  
> **Udemy Transcript Workflow:** Verified — Udemy's player **Transcript** sidebar is readable lesson-by-lesson ahead of time across *100 Days of Code* and all *Ed Donner* courses. Before any coding session, pull the target lecture transcript and map its concepts directly onto Michale's **FastAPI + Next.js + PostgreSQL** stack.

---

## 1. Hard Calendar Anchor & North Stars

- **Hard Deadline:** **Captains Career Course (CCC) starts August 8, 2027** → **32 weeks (~7.5 months)** of prime pre-CCC build runway (Jan 1 – Aug 7, 2027).
- **Execution Rule:** **Skip all low-ROI tutorial filler & duplicate courses.** Hardcode core Python, FastAPI, Next.js, database, auth, Stripe, and AI fundamentals through Phases 1–2 (strictly following the `DEV_MILESTONES.md` coaching rules), then unlock full AI-assisted coding speed in Phase 3.
- **North Star #1 — Army AI Workflow Edge:**
  - Master RAG, structured outputs, context engineering, agentic workflows, and local/open-source models so every skill transfers 1-to-1 onto authorized Army AI platforms (NIPRGPT / CamoGPT / Ask Sage / offline models).
  - **Strict OPSEC Rule:** Zero CUI, FOUO, PII, or classified information in public commercial APIs. All personal Army builds use **100% public, unclassified doctrine** (APD PDFs).
- **North Star #2 — +$150k/yr Side Income (~$12.5k/mo):**
  - **Fastest cashflow path (Q2–Q3 2027):** Productized AI automations (n8n, ElevenLabs/Twilio voice agents, RAG, custom FastAPI/Next.js internal tools) for cash-rich SMBs (trades/HVAC, law firms, clinics, logistics, real estate).
    - *Math:* **3–4 retainers @ $3k–$4k/mo** OR **2 custom builds/mo @ $6k–$7.5k**.
  - **Scalable path (Q3–Q4 2027+):** Turn the most-requested client workflow into a niche Micro-SaaS (**125–250 users @ $50–$100/mo**).
  - **Compliance Note:** Clear outside employment / LLC formation with unit JAG/ethics advisor before taking paid clients (zero government time/equipment, zero DoD contracting conflict).
- **Long-Term Moat (Q4 2027 / 2028) — Hardware & Physical AI:**
  - Fields of interest: **CAD & Additive Manufacturing (3D Printing)**, **Embedded Systems & Firmware** (ESP32, Arduino, Raspberry Pi), **Mechatronics & Robotics** (ROS 2), **Unmanned Aerial Systems (UAS / UAVs / Drones — Pixhawk + ArduPilot/PX4)**, and **Physical / Embodied AI**.
  - Intentionally parked until **Q4 2027** so software + AI income ships first; FastAPI + Next.js + Python directly serve as the Ground Control Station and onboard companion-computer stack later.

---

## 2. *100 Days of Code* (Days 46 → 100) — Aligned to Your 3 Portfolio Projects

Michale is at **34% complete (Day 45 done)** and already ships **FastAPI + Next.js 16 + Tailwind + Render + Vercel**. We cut ~75% of legacy Flask/GUI/bot filler and funnel the exact high-ROI days straight into **3 cohesive, connected portfolio projects**:

### The 3 Phase-1 Portfolio Projects (How Everything Flows Together)

| # | Portfolio Project | Mapped *100 Days* Syllabus | Core Stack & Skills Locked In | Feeds Directly Into... |
| :-: | :--- | :--- | :--- | :--- |
| **P1** | **API Project** *(Custom REST API + Next.js Frontend — e.g. upgraded Flight Finder / Custom API Hub)* | **Days 63–64** (SQLAlchemy DB), **Days 66–67** (RESTful API Routing), **Day 96** (Custom API-Based Website), *(opt. Day 46 Spotify OAuth, Day 48 Selenium/Playwright)* | **FastAPI** full CRUD (`GET/POST/PUT/DELETE`), **SQLAlchemy + PostgreSQL (Supabase)** (replacing `members.json`), Pydantic schemas, OpenAPI docs, Next.js App Router fetch/mutate | Gives you the exact backend/DB pattern for **P3 (Store API)** and **Phase 2 RAG/Agent backends** |
| **P2** | **Data Project** *(Interactive Data Analysis Pipeline + Web Dashboard)* | **Day 72** (Pandas — *4/10 done*), **Day 74** (Aggregate/Merge), **Day 77** (NumPy Arrays), **Day 81** (House Prices) or **Day 99/100** (Space Race / US Dataset) | **Pandas** CSV/Excel ingestion, cleaning, groupby/merge, **NumPy** arrays/vectors, serving cleaned insights via a FastAPI endpoint into a Next.js page | Directly prepares you for **AI Core Track Weeks 5–6** (embeddings, datasets, vector math, RAG evals) |
| **P3** | **Online Store + Its Own Store API** *(Flagship Full-Stack Capstone)* | **Day 97** (Online Shop) + **Days 63–64** (Postgres DB) + **Day 66** (Own REST API) + **Days 68–69** (Auth & Users) + **Stripe Checkout & Webhooks** | **Store API (FastAPI + Postgres):** `/products`, `/cart`, `/orders`, `/auth` (hashed passwords + JWT/sessions), `/checkout` & verified Stripe webhooks. **Storefront (Next.js + Tailwind):** catalog, cart, login, checkout! | Literally the **SaaS blueprint** for every paid client portal & Micro-SaaS in Phases 3–4 (auth + DB + billing + API!) |

### Exact *100 Days of Code* Keep vs. Skip List (Verified Against Syllabus)
- **KEEP (Hardcode in FastAPI + Next.js + PostgreSQL — Target: Jan 2027 / 4 Weeks):**
  - [ ] *(Optional 1–2 day rep)* **Day 46:** Spotify Musical Time Machine (`BeautifulSoup` + `spotipy` OAuth with `http://127.0.0.1:8888/callback` → `/music` page).
  - [x] **Day 48 (DONE — Dec 27, 2026!):** Browser Automation with Playwright (`browser_bot.py` JS scraping + pagination to JSON + `test_my_site.py` E2E form/click automation).
  - [x] **Days 63–64 (DONE — Dec 26, 2026!):** Relational Databases (`SQLAlchemy` → live **PostgreSQL on Supabase** in `database.py` + `models.py`).
  - [x] **Days 66–67 & Day 96 (DONE — Dec 26, 2026!):** Full RESTful API design (`GET/POST/PATCH/DELETE` `/watches` + Postgres Flight Club) → **Portfolio Project #1 (API Project)** complete!
  - [ ] **Days 68–69:** Authentication & Security (password hashing, JWT/sessions, user-scoped DB tables).
  - [ ] **Days 72, 74, 77 + Day 81 or 99/100:** Pandas & NumPy → **Portfolio Project #2 (Data Project)**.
  - [ ] **Day 97 + Stripe:** Online Shop + its own Store API → **Portfolio Project #3 (Flagship Store + Store API)**.
- **SKIP COMPLETELY:**
  - **Days 47, 49–53:** Amazon price tracker, gym/Tinder/X/Instagram Selenium bots, Zillow data-entry bot (fragile anti-bot walls; low ROI).
  - **Days 54–62, 65:** Flask, Jinja2 templating, WTForms, Bootstrap, legacy web design (already superseded by Next.js 16 + Tailwind).
  - **Days 70–71:** Intro Git & Flask deploy (already shipping via GitHub → Render + Vercel).
  - **Days 73, 75–76, 78–80:** Heavy Matplotlib/Seaborn/Plotly charting & t-tests (learn on demand later).
  - **Days 82–95, 98:** Morse code, Tic Tac Toe, Tkinter desktop GUIs, Breakout/Space Invaders games, Dino bot, duplicate Todo/Cafe web apps.

---

## 3. Complete 15-Course Udemy Master Plan (Zero Tutorial Hell)

### A. Primary AI Engineering Track — Ed Donner / Ligency (6 Courses)

| Order | Course (`Progress`) | Phase | Go Deep (Exact Weeks) | Skim / Skip |
| :---: | :--- | :---: | :--- | :--- |
| **1** | **AI Engineer Core Track** *(1%)* | **Phase 2** | **W1** (Ollama local LLMs, OpenAI API, streaming JSON), **W2** (Multi-model APIs, Tool Calling w/ DB), **W4** (Benchmarks & evals), **W5** (**Mastering RAG, Advanced RAG without LangChain, MRR/nDCG & LLM-as-a-Judge evals** → builds Army Doctrine RAG!), **W8** (Pydantic structured outputs, Autonomous multi-agent system) | **Skim W3** (take HuggingFace/Whisper/local models; skip Diffusion/FLUX). **Skim W6–W7** (understand LoRA/QLoRA conceptually; skip 800K-row A100 price training to save ~2 weeks). |
| **2** | **AI Engineer Agentic Track** *(0%)* | **Phase 2** | **W1** (Agent patterns, LLM-as-a-Judge, tool-calling loop), **W2** (OpenAI Agents SDK, `asyncio`, Tracing, Handoffs, Guardrails), **W4** (LangGraph State/Nodes/Checkpointing/Human-in-the-Loop + Playwright MCP + `SKILL.md` Deep Agents), **W6** (**Custom FastMCP servers + Qdrant Agentic RAG MCP + FastAPI/React Trading Floor capstone!**) | **Skim W3** (CrewAI concepts only). **Skim W5** (Multi-framework survey overview only — standardize on OpenAI Agents SDK + LangGraph + Pydantic AI). |
| **3** | **AI Coder: Claude Code & Coding Agents** *(0%)* | **Phase 3** | **ALL 3 Weeks!** W1 (Context Engineering, `agents.md`, Antigravity/Cursor/Codex), W2 (Claude Code CLI, MCP servers, `SKILL.md`, Jira-to-PR FastAPI+Next.js Legal SaaS), W3 (Sub-agents, Agent Teams, Hooks, Custom Plugins, Claude Agent SDK) | None — highest leverage multiplier once Phase 1–2 fundamentals are locked in! |
| **4** | **AI Builder: n8n & Voice Agents** *(17%)* | **Phase 3** | **ALL 3 Weeks!** W1 (Webhooks, OAuth2, Gmail/Sheets/Slack/Telegram), **W2** (**ElevenLabs + Twilio Phone Voice AI + Supabase Vector RAG** — direct SMB cashflow!), **W3** (Self-hosted Docker n8n, Firecrawl, n8n MCP, **Multi-Agent Sales/CRM + Google Calendar Booking**) | None — directly funds North Star #2 (+$150k/yr SMB retainers). |
| **5** | **AI Engineer Production Track** *(0%)* | **Phase 3** | **W1** (Next.js + FastAPI streaming SaaS, Auth & Billing, Docker, Cost Monitoring), **W4** (**CloudWatch & Langfuse observability, Prod LLM-as-a-Judge, Guardrails & Prompt Injection defense**) | **Cherry-pick W2** (GitHub Actions CI/CD + S3 concepts; skip Terraform until needed). **Skip W3** (Azure + GCP multi-cloud duplication). |
| **6** | **AI Leader** *(0%)* | **Anytime** | Audio / commute only (17 short lectures — great for pitching SMB ROI & framing Army AI adoption) | Zero coding desk hours spent here. |

### B. Strategic Cherry-Picks & Parked Courses (Your Other 8 Enrolled Courses)

| Course (`Progress`) | Role in Roadmap | Exact Sections to Cherry-Pick (Skip the Rest!) |
| :--- | :---: | :--- |
| **Next.js & React - The Complete Guide** — Max Schwarzmüller *(14%)* | **Phase 1–2 On-Demand Reference** | **ONLY Sections 3–9 (App Router Track):** Essentials, Routing/Rendering, Data Fetching, Mutating Data, Caching, Optimizations, User Auth. *Skip Sections 11–23 (legacy Pages Router).* |
| **Full stack generative & Agentic AI with python** — Hitesh & Piyush *(7%)* | **Phase 2–3 Selective Supplements** | **ONLY Sections 11–13** (`Asyncio`, MultiThreading, Pydantic), **Sec 22** (Scalable RAG w/ Async Queues), **Sec 26–27** (Short/Long/Semantic & Graph Memory), **Sec 31** (Docker CLI & Dockerfile). *Skip Python basics & duplicate LangGraph/MCP.* |
| **Ultimate Web Designer & Web Developer** — Brad Hussey *(13%)* | **Phase 1–3 UI Design Only** | **ONLY Sections 2–3:** *Visual Design* & *Designing Websites/Graphics/Interfaces with Figma* (feeds directly into your Figma → AI Tailwind CSS workflow!). *Skip PHP, MySQL, WordPress, jQuery, Bootstrap.* |
| **The Complete Digital Marketing Guide** *(1%)* | **Phase 4 Optional Reference** | Only B2B landing-page copy / outbound lead generation tips when pitching SMB clients. |
| **Complete Full-Stack Web Dev Bootcamp** *(35%)*, **Complete Gen AI w/ LangChain & HF (Krish Naik)** *(1%)*, **Affinity Designer (x2)** *(0–2%)* | **PARKED (Skip)** | Heavy overlap with *100 Days*, *Next.js*, *Ed Donner*, and *Figma*. Keep Krish Naik only as an emergency lookup for `Chat with SQL DB` or `Hybrid Search RAG`. |

---

## 4. Phase-by-Phase 2027 Execution Schedule

### Phase 1: Core Full-Stack Foundations & 3 Portfolio Projects — **Jan 2027 (Weeks 1–4)**
- Strictly follow `DEV_MILESTONES.md` **No-Direct-Coding** coaching rules for Python & React/TS logic. Use Brad Hussey Sec 2–3 (Figma) + Max's Next.js Sec 3–9 whenever needed.
- **Week 1:** PostgreSQL (Supabase) + SQLAlchemy + Full CRUD REST API → **Portfolio Project #1 (API Project)** (upgrade Flight Finder off `members.json` + custom API endpoints) + quick 2-day Day 48 Playwright/Selenium rep. *(Optional 2-day Day 46 Spotify OAuth rep first if desired.)*
- **Week 2:** Pandas & NumPy (Days 72, 74, 77) → **Portfolio Project #2 (Data Project)** (Python data pipeline + FastAPI endpoint + Next.js interactive data view).
- **Weeks 3–4:** Auth (Days 68–69) + Stripe Checkout/Webhooks + Day 97 → **Portfolio Project #3 (Online Store + Its Own Store API)** live on Render + Vercel + Supabase.
- **Exit Milestone (Feb 1):** 3 deployed portfolio projects live; officially graduate from *100 Days of Code*.

### Phase 2: Core & Agentic AI + Army Copilot — **Feb – Mar 2027 (Weeks 5–12)**
- **Weeks 5–8:** **AI Engineer Core Track** (W1, W2, W4, W5 deep + W8; skim W3/W6/W7) + supplement `Asyncio`/Pydantic/Queues from Hitesh & Piyush (Sec 11–13, 22).
- **Weeks 9–12:** **AI Engineer Agentic Track** (W1, W2, W4, W6 deep; skim W3/W5) + Memory Layer (Hitesh & Piyush Sec 26–27).
- **Capstone Build (North Star #1):** Ship an **unclassified Army Doctrine & MDMP Study RAG Copilot** (FastAPI + Next.js + Supabase `pgvector` + FastMCP tools) ingesting public APD PDFs (FM 3-0, ADP 5-0, FM 6-0, ATPs) with citations, active-recall quizzes, and OPORD/MDMP checklists for CCC prep.

### Phase 3: AI Coding Speed, n8n/Voice & Prod Ops — **Apr – May 2027 (Weeks 13–21)**
- **Weeks 13–15:** **AI Coder** (all 3 weeks — unlock Claude Code, Antigravity workflows, `SKILL.md`, sub-agents, hooks) + **Figma → AI Tailwind CSS** workflow.
- **Weeks 16–18:** Finish **AI Builder (n8n + ElevenLabs/Twilio Voice Agents + CRM)** (all 3 weeks).
- **Weeks 19–21:** **AI Engineer Production Track** (W1 + W4 deep: Docker, Langfuse observability, guardrails, prompt-injection defense; GitHub Actions CI/CD from W2).
- **Exit Milestone:** **2–3 demoable SMB ROI prototypes** (AI Voice/SMS Receptionist + Calendar Booking, Document-to-CRM Extractor, Custom Client Portal) + clean Figma-designed landing page + begin outreach.

### Phase 4: Pre-CCC Revenue Push — **Jun – Jul 2027 (Weeks 22–31)**
- **Zero new courses — 100% shipping, outreach, and client delivery.**
- Clear ethics/JAG outside-employment check, land **first 1–3 paying SMB clients** (target $3k–$8k/mo pre-CCC run rate), document repeatable delivery templates, and stabilize hosting/monitoring before the Aug 8 move.

### Phase 5: CCC Mode + Hardware On-Ramp — **Aug 8 – Dec 2027**
- **Aug 8:** Start **CCC** — leverage authorized/unclassified AI workflows to crush academics while running lightweight retainers or turning your top client workflow into a Micro-SaaS (~5–8 hrs/week).
- **Q4 Hardware On-Ramp (Nights/Weekends):**
  1. **CAD & 3D Printing:** Onshape or Fusion 360 + entry 3D printer (e.g., Bambu Lab A1 Mini) *(Antigravity's **CAD and Simulation** plugin is already installed)*.
  2. **Embedded Bridge:** ESP32 (MicroPython) or Raspberry Pi reading sensors/driving motors → custom **FastAPI + Next.js** telemetry dashboard.
  3. **UAS / Robotics Starter:** Programmable Python drone or ArduPilot/PX4 + Raspberry Pi companion computer bridge.

---

## 5. Immediate Handoff for Active Coding Chat

- **Current Position:** **Sprints `S1` & `S2` COMPLETE (Dec 27, 2026!)** — Supabase PostgreSQL CRUD + Figma UI + Playwright Browser Automation done!
- **Next Recommended Sprint:** **Sprint `S3` — Portfolio Project #2 (Data Project: Pandas + NumPy pipeline + FastAPI analytics endpoint + Next.js interactive dashboard)** (`Days 72, 74, 77` + `Day 81` or `99/100`). *(Quick cloud note: add `DATABASE_URL` to Render → Environment so live Vercel API connects to Supabase!)*
- **Udemy Transcript Protocol:** Whenever starting a new Udemy module/day, use the browser to read the lecture's **Transcript** sidebar ahead of time (zero video downloads), extract the core engineering concepts, and translate them directly into **FastAPI + Next.js + PostgreSQL** exercises.
- **Coaching Reminder:** Keep **Strict No-Direct-Coding** for Python and React/TS logic (3 beats: *What it is → Short unrelated example → Michale's turn* + Pushback Pact for typos/bugs). Tailwind CSS styling, explanatory comments, and git/deploy commands remain approved for direct generation.
