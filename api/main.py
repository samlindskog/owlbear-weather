from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import sqlite3

app = FastAPI()

# Enable CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def init_db():
    conn = sqlite3.connect("./db/weather.db")
    cursor = conn.cursor()
    cursor.execute(
        "CREATE TABLE IF NOT EXISTS weather (id INTEGER PRIMARY KEY, condition TEXT)"
    )
    
    # Initialize with default weather if empty
    cursor.execute("SELECT COUNT(*) FROM weather")
    if cursor.fetchone()[0] == 0:
        cursor.execute("INSERT INTO weather (condition) VALUES ('sunny')")
        
    conn.commit()
    conn.close()

init_db()

class WeatherUpdate(BaseModel):
    condition: str

@app.get("/weather")
def get_weather():
    conn = sqlite3.connect("./db/weather.db")
    cursor = conn.cursor()
    cursor.execute("SELECT condition FROM weather WHERE id = 1")
    condition = cursor.fetchone()[0]
    conn.close()
    return {"weather": condition}

@app.put("/weather")
def update_weather(weather_update: WeatherUpdate):
    conn = sqlite3.connect("./db/weather.db")
    cursor = conn.cursor()
    cursor.execute(
        "UPDATE weather SET condition = ? WHERE id = 1", (weather_update.condition,)
    )
    conn.commit()
    conn.close()
    return {"message": "Weather updated successfully"}
