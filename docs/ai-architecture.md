# RashtraLink AI Guide — AI Architecture & RAG Pipeline

**RashtraLink AI Guide** implements a production-grade Retrieval-Augmented Generation (RAG) architecture grounded in curated platform knowledge.

---

## 1. Architectural Philosophy

1. **Grounded Over Hallucinated**: The AI assistant never fabricates statistics, historical dates, or tourist guidelines. All generation is constrained to retrieved MongoDB documents.
2. **Offline-Resilient**: The application is fully functional even when external AI API keys (`GEMINI_API_KEY` or `OPENAI_API_KEY`) are omitted. An intelligent offline factual synthesizer extracts and formats answers directly from retrieved documents with source citations.
3. **Provider-Agnostic Abstraction**: A single unified service interface (`aiService.js`) handles context retrieval, provider routing, and citation formatting.

---

## 2. RAG Flow Pipeline

```mermaid
sequenceDiagram
    participant User as Explorer / Student
    participant Controller as aiController.js
    participant Service as aiService.js
    participant DB as MongoDB Atlas
    participant LLM as Provider (Gemini / OpenAI / Offline)

    User->>Controller: POST /api/ai/chat { message, stateSlug }
    Controller->>Service: generateChatResponse(message, history, stateSlug)
    Service->>DB: Multi-collection search (States, Destinations, Festivals, Personalities)
    DB-->>Service: Return matching factual records & sources
    Service->>Service: Build grounded system prompt with context blocks
    alt LLM API Key Configured
        Service->>LLM: Dispatch prompt with system instruction
        LLM-->>Service: Return generated response
    else No External API Key
        Service->>Service: Synthesize fact-based response from retrieved records
    end
    Service->>Controller: Return response with citations & references
    Controller->>User: JSON response { message, sources, confidence }
```

---

## 3. Retrieval Strategy

The search engine executes parallel targeted text and regex queries across 4 collections:

1. **State Profiler**: Matches territory names, capitals, official languages, and historical timelines.
2. **Destination Index**: Matches monuments, heritage sites, categories, and coordinates.
3. **Festival Calendar**: Matches celebration months, rituals, and regional traditions.
4. **Personality Index**: Matches historical figures, scientists, and contributions.

Retrieved documents are ranked and consolidated into a structured context bundle:
```markdown
[RETRIEVED KNOWLEDGE CONTEXT]
Entity: Kerala (State)
Capital: Thiruvananthapuram | Region: South India | Literacy: 94.0%
Dance Forms: Kathakali, Mohiniyattam
Sources: Census of India, Department of Tourism (Government of Kerala)
```

---

## 4. System Prompt Design

```text
You are RashtraLink AI Guide — an authoritative, educational, and respectful intelligent guide to India.
Answer the user's question using ONLY the factual context provided below.
If the information is not present in the verified context, state clearly that the platform's verified records do not contain this specific detail.
Always provide source attribution when citing figures, dates, or monuments.
```

---

## 5. Offline Fallback Synthesizer

When no external API key is configured in `.env`, `synthesizeIntelligentMockResponse` activates:
- It parses the user query for key intents (geography, capital, culture, tourism, food, festivals).
- It extracts the matching facts from retrieved MongoDB documents.
- It assembles an authoritative, structured markdown answer with proper source attributions.
- This guarantees students and reviewers can evaluate all AI features in zero-cost, local, or offline demonstration environments.
