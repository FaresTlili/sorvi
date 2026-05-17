from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Sorvi Backend - Meilenstein 1")

# CORS-Middleware hinzufügen, damit die App Zugriff hat
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Erlaubt Zugriffe von allen Geräten/Apps
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SensorData(BaseModel):
    heart_rate: int
    text_input: str

@app.get("/")
def read_root():
    return {"status": "Sorvi Backend läuft!"}

@app.post("/analyze-dummy")
def analyze_dummy_emotion(data: SensorData):
    if data.heart_rate > 100:
        emotion = "gestresst"
        ui_color = "#FF4D4D"  # Rot für Stress
    elif "freude" in data.text_input.lower() or "gut" in data.text_input.lower():
        emotion = "glücklich"
        ui_color = "#4CAF50"  # Grün für Freude
    else:
        emotion = "neutral"
        ui_color = "#2196F3"  # Blau für Standard
        
    return {
        "emotion": emotion,
        "ui_params": {
            "background_color": ui_color,
            "info_density": "reduced" if emotion == "gestresst" else "normal"
        }
    }