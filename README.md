# Uber Web App Demo

A side-project demo that reproduces core parts of the Uber web experience for learning and portfolio use. The goal is to implement a modern, production-like front-end and a minimal backend to explore the techniques Uber uses (maps, real-time updates, routing, ride flow, and UX patterns) in a final-year-project style deliverable.

## Project Goals

- Recreate the primary web user flows from the Uber web app: searching a destination, requesting a ride, showing available drivers, and live trip tracking.
- Learn and demonstrate technologies commonly used for high-quality web apps: React, TypeScript, Next.js, map integrations, real-time data, and backend APIs.
- Produce a clear demo and write-up suitable for a portfolio or final project presentation.

## Key Features (Suggested)

- Map-centered pickup/dropoff selection (Mapbox / Google Maps / OpenStreetMap)
- Route preview and ETA estimates
- List of available drivers (simulated) and driver selection
- Request ride flow with confirmation UI
- Simulated trip progress with real-time updates (WebSockets or WebRTC)
- Simple user auth (email or OAuth mock) and profile page
- Admin/demo panel to spawn drivers and trips for presentation

## Suggested Tech Stack

- Frontend: Next.js + React + TypeScript
- Styling: Tailwind CSS (or Chakra/Material UI for components)
- Maps: Mapbox GL JS or Google Maps JavaScript API
- Real-time: Socket.IO or WebSocket API
- Backend: Node.js + Express (or Next.js API routes) with a simple in-memory store for demo; optionally Supabase/Firebase for hosted POC
- Data store: PostgreSQL for persistence (optional) or SQLite for local demo
- Dev tooling: Docker for environment parity, ESLint, Prettier, Husky for husky pre-commit hooks

## Architecture Overview

- Client (Next.js): map UI, ride flow, local state, and calls to backend APIs.
- API server: endpoints for searching drivers, creating trips, and syncing status.
- Real-time channel: sockets to push driver locations and trip updates to clients.
- Demo engine: a small service (or admin page) to simulate drivers moving along routes.

## Getting Started (Local Development)

1. Clone the repo and install dependencies

```bash
git clone https://github.com/henrylai0627/uber-web-app-demo.git
cd uber-web-app-demo
npm install
# or: pnpm install / yarn
```

1. Create environment vars

Create `.env.local` with keys used by your chosen map provider and any local secrets. Example:

```
NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_token_here
```

1. Run development server

```bash
npm run dev
# or: pnpm dev / yarn dev
```

1. (Optional) Start a demo backend

If a backend service exists in `./server` or `./api`, start it with:

```bash
cd server
npm run dev
```

And open <http://localhost:3000>

## Project Roadmap / Milestones

1. Scaffold Next.js app with TypeScript and Tailwind
2. Integrate map component, center on user location
3. Implement pickup/dropoff selection and route preview
4. Simulate drivers and show on the map
5. Build ride request flow + basic backend endpoints
6. Add real-time trip progress with sockets
7. Polish UI, add animations and accessibility improvements
8. Prepare demo script, screenshots, and short video

## UI / UX Notes

- Keep the map as the primary focus; expose controls for pickup/dropoff and ride options.
- Use micro-interactions for confirmations and loading states.
- Design responsive views—desktop should show side panels, mobile should use a bottom sheet pattern.

## Data & APIs

- Map provider: Mapbox (recommended for simplicity) or Google Maps.
- Directions/route: Mapbox Directions API or Google Directions API for real routes.
- Geocoding: provider geocoding API or Nominatim for OSM.

For a pure demo, driver positions and ETAs can be simulated locally without calling paid APIs.

## Learning Outcomes / Deliverables

- Working web demo that demonstrates ride request and live tracking
- Written report or README explaining architecture and choices
- Short demo video (2–5 minutes) showcasing flows and key code highlights

## Contribution & Next Steps

If you'd like, I can:

- Scaffold the Next.js + TypeScript project and install recommended dependencies
- Add a basic Mapbox map component and a simple simulated-driver service
- Implement the initial ride-request UI and API endpoints

Tell me which of the above you'd like me to implement next and I'll scaffold the code.

## License

This project is intended for learning and demo use. Choose a license that fits (MIT recommended for demos).

## Techniques Inspired by Uber (summary)

This project is inspired by production techniques used at large ride-hailing platforms (like Uber). Below is a concise summary of key techniques and how this demo could implement simplified versions for learning.

- **Geospatial Indexing (H3):** Uber uses H3 — a hexagonal hierarchical index — to partition the world into compact cells. Hexagons simplify neighbor/distance math and enable efficient local search.
  - Project implementation: use `h3-js` (or `h3` bindings) to map driver and rider coordinates to H3 cells for fast local queries and simulated surge zones.

- **Backend Architecture (Go + Node.js):** High-throughput services often use Go for CPU-heavy work and Node.js as a BFF for UI-facing logic.
  - Project implementation: build the BFF/API in Node.js (Next.js API routes or Express) and optionally prototype a small Go service for simulated matching or route optimization.

- **State Management & Consistent Hashing (Ringpop-like):** Keeping driver state in-memory and routing a given Driver_ID to the same node reduces DB load.
  - Project implementation: simulate routing with a simple consistent-hashing library or an in-memory map for sticky-driver state during demos.

- **Sharding & Storage:** Geo-sharding by city or H3 cell isolates hot data and scales horizontally; write-heavy logs use Cassandra-like stores.
  - Project implementation: shard simulated data by city or H3 cell in your demo backend; use SQLite/Postgres locally and separate simulated logs into files or a lightweight queue.

- **Batch Matching & TSP for Pools:** Matching is done in batches to optimize global ETA; pooled rides require TSP-like sequence optimization under constraints.
  - Project implementation: implement a basic batch-matching routine that waits a few seconds to collect requests, then applies a greedy or Hungarian algorithm for matching. For pooling, demonstrate a simple route ordering heuristic (not full TSP) to show trade-offs.

- **Real-time Loop (WebSockets / MQTT):** Rider apps maintain persistent channels for driver location updates; drivers may use lightweight protocols like MQTT.
  - Project implementation: add Socket.IO or WebSocket support to push simulated driver positions and trip updates to rider clients in real time.

- **Routing & Directions:** Use provider directions APIs (Mapbox/Google) for realistic routes and ETA calculations.
  - Project implementation: call the Directions API in the backend or mock routes for a pure offline demo.

## How this fits the demo

- The demo can selectively implement the above pieces to keep scope manageable. Recommended minimal subset:
  - Map + route preview (Mapbox)
  - H3-based local filtering of simulated drivers
  - Node.js BFF with WebSocket real-time updates
  - Simple batch-matching engine and simulated driver movement

- Optional advanced additions (if you want more depth): Go microservice for matching, consistent-hashing demo, persistent sharded storage, and a small ML-style matching evaluation script.

If you want, I can scaffold the minimal subset now (Next.js + TypeScript, Mapbox, `h3-js`, simple in-memory matching, and Socket.IO). Which parts should I start with?
