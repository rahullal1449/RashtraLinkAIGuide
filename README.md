# RashtraLink AI Guide — Your Intelligent Guide to India

[![Node.js Version](https://img.shields.io/badge/Node.js-18%2B-green.svg)](https://nodejs.org/)
[![React Version](https://img.shields.io/badge/React-18-blue.svg)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8.svg)](https://tailwindcss.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47a248.svg)](https://www.mongodb.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**RashtraLink AI Guide** is a modern, full-stack, production-grade educational discovery platform exploring the cultural, historical, geographical, and tourism heritage of India.

Designed as an evolution of a foundational college concept into an advanced final-year engineering capstone and professional software portfolio, RashtraLink delivers **100% database-grounded coverage across all 28 Indian States and all 8 Union Territories**.

---

## 🌟 Key Features

### 🇮🇳 Complete National & State Encyclopedic Coverage
- **All 36 Official Territories**: Dedicated, database-driven profiles for all 28 States and 8 Union Territories.
- **Deep Multidimensional Profiles**: 10 distinct tabs per state (Overview, Geography & Maps, History & Timeline, Culture & Arts, Festivals, Food & Cuisine, Tourism & Landmarks, Personalities, Economy & Industry, Sources & Citations).
- **Accurate State Emblems**: Authentic photographic visual mapping for official State Animals, Birds, Flowers, and Trees across all 36 entities.
- **21-Slide High-Definition Carousels**: 21-slide looping imagery on the national home portal and individual 21-slide carousels on each state profile.
- **India National Compendium**: Preamble, 14 national emblems and symbols, constitutional facts, and governance overview.

### 🌟 5 Marquee Standout Features
1. 🗺️ **Interactive "Geo-Guesser: India Edition" Game** (`/geo-guesser`): 15-second live countdown, 5-round gamified session with landmark clues and state outlines, map pin-drop, distance score calculation, confetti, and rank badges.
2. 🏛️ **UNESCO World Heritage Virtual Explorer** (`/unesco-heritage`): Complete catalog of India's 43 official UNESCO World Heritage Sites with 3D card grid, timeline view, comparison matrix table, and architectural period filters.
3. ⏳ **Interactive Timeline of Indian History** (`/history-timeline`): Horizontal draggable year slider across 4 major epochs (Ancient, Medieval, Modern, Independent India) with synchronized state milestones.
4. 🌐 **Multi-lingual UI & Web Speech Audio Guide** (`/states/:slug`, `/learning`): One-click `[EN | हिन्दी]` toggle with native browser Web Speech API audio narration for facts, state profiles, and revision notes.
5. 🧳 **AI Smart Itinerary Planner with Budget Optimizer** (`/trip-planner`): Customizable duration (1-14 days), budget tiers (*Backpacker*, *Mid-Range*, *Luxury*), travel style filters, day-by-day morning/afternoon/evening schedules, and exportable printable view.

### 🗺️ Interactive Maps & Exploration
- **Interactive SVG India Map**: Custom clickable SVG map with instant hover tooltips and direct navigation to all 36 States and UTs.
- **Leaflet Geospatial Map**: Accurate boundary centroids and interactive landmark markers for all 36 entities.
- **State Comparison Matrix** (`/compare`): Compare 2 to 4 states side-by-side on population, area, literacy rate, forest cover, and GDP with normalized visual bars and presets.
- **Thematic Topic Hubs**: Curated hubs for Culture, Food, History, Geography, Wildlife, and Heritage.

### 🤖 Grounded AI India Assistant (RAG Pipeline)
- **Retrieval-Augmented Generation**: Multi-turn conversational assistant grounded strictly in curated territorial facts with source citations.
- **Deep City-Level Resolution**: Detailed context on tier-1, tier-2, and historical cities across all states (e.g. Panchkula in Haryana, Hampi in Karnataka, Varanasi, etc.).
- **Zero-Cost Offline Resiliency**: Seamless fallback to grounded offline factual synthesizer if external AI keys are omitted.

### 🎓 Interactive Student Learning Hub
- **Secure Quiz Engine**: Multi-category timed quizzes with **server-calculated grading** (correct answers and explanations are never exposed to the client prior to submission).
- **Active-Recall Flashcards**: 5 curated decks across History, Geography, Capitals, UNESCO, and Culture with 3D card flip and audio pronunciation.
- **Performance Analytics**: History log tracking user quiz scores, percentages, and downloadable markdown factsheets.

### 🛡️ Admin CMS & Fact Moderation
- **Governance Dashboard**: Live territory coverage meter (36/36 100% gauge) and content counts.
- **Community Corrections Queue**: User-submitted corrections undergo review with Approve/Reject actions and audit trail logging.
- **Strict Server-Side RBAC**: Protected by JWT authentication and role-based access control.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, Vite, Tailwind CSS, React Router v6, Leaflet, React-Leaflet, Lucide React, Canvas Confetti |
| **Backend** | Node.js (ESM), Express.js, Mongoose ORM, Zod Schema Validation, Helmet, Express Rate Limit, Cookie Parser |
| **Database** | MongoDB Atlas (Hosted Cloud) / In-Memory MongoDB for automated testing |
| **Testing** | Vitest, Supertest, React Testing Library, JSDOM |
| **Deployment** | Vercel (Frontend SPA), Render (Backend API), MongoDB Atlas |

---

## 📂 Project Structure

```
RashtraLinkAIGuide/
├── client/                     # Frontend React + Vite application
│   ├── public/                 # Static assets & brand logo
│   ├── src/
│   │   ├── components/         # Reusable UI (Header, Footer, Map, StateCard, etc.)
│   │   ├── contexts/           # AuthContext & ThemeContext
│   │   ├── pages/              # 26 feature pages
│   │   ├── services/           # API fetch client
│   │   └── test/               # Frontend Vitest test suite
│   ├── index.html
│   └── vite.config.js
├── server/                     # Backend Express.js REST API
│   ├── src/
│   │   ├── config/             # Environment & Database connections
│   │   ├── controllers/        # Business logic controllers
│   │   ├── data/               # Seed datasets for all 36 States/UTs, destinations, etc.
│   │   ├── middleware/         # Auth RBAC, Rate limiter, Error handler
│   │   ├── models/             # Mongoose database schemas
│   │   ├── routes/             # REST endpoints
│   │   ├── services/           # AI RAG service & offline synthesizer
│   │   └── validators/         # Zod request validators
│   └── test/                   # Backend Vitest + Supertest integration tests
├── docs/                       # Architecture, database schema, API, & AI docs
├── vercel.json                 # Vercel SPA routing configuration
├── render.yaml                 # Render backend service configuration
└── package.json                # Root npm workspaces configuration
```

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- A running MongoDB instance (local or MongoDB Atlas connection URI)

### 2. Installation
Clone the repository and install dependencies for both client and server:

```bash
git clone https://github.com/CyberrahulStack1449/RashtraLinkAIGuide.git
cd RashtraLinkAIGuide
npm install
```

### 3. Environment Configuration
Create a `.env` file in `server/` (or copy from `server/.env.example`):

```bash
cp server/.env.example server/.env
```

Key environment variables:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/rashtralink
JWT_SECRET=super_secret_development_key_change_in_production
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173

# Optional: AI Provider Keys (System defaults to offline factual synthesizer if omitted)
GEMINI_API_KEY=
OPENAI_API_KEY=

# Seed Admin Credentials
ADMIN_NAME=Chief Curator
ADMIN_EMAIL=admin@rashtralink.edu.in
ADMIN_PASSWORD=AdminPassword123!
```

### 4. Seed Database (All 36 States & UTs)
Populate your database with the initial dataset:

```bash
npm run seed
```

### 5. Run the Application
Launch both backend and frontend development servers concurrently:

```bash
npm run dev
```

- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:5000/api](http://localhost:5000/api)
- **Health Check**: [http://localhost:5000/api/health](http://localhost:5000/api/health)

---

## 🧪 Automated Testing

RashtraLink includes comprehensive automated test suites:

```bash
# Run server integration tests (Supertest + Vitest)
npm run test:server

# Run frontend component tests (React Testing Library + Vitest)
npm run test:client

# Run full test suite across all workspaces
npm test
```

### Build Verification
```bash
# Build frontend production bundle
npm run build --workspace=client
```

---

## 📖 Detailed Documentation

- [System Architecture](docs/architecture.md)
- [Database Schema & Entity Relations](docs/database-schema.md)
- [REST API Reference](docs/api-documentation.md)
- [AI Architecture & RAG Pipeline](docs/ai-architecture.md)
- [Deployment Guide (Vercel & Render)](docs/deployment.md)
- [Testing Strategy & Coverage](docs/testing.md)

---

## 📜 Ethical Attribution & Content Standards

1. **No Fabricated Statistics**: All demographic, geographic, and economic figures reflect official census publications and government ministry portals.
2. **Transparent Community Moderation**: User-submitted corrections undergo review prior to inclusion in the public database.
3. **Respectful Cultural Representation**: Cultural traditions, languages, and regional communities are presented with neutrality and academic rigor.

---

## ⚖️ License

Distributed under the MIT License. See `LICENSE` for more information.
