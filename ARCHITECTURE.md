# System Architecture — Bengal Through Time

1. **Presentation Layer (React + Vite + Leaflet):**
   - Core workspace (`Navbar`, `InfoPanel`, `HistoricalMap`, `Timeline`) loads immediately for fast First Contentful Paint.
   - 14 analytical, educational, and AI modals are code-split via `React.lazy()` and `Suspense`.
   - Responsive breakpoints (`360px` to `1920px`) stack the workspace vertically on viewports `<= 900px`.

2. **Intelligence & Retrieval Layer (`frontend/src/utils/`):**
   - `historicalRagEngine.js`: Indexes cities, events, trade routes, stories, and sources; ranks matching records and attaches academic citations.
   - `naturalLanguageExplorer.js`: Parses Bangla/English commands into deterministic, validated UI navigation actions (no arbitrary code or SQL execution).

3. **API & Persistence Layer (`backend/`):**
   - FastAPI serves REST endpoints for custom historical places (SQLite with parameterized queries) and optional LLM summarization (`ai_service.py`) protected by IP rate limiting (30 req/min) and in-memory SHA-256 response caching.