from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import sqlite3

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

conn = sqlite3.connect("bengal_history.db", check_same_thread=False)
cursor = conn.cursor()
cursor.execute("""
    CREATE TABLE IF NOT EXISTS custom_places (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        main_era_id TEXT,
        sub_era_id TEXT,
        name TEXT,
        year TEXT,
        ruler TEXT,
        lat REAL,
        lng REAL,
        story TEXT
    )
""")
conn.commit()

class PlaceCreate(BaseModel):
    main_era_id: str
    sub_era_id: str
    name: str
    year: str
    ruler: str
    lat: float
    lng: float
    story: str

@app.get("/api/custom-places")
def get_custom_places():
    cursor.execute("SELECT id, main_era_id, sub_era_id, name, year, ruler, lat, lng, story FROM custom_places")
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
        (place.main_era_id, place.sub_era_id, place.name, place.year, place.ruler, place.lat, place.lng, place.story),
    )
    conn.commit()
    return {"message": "নতুন ঐতিহাসিক স্থান ডাটাবেসে সেভ হয়েছে!"}

@app.put("/api/custom-places/{db_id}")
def update_custom_place(db_id: int, place: PlaceCreate):
    cursor.execute(
        """UPDATE custom_places 
           SET main_era_id=?, sub_era_id=?, name=?, year=?, ruler=?, lat=?, lng=?, story=? 
           WHERE id=?""",
        (place.main_era_id, place.sub_era_id, place.name, place.year, place.ruler, place.lat, place.lng, place.story, db_id),
    )
    conn.commit()
    return {"message": "তথ্য সফলভাবে আপডেট হয়েছে!"}

@app.delete("/api/custom-places/{db_id}")
def delete_custom_place(db_id: int):
    cursor.execute("DELETE FROM custom_places WHERE id=?", (db_id,))
    conn.commit()
    return {"message": "স্থানটি ডাটাবেস থেকে মুছে ফেলা হয়েছে!"}