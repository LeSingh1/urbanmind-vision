# UrbanMind Vision

AI infrastructure planning simulator for growing cities. Pick a real city, choose a planning scenario, and watch a reinforcement-learning agent expand it over the next 50 years — placing housing, roads, services, utilities, parks, and resilience infrastructure year by year while a Claude-powered narrative layer explains every decision.

Built for the **AI Autonomous Smart City Hackathon 2026**. Canonical base for the [UrbanMind series](https://github.com/LeSingh1?tab=repositories&q=urbanmind).

![Stack](https://img.shields.io/badge/stack-React%20%7C%20FastAPI%20%7C%20Claude-blue) ![Map](https://img.shields.io/badge/maps-Mapbox%20GL-green) ![License](https://img.shields.io/badge/license-MIT-lightgrey)

---

## Why this exists

City planners need a faster way to compare urban futures. UrbanMind makes 50-year expansion plans *explorable*: change the scenario (growth-first, equity-first, climate-resilient, historic, balanced) and the simulation reruns end-to-end — map, metrics, charts, timeline, AI decision history, exported PDF — in one tight loop.

The deliverable is a tool a planner can put in front of a city council in five minutes.

## What's inside

- **Nine real cities** — New York, Los Angeles, Tokyo, Lagos, London, São Paulo, Singapore, Dubai, Mumbai. All with real basemaps, zoning constraints, and terrain.
- **Year-by-year WebSocket playback** — Simulation frames stream from a Redis-backed RQ worker; the frontend renders each frame as Mapbox layers + live D3 analytics.
- **Five planning scenarios** — Balanced, Max Growth, Climate Resilient, Equity Focused, Historic. Each weights the RL agent's reward function differently.
- **Six live dashboard charts** — Population timeline, mobility radar, emissions trajectory, green-space curve, infrastructure scatter, service-coverage heat.
- **AI decision tooltips** — Hover any placement; Claude explains the tradeoff in plain language and surfaces the rejected alternatives.
- **Split-screen scenario comparison** — Two simulations, same starting state, diverging futures.
- **Procedural sandbox** — Generate a brand-new coastal / mountain / inland city from terrain seeds and run the same agent on it.
- **PDF report export** — ReportLab pipeline produces a planner-grade summary with the full timeline, every metric chart, and the AI's reasoning log.
- **Accessibility baked in** — Keyboard navigation, ARIA labels, color-blind-friendly secondary cues.

## Architecture

```
┌──────────────────────┐         ┌─────────────────────┐
│  React + TypeScript  │ ◀──WS──▶│   FastAPI backend   │
│  Vite · Zustand      │  HTTP   │   /cities /sim /ai  │
│  Mapbox · D3 · R3F   │ ◀──────▶│   /export /health   │
└──────────────────────┘         └──────────┬──────────┘
        ▲                                   │
        │ frames                            ▼
        │                          ┌──────────────────┐
        │                          │   Redis + RQ     │
        │                          │   workers        │
        │                          └──────────┬───────┘
        │                                     │
        │                                     ▼
        │                          ┌──────────────────┐
        └────── narrative ─────────│   ai_engine/     │
                                   │  • PPO (SB3)     │
                                   │  • Constraint    │
                                   │    validator     │
                                   │  • Road gen      │
                                   │  • Demand model  │
                                   │  • Claude API    │
                                   └──────────────────┘
```

The simulation state machine drives the UI: `idle → analyzing → plan_ready → applying → complete`. `frontend/src/data/fremonDemo.ts` is the source of truth for scenario data — edit one file, the demo changes end-to-end.

## Quick start

### Full stack (Docker — recommended)

```bash
git clone https://github.com/LeSingh1/urbanmind-vision.git
cd urbanmind-vision
cp .env.example .env
# Set ANTHROPIC_API_KEY and MAPBOX_TOKEN in .env
docker-compose up
# → http://localhost
```

### Frontend only (no backend, uses demo data)

```bash
cd urbanmind-vision/frontend
npm install
echo "VITE_MAPBOX_TOKEN=pk.your_token_here" > .env.local
npm run dev
# → http://localhost:5173
```

### Backend only

```bash
cd urbanmind-vision/backend
pip install -r requirements.txt
alembic upgrade head
uvicorn main:app --reload --port 8000
```

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `VITE_MAPBOX_TOKEN` | yes | Frontend Mapbox tile rendering |
| `ANTHROPIC_API_KEY` | yes | Claude narrative layer (hover, summaries, reports) |
| `MAPBOX_TOKEN` | yes | Backend geospatial operations |
| `DATABASE_URL` | yes | Postgres + PostGIS connection |
| `REDIS_URL` | yes | Simulation frame queue |
| `MINIO_ENDPOINT` | optional | Object storage for exported reports |
| `SECRET_KEY` | yes | FastAPI session secret |

## Tech stack

**Frontend** — React 18 · TypeScript · Vite · Zustand · Mapbox GL · MapLibre GL · D3 · Framer Motion · Three.js / react-three-fiber

**Backend** — FastAPI · Python 3.11 · PostgreSQL + PostGIS · Redis + RQ · Alembic · WebSockets · MinIO · ReportLab

**AI / ML** — Anthropic Claude · Stable Baselines3 (PPO) · PyTorch · OSMnx · GeoPandas

**Infra** — Docker Compose · Nginx

## Project layout

```
urbanmind-vision/
├── frontend/                  React app
│   └── src/
│       ├── components/        AI · Charts · Layout · Map · Simulation · UI
│       ├── stores/            Zustand: simulationStore, cityStore, uiStore, scenarioStore
│       └── data/              fremonDemo.ts (scenario truth), staticCities.ts
├── backend/                   FastAPI app
│   ├── main.py                /cities /simulation /ai /export /health
│   ├── worker/                Redis + RQ workers, WebSocket streaming
│   └── alembic/               Migrations
├── ai_engine/                 RL agent, constraint validator, road generator, demand forecasting
├── data/                      City profiles, zoning, terrain seeds
├── nginx/                     Production reverse-proxy config
└── docker-compose.yml
```

## Key files when extending

- `frontend/src/data/fremonDemo.ts` — edit to change scenario data, gap counts, metric values, infrastructure
- `frontend/src/components/AI/AIPanel.tsx` — AI copilot flow, analysis steps, recommendation rendering
- `frontend/src/stores/simulationStore.ts` — state machine and demo logic
- `backend/main.py` — FastAPI router wiring
- `ai_engine/agent.py` — PPO agent definition + reward shaping

## Hackathon category

Smart Traffic & Mobility · Smart Energy Management · Urban Healthcare · Public Safety Infrastructure.

## License

MIT — see [LICENSE](./LICENSE).
