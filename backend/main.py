import os
import sqlite3
from typing import Dict, Any
from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from ai_service import check_rate_limit, generate_grounded_ai_summary

app = FastAPI(title="Bengal Through Time API", version="1.0.0")

# এনভায়রনমেন্ট ভ্যারিয়েবল থেকে নিরাপদ CORS অরিজিন লোড করা
allowed_origins_env = os.getenv(
    "ALLOWED_ORIGINS",
    "http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173",
)
ALLOWED_ORIGINS = [
    origin.strip() for origin in allowed_origins_env.split(",") if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)

DB_PATH = os.getenv("DATABASE_PATH", "bengal_history.db")
conn = sqlite3.connect(DB_PATH, check_same_thread=False)
cursor = conn.cursor()

cursor.execute("""
    CREATE TABLE IF NOT EXISTS custom_places (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        main_era_id TEXT NOT NULL,
        sub_era_id TEXT NOT NULL,
        name TEXT NOT NULL,
        year TEXT NOT NULL,
        ruler TEXT NOT NULL,
        lat REAL NOT NULL,
        lng REAL NOT NULL,
        story TEXT NOT NULL
    )
""")
cursor.execute("""
    CREATE INDEX IF NOT EXISTS idx_custom_places_era
    ON custom_places (main_era_id, sub_era_id)
""")
conn.commit()


class PlaceCreate(BaseModel):
    main_era_id: str = Field(..., min_length=1, max_length=60)
    sub_era_id: str = Field(..., min_length=1, max_length=60)
    name: str = Field(..., min_length=1, max_length=150)
    year: str = Field(..., min_length=1, max_length=60)
    ruler: str = Field(..., min_length=1, max_length=150)
    lat: float = Field(..., ge=-90.0, le=90.0)
    lng: float = Field(..., ge=-180.0, le=180.0)
    story: str = Field(..., min_length=1, max_length=3000)


class AiAssistantRequest(BaseModel):
    question: str = Field(..., min_length=1, max_length=500)
    context: Dict[str, Any] = Field(default_factory=dict)


@app.get("/api/health")
def health_check():
    return {
        "status": "ok",
        "service": "Bengal Through Time API",
        "version": "1.0.0",
    }


@app.get("/api/custom-places")
def get_custom_places():
    cursor.execute(
        "SELECT id, main_era_id, sub_era_id, name, year, ruler, lat, lng, story FROM custom_places"
    )
    rows = cursor.fetchall()
    return [
        {
            "id": r[0] + 1000,
            "db_id": r[0],
            "isCustom": True,
            "main_era_id": r[1],
            "sub_era_id": r[2],
            "name": r[3],
            "year": r[4],
            "ruler": r[5],
            "coords": [r[6], r[7]],
            "story": r[8],
        }
        for r in rows
    ]


@app.post("/api/custom-places")
def add_custom_place(place: PlaceCreate):
    cursor.execute(
        "INSERT INTO custom_places (main_era_id, sub_era_id, name, year, ruler, lat, lng, story) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        (
            place.main_era_id,
            place.sub_era_id,
            place.name,
            place.year,
            place.ruler,
            place.lat,
            place.lng,
            place.story,
        ),
    )
    conn.commit()
    return {"message": "নতুন ঐতিহাসিক স্থান ডাটাবেসে সেভ হয়েছে!"}


@app.put("/api/custom-places/{db_id}")
def update_custom_place(db_id: int, place: PlaceCreate):
    cursor.execute(
        """UPDATE custom_places 
           SET main_era_id=?, sub_era_id=?, name=?, year=?, ruler=?, lat=?, lng=?, story=? 
           WHERE id=?""",
        (
            place.main_era_id,
            place.sub_era_id,
            place.name,
            place.year,
            place.ruler,
            place.lat,
            place.lng,
            place.story,
            db_id,
        ),
    )
    if cursor.rowcount == 0:
        raise HTTPException(status_code=404, detail="নির্দিষ্ট স্থানটি খুঁজে পাওয়া যায়নি।")
    conn.commit()
    return {"message": "তথ্য সফলভাবে আপডেট হয়েছে!"}


@app.delete("/api/custom-places/{db_id}")
def delete_custom_place(db_id: int):
    cursor.execute("DELETE FROM custom_places WHERE id=?", (db_id,))
    if cursor.rowcount == 0:
        raise HTTPException(status_code=404, detail="নির্দিষ্ট স্থানটি খুঁজে পাওয়া যায়নি।")
    conn.commit()
    return {"message": "স্থানটি ডাটাবেস থেকে মুছে ফেলা হয়েছে!"}


@app.post("/api/ai-assistant")
def ai_assistant_endpoint(payload: AiAssistantRequest, request: Request):
    client_ip = request.client.host if request.client else "127.0.0.1"
    if not check_rate_limit(client_ip):
        raise HTTPException(
            status_code=429,
            detail="অনেক বেশি অনুরোধ পাঠানো হয়েছে। অনুগ্রহ করে ১ মিনিট পর আবার চেষ্টা করুন।",
        )
    return generate_grounded_ai_summary(payload.question, payload.context)