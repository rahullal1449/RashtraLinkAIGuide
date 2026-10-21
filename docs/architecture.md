# RashtraLink AI Guide — System Architecture

**RashtraLink AI Guide — Your Intelligent Guide to India** is designed as a scalable, full-stack, modular web platform adhering to production software engineering standards.

---

## 1. High-Level Architecture Overview

```mermaid
graph TD
    Client["Client: React 18 + Vite SPA<br/>(Tailwind CSS, React Router, Leaflet)"]
    API["Express.js REST API Gateway<br/>(Node.js ESM, Helmet, Rate Limiters, Zod)"]
    DB[("MongoDB Atlas Database<br/>(Mongoose ORM with Indexes)")]
    AI["AI Service / RAG Engine<br/>(Context Formatter + Gemini/OpenAI/Offline Synthesizer)"]

    Client -->|HTTPS / JSON REST API| API
    API -->|Queries & Updates| DB
    API -->|Grounded RAG Context Retrieval| DB
    API -->|Prompt & Grounded Facts| AI
    AI -->|Synthesized Answers & Citations| API
```

---

## 2. Frontend Architecture (`client/`)

The frontend is built with **React 18** and **Vite**, prioritizing fast cold starts, accessible components, and responsive mobile-first views.

### Directory Structure
```
client/src/
├── components/
│   ├── common/
│   │   ├── Header.jsx           # Global header with theme toggle, nav links, auth status
│   │   ├── Footer.jsx           # Footer with official citations, links, national motto
│   │   ├── Breadcrumbs.jsx      # Hierarchical navigation trail
│   │   ├── LoadingSpinner.jsx   # Accessible loading spinner
│   │   ├── SkeletonLoader.jsx   # Card placeholder skeletons
│   │   ├── StateCard.jsx        # Reusable state card with badges & bookmarks
│   │   ├── DestinationCard.jsx  # Reusable monument card
│   │   └── BookmarkButton.jsx   # Interactive bookmark toggle with active state
│   └── map/
│       └── IndiaMap.jsx         # Leaflet interactive map with markers & popups
├── contexts/
│   ├── AuthContext.jsx          # Session state, login, register, logout, profile
│   └── ThemeContext.jsx         # Dark / light theme management with local storage
├── data/
│   └── indiaMapData.js          # GeoJSON centroids & markers for 36 territories
├── pages/                       # 26 feature pages
├── services/
│   └── api.js                   # Unified fetch API client with token auto-attach
└── test/
    ├── setup.js                 # Vitest jsdom setup & mocks
    └── components.test.jsx      # Vitest + React Testing Library tests
```

---

## 3. Backend Architecture (`server/`)

The backend is an **Express.js** RESTful server built with ES Modules, organized into clear layers:

1. **Routing Layer (`src/routes/`)**: Mounts domain endpoints (`/api/auth`, `/api/states`, `/api/destinations`, `/api/quizzes`, `/api/ai`, `/api/trip-plans`, `/api/bookmarks`, `/api/corrections`, `/api/admin`).
2. **Controller Layer (`src/controllers/`)**: Business logic and orchestrations.
3. **Data Model Layer (`src/models/`)**: Mongoose schemas with compound indexes, field validation, and references.
4. **Validation Layer (`src/validators/`)**: Zod schema validation ensuring strict payload types.
5. **Middleware Layer (`src/middleware/`)**:
   - `auth.js`: JWT token verification (`protect`), optional session identification (`optionalAuth`), and role-based access (`requireRole`).
   - `errorHandler.js`: Centralized error handler catching Mongoose CastErrors, Zod validation errors, and uncaught exceptions.
   - `rateLimiter.js`: Express rate limiting for auth endpoints and public APIs.
6. **Services Layer (`src/services/`)**: Provider abstractions such as `aiService.js` handling RAG queries.

---

## 4. Security Controls

- **Password Hashing**: Passwords are encrypted using bcrypt with salt rounds before saving.
- **JWT & HTTP-Only Cookies**: Secure authentication cookies preventing XSS token theft.
- **Sanitization & Headers**: Helmet sets HTTP security headers.
- **No Secret Answer Leakage**: Public quiz endpoints strip `correctOptionIndex` and `explanation` from responses.
- **Role-Based Access Control (RBAC)**: All administrative endpoints under `/api/admin/*` require the `admin` role at the server level.
