# Lost & Found System

A full-stack web application for reporting, tracking, and claiming lost items. Built to replace manual paper-based processes with a fast, searchable digital system.

![Status](https://img.shields.io/badge/status-active-brightgreen)
![Stack](https://img.shields.io/badge/stack-React%20%7C%20Node.js%20%7C%20PostgreSQL-blue)

## Features

- **Report lost items** with category, location, and contact details
- **Browse all items** in a responsive card grid
- **Claim items** and update their status in real time
- **Search & filter** by category or status *(Phase 2)*
- **User authentication** *(Phase 3)*
- **Image upload** *(Phase 3)*

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6 |
| Backend | Node.js, Express |
| Database | PostgreSQL |
| HTTP Client | Axios |
| Deployment | Railway |

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL running locally

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Fill in your DATABASE_URL in .env
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

App runs at `http://localhost:3000` — backend at `http://localhost:5000`.

## Database Schema

```sql
CREATE TABLE items (
  id              SERIAL PRIMARY KEY,
  title           VARCHAR(255) NOT NULL,
  description     TEXT,
  category        VARCHAR(100),
  location_found  VARCHAR(255),
  status          VARCHAR(50) DEFAULT 'lost',
  reporter_name   VARCHAR(255),
  reporter_email  VARCHAR(255),
  created_at      TIMESTAMP DEFAULT NOW(),
  updated_at      TIMESTAMP DEFAULT NOW()
);
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/items` | Get all items |
| GET | `/api/items/:id` | Get item by ID |
| POST | `/api/items` | Report a new lost item |
| PATCH | `/api/items/:id/claim` | Mark item as claimed |
| DELETE | `/api/items/:id` | Delete an item |

## Project Structure

```
lost-and-found/
├── backend/
│   ├── db/index.js        # DB connection + schema setup
│   ├── routes/items.js    # All item endpoints
│   └── server.js          # Express entry point
└── frontend/
    └── src/
        ├── api.js          # API service layer
        ├── components/     # Reusable components
        └── pages/          # Route-level pages
```

## Roadmap

- [x] Phase 1 — Core CRUD (report, view, claim)
- [ ] Phase 2 — Search, filter, status management
- [ ] Phase 3 — User auth + image upload

## Author

Ahmed Elkassas — [LinkedIn](https://www.linkedin.com/in/ahmedelkassas228)
