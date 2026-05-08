# UrbanMind Vision

> AI infrastructure planning simulator for growing cities.

**Hackathon:** Build Your Vision  
**Team:** LeSingh1

---

## What Is UrbanMind Vision?

UrbanMind Vision is an AI-powered infrastructure planning simulator that helps cities, developers, and communities **visualize future growth, detect infrastructure gaps, and compare before and after city outcomes** — in minutes, not months.

Cities are growing faster than their infrastructure can keep up. Traditional planning studies take 18–36 months and cost millions before a single shovel breaks ground. UrbanMind Vision lets planners test scenarios on a live map with AI-recommended interventions, real before/after metrics, and a full planning report — all in one demo session.

---

## Core Demo Flow

The demo uses **Fremon** — a fictional mid-size US city of 420,000 residents projected to grow 35% over 10 years with 5 critical infrastructure gaps.

| Step | Action | Result |
|------|--------|--------|
| 1 | **Analyze Infrastructure Gaps** | AI detects 5 gaps: clinic, transit, park, school, housing |
| 2 | **Apply AI Plan** | Copilot recommends South Emergency Gap Clinic as top priority; map updates with coverage rings |
| 3 | **Compare Results** | City Health improves from 61 → 82; before/after metrics appear |
| 4 | **Generate Planning Report** | Full 9-section report: executive summary, growth forecast, gaps, AI plan, metrics, cost, residents served, assumptions, next steps |

---

## Key Features

- **Live Map** — MapLibre GL map with infrastructure landmark overlays for Fremon
- **AI Copilot** — Claude-powered explanations for each infrastructure decision
- **Startup Dashboard** — City Health, Residents Served, Service Gaps Fixed, Estimated Plan Cost, 15-Minute City Score
- **Vision Summary Panel** — One-sentence plain-English summary of the AI plan outcome
- **Before & After Metrics** — Side-by-side comparison across 6 key city health indicators
- **Planning Report Modal** — 9-section product-quality deliverable, exportable

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Vite |
| UI | Tailwind CSS, Framer Motion, Lucide Icons |
| Map | MapLibre GL (OpenFreeMap tiles) |
| State | Zustand |
| AI | Claude (Anthropic SDK) |
| Charts | D3.js |
| Backend (optional) | FastAPI, Python 3.11 |

---

## Setup Instructions

### Quick Start (Frontend Only)

```bash
cd frontend
npm install
cp .env.example .env          # add VITE_MAPBOX_TOKEN or VITE_MAP_STYLE_URL
npm run dev
```

The app runs at `http://localhost:5173`. Fremon is auto-selected as the demo city. No backend required for the demo flow.

### With Backend

```bash
# Terminal 1 — backend
cd backend
pip install -r requirements.txt
cp ../.env.example ../.env
uvicorn main:app --reload --port 8000

# Terminal 2 — frontend
cd frontend
npm install
npm run dev
```

### Docker (Full Stack)

```bash
cp .env.example .env
docker-compose up --build
```

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_MAPBOX_TOKEN` | Mapbox token for satellite imagery thumbnails (optional) |
| `VITE_MAP_STYLE_URL` | Custom MapLibre style URL (defaults to OpenFreeMap liberty) |
| `VITE_API_URL` | Backend API base URL (defaults to `/api`, falls back to offline mode) |

---

## Demo City: Fremon

| Property | Value |
|----------|-------|
| Population | 420,000 |
| Projected growth | +35% over 10 years |
| City Health (before) | 61/100 |
| City Health (after AI plan) | 82/100 |
| Residents newly served | 74,000 |
| Estimated plan cost | $137M |
| Service gaps fixed | 5 |

**Fremon's 5 Infrastructure Gaps:**
1. 🏥 South Emergency Gap Clinic — Critical · $28M
2. 🚌 East Transit Bus Extension — High · $19M
3. 🌳 West Community Park — High · $11M
4. 🏫 North District School — Medium · $34M
5. 🏘️ Mid-City Affordable Housing — Medium · $45M

---

## Who Uses UrbanMind Vision?

- City planning teams
- Real estate developers
- School districts
- Transit agencies
- Community organizations

---

## Submission Summary

UrbanMind Vision demonstrates how AI can compress the infrastructure planning cycle from years to minutes. The demo shows a complete end-to-end planning session: gap detection → AI recommendation → map visualization → metric comparison → planning report export. The Vision Summary panel gives judges a single-sentence plain-English outcome of the AI's work.

**Build Your Vision Hackathon 2025**
