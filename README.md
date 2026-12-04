# 🏛️ Bengal Through Time — Interactive Historical Atlas & Research Platform

**Bengal Through Time** is an interactive, evidence-based digital historical atlas exploring 2,500+ years of Bengal's geography, ancient Janapadas, maritime and riverine trade networks, historical cities, ports, and socio-political transformations—enhanced with a grounded AI research assistant and knowledge graph.

---

## ✨ Key Features (Phases 1 – 6)

* **🗺️ Interactive Historical Map & Timeline:** Explore Bengal from **450 BCE to the modern era** with synchronized era transitions, Time Machine year slider, ancient Janapada overlays, and Clean/Vintage map layers.
* **⛵ Trade Route Explorer & Simulator:** Filter maritime and riverine routes by period, commodity (Muslin, Raw Silk, Rice, Jute), port, and trading power; simulate historical journeys with intermediate stops.
* **📖 Historical Journey Mode & Events Explorer:** Chapter-by-chapter historical narratives and timeline-synced pivotal events (Battle of Plassey, Language Movement, Liberation War).
* **🏛️ Historical City & Port Profiles:** Detailed profiles for 13 major historical cities and ports including Tamralipta, Satgaon, Sonargaon, Chittagong, Hugli, Dhaka, Murshidabad, and Calcutta.
* **🤖 Grounded AI Historical Assistant (RAG):** Source-cited Q&A engine that retrieves verified historical records, classifies evidence strength, and prevents hallucinated claims.
* **🕸️ Interactive Historical Knowledge Graph:** Progressive node-expansion network connecting cities, rivers, dynasties, trading powers, commodities, and events.
* **⚖️ Period Comparison & Data Analytics:** Side-by-side qualitative comparison across historical eras, port evolution timelines, and Natural Language map exploration.
* **🎓 Personalized Learning Paths & Evidence Registry:** Structured Beginner/Intermediate/Advanced study tracks with progress persistence and a transparent claim-verification registry.
* **🖼️ Gallery & Interactive Quiz:** Historical artifact archive with attributions and a multi-topic quiz engine with explanations.

---

## 🛠️ Technology Stack

* **Frontend:** React 19, Vite, Leaflet (`leaflet`), CSS Variables (Responsive Dark Bronze/Gold Theme)
* **Backend:** Python 3.11+, FastAPI, Uvicorn, Pydantic
* **Database:** SQLite (`custom_places` persistence with indexed era queries)
* **AI & Retrieval:** Grounded Local RAG Engine (`historicalRagEngine.js`) + Provider-Independent FastAPI AI Service (`ai_service.py`) with rate limiting & response caching

---

## 📁 Folder Structure

```text
bengal-through-time/
├── backend/
│   ├── main.py                  # FastAPI REST API, CORS, SQLite CRUD & Health Check
│   ├── ai_service.py            # Rate-limited, cached AI summary service with offline fallback
│   ├── requirements.txt         # Python dependencies
│   └── .env.example             # Backend environment template
├── frontend/
│   ├── public/
│   │   ├── robots.txt
│   │   └── sitemap.xml
│   ├── src/
│   │   ├── components/          # Map, Timeline, Navbar, InfoPanel & Lazy-loaded Modals
│   │   ├── config/
│   │   │   └── apiConfig.js     # Environment-aware API base URL builder
│   │   ├── data/                # Curated historical datasets & source citations
│   │   ├── utils/               # RAG engine, NL explorer, route filters & recommendations
│   │   ├── App.jsx
│   │   └── index.css
│   ├── vercel.json              # SPA rewrites & security headers
│   └── .env.example             # Frontend environment template
├── ARCHITECTURE.md
├── API_DOCUMENTATION.md
├── DEPLOYMENT.md
└── README.md