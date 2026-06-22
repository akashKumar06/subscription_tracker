# Subscription Tracker & Renewal Dashboard

A personal finance dashboard that aggregates recurring SaaS and streaming
subscriptions, tracks renewal dates, and monitors monthly cash-flow burn.
All business logic, calculations, and validations run server-side; the
frontend handles presentation and user interaction only.

## Features

- Add subscriptions: name, cost, billing cycle (monthly/yearly), next renewal date
- **Total Monthly Burn Rate** — yearly costs normalized to a monthly figure
- **Upcoming Renewals** count — subscriptions renewing within 7 days
- **"Renewing Soon"** amber badge on rows due within 7 days
- **Active/Paused toggle** — pausing greys the row and excludes its cost
  from the burn rate (live savings simulation) without deleting the record

## Tech Stack

- Backend: Node.js, Express, MongoDB (Mongoose), Zod
- Frontend: React (Vite)
- Database: MongoDB Atlas

## Architecture

Layered backend with a strict separation of concerns:

```
route → validation middleware → controller → service → model
```

- **Models** store only raw, persisted facts — no derived values.
- **Services** hold all business logic as pure, testable functions:
  - `costEngine` — normalizes any billing cycle to a monthly rate
  - `dateCalculator` — days-until-renewal + renewing-soon flag
  - `subscriptionService` — orchestrates model + logic, shapes responses
- **Controllers** handle HTTP only.
- Derived values (`monthlyCost`, `daysRemaining`, `isRenewingSoon`) are
  computed on every read, never stored — `daysRemaining` changes daily.

Money is stored as `Decimal128` to avoid floating-point errors.

## Project Structure

```
backend/src/
  config/      db connection
  models/      Mongoose schema
  services/    cost engine, date calculator, orchestration + tests
  validators/  Zod schemas
  middleware/  validation, error handling
  controllers/ HTTP handlers
  routes/      route definitions
  server.js
frontend/src/
  api/         API client
  components/  EntryForm, MetricsRow, MetricCard,
               SubscriptionTable, SubscriptionRow, ToggleSwitch
  utils/       formatters
  App.jsx
```

## Getting Started

Prerequisites: Node.js 18+, a MongoDB Atlas connection string.

Backend:

```
cd backend
npm install
cp .env.example .env   # fill in MONGODB_URI
npm run dev
```

Frontend:

```
cd frontend
npm install
npm run dev
```

The frontend proxies `/api` to the backend on port 5000.

Tests:

```
cd backend
node --test src/services/logic.test.js
```

## API

| Method | Endpoint                        | Description                                   |
| ------ | ------------------------------- | --------------------------------------------- |
| GET    | `/api/dashboard`                | Subscriptions (with derived fields) + metrics |
| POST   | `/api/subscriptions`            | Create a subscription                         |
| PATCH  | `/api/subscriptions/:id/status` | Set active / paused                           |

## Key Design Decisions

- **Server-side computation** — burn rate, day-counting, and the
  renewing-soon flag are all computed on the server; the frontend only
  formats and renders.
- **Metrics use active subscriptions only** — paused subs are excluded
  from both the burn rate and the alert count since they won't be billed.
- **Optimistic UI with rollback** — toggling greys the row instantly for
  responsiveness, while the burn rate stays authoritative (reconciled from
  the server); failed requests roll back.
- **Injectable current date** — the date calculator takes the current date
  as a parameter, keeping logic deterministic and unit-testable.
