# RashtraLink AI Guide — REST API Reference

All API routes are served under the prefix `/api`. Responses adhere to a standardized JSON schema:

```json
{
  "success": true,
  "message": "Resource retrieved successfully",
  "data": { ... }
}
```

---

## 1. System & Health

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/health` | None | System operational status, timestamp & uptime |

---

## 2. Authentication & User Profile (`/api/auth`)

| Method | Endpoint | Auth | Body / Query | Description |
|---|---|---|---|---|
| `POST` | `/api/auth/register` | None | `{ name, email, password }` | Register account & issue JWT cookie |
| `POST` | `/api/auth/login` | None | `{ email, password }` | Authenticate user & issue JWT |
| `POST` | `/api/auth/logout` | None | None | Clear session cookie |
| `GET` | `/api/auth/me` | User | None | Return authenticated user details |
| `PATCH` | `/api/auth/me` | User | `{ name, bio, preferences }` | Update profile information |
| `POST` | `/api/auth/forgot-password` | None | `{ email }` | Generate reset token |
| `POST` | `/api/auth/reset-password` | None | `{ token, password }` | Set new password |
| `DELETE` | `/api/auth/me` | User | None | Delete account and all private records |

---

## 3. States & Union Territories (`/api/states`)

| Method | Endpoint | Auth | Query Parameters | Description |
|---|---|---|---|---|
| `GET` | `/api/states` | None | `type`, `region`, `search` | List all 36 States and UTs |
| `GET` | `/api/states/:slug` | None | None | Fetch complete encyclopedic state profile |
| `GET` | `/api/states/compare` | None | `slugs=kerala,rajasthan` | Side-by-side metric comparison |
| `GET` | `/api/states/regions` | None | None | Grouped territories by geographic region |

---

## 4. Destinations & Monuments (`/api/destinations`)

| Method | Endpoint | Auth | Query Parameters | Description |
|---|---|---|---|---|
| `GET` | `/api/destinations` | None | `stateSlug`, `category`, `search` | Filterable list of destinations |
| `GET` | `/api/destinations/:slug` | None | None | Detailed destination profile |

---

## 5. Festivals & Personalities

| Method | Endpoint | Auth | Query Parameters | Description |
|---|---|---|---|---|
| `GET` | `/api/festivals` | None | `stateSlug`, `region`, `search` | Cultural celebrations calendar |
| `GET` | `/api/personalities` | None | `stateSlug`, `field`, `search` | Historic personalities & leaders |

---

## 6. Student Learning & Quizzes (`/api/quizzes`, `/api/flashcards`)

| Method | Endpoint | Auth | Body / Parameters | Description |
|---|---|---|---|---|
| `GET` | `/api/quizzes` | None | `category`, `difficulty` | List available learning quizzes |
| `GET` | `/api/quizzes/:id` | None | None | Fetch quiz questions (**Answers hidden**) |
| `POST` | `/api/quizzes/:id/submit` | Optional | `{ userAnswers, timeSpentSeconds }` | Server-evaluated scoring & explanation |
| `GET` | `/api/flashcards/decks` | None | None | Flashcard decks for active recall |
| `GET` | `/api/flashcards/decks/:id` | None | None | Cards with front/back/hint |
| `GET` | `/api/learning/history` | User | None | User's past quiz scores & performance |

---

## 7. AI India Guide & RAG Assistant (`/api/ai`)

| Method | Endpoint | Auth | Body | Description |
|---|---|---|---|---|
| `POST` | `/api/ai/chat` | None | `{ message, history, stateSlug }` | Grounded RAG answer with verified citations |
| `POST` | `/api/ai/summary` | None | `{ topic, stateSlug }` | AI exam revision notes generator |

---

## 8. Custom Trip Itineraries (`/api/trip-plans`)

| Method | Endpoint | Auth | Body | Description |
|---|---|---|---|---|
| `POST` | `/api/trip-plans/suggest` | None | `{ stateName, durationDays, travelPace }` | Smart day-by-day itinerary generator |
| `POST` | `/api/trip-plans` | User | `{ title, stateName, itineraryDays, ... }` | Save custom trip itinerary |
| `GET` | `/api/trip-plans` | User | None | Retrieve authenticated user's trips |
| `DELETE` | `/api/trip-plans/:id` | User | None | Delete user trip itinerary |

---

## 9. Bookmarks & Corrections

| Method | Endpoint | Auth | Body | Description |
|---|---|---|---|---|
| `GET` | `/api/bookmarks` | User | None | List saved states/destinations |
| `POST` | `/api/bookmarks` | User | `{ itemType, targetId, title }` | Save new bookmark |
| `DELETE` | `/api/bookmarks/:id` | User | None | Remove bookmark |
| `POST` | `/api/corrections` | Optional | `{ targetType, targetName, section, ... }` | Submit fact correction for review |
| `GET` | `/api/corrections/mine` | User | None | View user's submitted corrections |

---

## 10. Admin Governance CMS (`/api/admin`)

*Strictly requires `role === 'admin'` authorization header or cookie.*

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/admin/dashboard` | Admin | Territory coverage gauge & system counts |
| `GET` | `/api/admin/corrections` | Admin | Review pending community correction submissions |
| `PATCH` | `/api/admin/corrections/:id` | Admin | Approve or reject correction with notes |
| `GET` | `/api/admin/audit-logs` | Admin | Fetch system audit event history |
| `POST/PUT/DELETE` | `/api/admin/states` | Admin | CRUD operations for territory data |
| `POST/PUT/DELETE` | `/api/admin/destinations` | Admin | CRUD operations for destinations |
| `POST/PUT/DELETE` | `/api/admin/festivals` | Admin | CRUD operations for festivals |
| `POST/PUT/DELETE` | `/api/admin/personalities`| Admin | CRUD operations for personalities |
| `POST/PUT/DELETE` | `/api/admin/articles` | Admin | CRUD operations for articles |
