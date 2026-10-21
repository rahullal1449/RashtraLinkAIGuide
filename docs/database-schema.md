# RashtraLink AI Guide — Database Schema Documentation

The RashtraLink platform utilizes **MongoDB Atlas** with **Mongoose** Object Document Mapping. All collections are structured to balance normalization with query speed.

---

## 1. Entity Relationship Overview

```mermaid
erDiagram
    STATE ||--o{ DESTINATION : contains
    STATE ||--o{ FESTIVAL : celebrates
    STATE ||--o{ PERSONALITY : originates
    QUIZ ||--|{ QUIZ_QUESTION : includes
    USER ||--o{ QUIZ_ATTEMPT : completes
    USER ||--o{ BOOKMARK : saves
    USER ||--o{ TRIP_PLAN : creates
    USER ||--o{ CORRECTION_SUBMISSION : proposes
    USER ||--o{ AUDIT_LOG : actions
```

---

## 2. Collections & Field Specifications

### 2.1. States & Union Territories (`states`)
Stores comprehensive cultural, historical, geographical, and demographic profiles for all 28 Indian States and 8 Union Territories.

| Field | Type | Attributes | Description |
|---|---|---|---|
| `_id` | ObjectId | Primary Key | Document identifier |
| `name` | String | Required, Index | Official state/UT name |
| `slug` | String | Unique, Indexed | URL-friendly slug (e.g. `rajasthan`, `kerala`) |
| `type` | String | Enum, Indexed | `'state'` or `'union_territory'` |
| `capital` | String | Required | Administrative capital city |
| `region` | String | Enum, Indexed | `'North'`, `'South'`, `'East'`, `'West'`, `'Central'`, `'Northeast'` |
| `formationDate` | String | Optional | Date or year of formation / reorganization |
| `officialLanguages` | [String] | Required | Recognized official languages |
| `spokenLanguages` | [String] | Optional | Regional languages spoken |
| `overview` | String | Required | Comprehensive encyclopedic summary |
| `demographics` | Object | Nested | `population`, `areaSqKm`, `literacyRate`, `capitalCityPopulation` |
| `geography` | Object | Nested | `majorRivers`, `mountainRanges`, `climate`, `highestPeak` |
| `historyTimeline` | [Object] | Array | Array of `{ period, title, description, century }` |
| `culture` | Object | Nested | `danceForms`, `musicTraditions`, `textiles`, `traditionalAttire`, `festivalsSummary` |
| `cuisine` | Object | Nested | `signatureDishes`, `foodCulture`, `stapleGrains` |
| `economy` | Object | Nested | `keyIndustries`, `agriculture`, `mineralResources` |
| `wildlife` | Object | Nested | `nationalParks`, `sanctuaries`, `keyFauna` |
| `symbols` | Object | Nested | State animal, bird, tree, flower |
| `sources` | [Object] | Array | Array of `{ title, url, publisher }` |
| `isVerified` | Boolean | Default: `true` | Data verification stamp |

---

### 2.2. Destinations & Monuments (`destinations`)
| Field | Type | Attributes | Description |
|---|---|---|---|
| `name` | String | Required | Destination name (e.g. `Taj Mahal`, `Hampi`) |
| `slug` | String | Unique, Indexed | Identifier slug |
| `stateSlug` | String | Indexed, Ref | Foreign key to `State.slug` |
| `stateName` | String | Required | Denormalized display name |
| `category` | String | Enum, Indexed | `'heritage'`, `'nature'`, `'spiritual'`, `'adventure'`, `'cultural'` |
| `city` | String | Optional | District or municipality |
| `coordinates` | Object | `{ lat, lng }` | Latitude and longitude for Leaflet mapping |
| `description` | String | Required | Architectural & historical summary |
| `highlights` | [String] | Array | Top attributes / key attractions |
| `bestTimeToVisit` | String | Optional | Ideal season / months |
| `isFeatured` | Boolean | Indexed | Featured flag on homepage / map |
| `sources` | [Object] | Array | Verified bibliography |

---

### 2.3. Personalities (`personalities`)
Historical leaders, scientists, freedom fighters, artists, and scholars.
- `name`, `slug`, `stateSlug`, `stateName`, `field` (e.g., `'science'`, `'freedom_struggle'`, `'literature'`, `'arts'`, `'philosophy'`), `era`, `shortBio`, `achievements`, `sources`.

---

### 2.4. Festivals (`festivals`)
Major celebrations across states and communities.
- `name`, `slug`, `stateSlug`, `stateName`, `celebrationMonth`, `significance`, `traditionalFoods`, `customs`, `region`, `sources`.

---

### 2.5. Quizzes & Questions (`quizzes`, `quizquestions`)
Student assessment engine.
- **Quiz**: `title`, `description`, `category`, `difficulty`, `timeLimitMinutes`, `passingScorePercentage`.
- **QuizQuestion**: `quizId`, `question`, `options` (array of 4 choices), `correctOptionIndex` (**Hidden from client**), `explanation` (**Hidden until server evaluation**).
- **QuizAttempt**: `userId`, `quizId`, `score`, `totalQuestions`, `userAnswers`, `timeSpentSeconds`.

---

### 2.6. User Accounts, Bookmarks & Moderation
- **User**: `name`, `email`, `password` (bcrypt hash), `role` (`'user'` or `'admin'`), `avatar`, `preferences`.
- **Bookmark**: `userId`, `itemType` (`'State'`, `'Destination'`, `'Festival'`, `'Personality'`), `targetId`, `title`.
- **TripPlan**: `userId`, `title`, `stateName`, `stateSlug`, `durationDays`, `travelPace`, `budgetLevel`, `itineraryDays`.
- **CorrectionSubmission**: `userId`, `targetType`, `targetName`, `section`, `issueDescription`, `suggestedChange`, `sourceCitation`, `status` (`'pending'`, `'approved'`, `'rejected'`), `moderationNotes`.
- **AuditLog**: `adminId`, `adminEmail`, `action`, `targetType`, `targetId`, `details`, `timestamp`.
