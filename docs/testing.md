# RashtraLink AI Guide — Testing Strategy & Verification

The project includes an automated test suite across backend and frontend layers.

---

## 1. Test Architecture

```mermaid
graph TD
    subgraph Backend Tests ["Backend API Suite (Vitest + Supertest)"]
        T1["Health & Uptime Endpoints"]
        T2["36 Territory Database Resolution"]
        T3["State Comparison Engine"]
        T4["Auth JWT & Session Cookies"]
        T5["Quiz Engine Server Grading Security"]
        T6["Bookmarks & Protected User State"]
        T7["Grounded AI RAG Synthesizer"]
        T8["Admin RBAC Protection"]
    end

    subgraph Frontend Tests ["Frontend Suite (Vitest + React Testing Library)"]
        F1["Header & Navigation Bar Links"]
        F2["Footer Citations & Attributions"]
        F3["StateCard Badges & Bookmarks"]
        F4["DestinationCard Rendering"]
        F5["Breadcrumbs Hierarchical Trail"]
        F6["TopicHub Educational Pillars"]
        F7["LoadingSpinner & SkeletonLoader"]
        F8["404 Not Found Route Fallback"]
    end
```

---

## 2. Running Automated Tests

### 2.1. Backend API Tests
Backend integration tests run against an isolated in-memory MongoDB instance (`mongodb-memory-server`), ensuring clean test isolation without polluting development databases.

```bash
# Run server test suite
npm run test:server
```

**Verification Results:**
- 17 integration tests passing (`server/test/api.test.js`)
- Coverage includes all 36 States/UTs, authentication, server-side grading, bookmarks, AI RAG, and Admin CMS RBAC.

### 2.2. Frontend UI Tests
Frontend unit and component tests run in a simulated DOM environment (`jsdom`).

```bash
# Run client test suite
npm run test:client
```

**Verification Results:**
- 9 component tests passing (`client/src/test/components.test.jsx`)
- Covers theme switching, state cards, breadcrumbs, navigations, topic hubs, and 404 fallbacks.

### 2.3. Production Build Verification
To verify that the frontend Vite bundle compiles cleanly for deployment:

```bash
npm run build --workspace=client
```
Output:
- 1,600+ modules compiled into optimized HTML, JS, and CSS chunks in `client/dist`.
