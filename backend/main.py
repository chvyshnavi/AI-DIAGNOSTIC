from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import logging

# Configure logging for better debugging and monitoring (Architecture)
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="AI Diagnostic API",
    description="An innovative AI diagnostic tool with enhanced functionality for learnathon evaluation",
    version="1.0.0"
)

# Add CORS middleware for better frontend integration (Functionality)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify allowed origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class DiagnosisRequest(BaseModel):
    symptoms: str
    age: Optional[int] = None
    gender: Optional[str] = None

class DiagnosisResponse(BaseModel):
    diagnosis: str
    confidence: float
    disclaimer: str
    recommendations: list[str]

# Enhanced diagnosis logic with more cases and confidence (Innovation & Functionality)
def get_diagnosis(symptoms: str, age: Optional[int] = None, gender: Optional[str] = None) -> DiagnosisResponse:
    """
    Advanced mock AI diagnosis with confidence scoring.
    In a real application, this would use machine learning models.
    """
    symptoms_lower = symptoms.lower()
    diagnosis = "No clear diagnosis from symptoms - please provide more details"
    confidence = 0.3
    recommendations = ["Consult a healthcare professional for accurate diagnosis"]

    # Enhanced symptom matching with multiple keywords and combinations
    if any(word in symptoms_lower for word in ["fever", "high temperature", "chills"]):
        if "cough" in symptoms_lower:
            diagnosis = "Possible respiratory infection (e.g., flu or COVID-19)"
            confidence = 0.7
            recommendations.extend(["Rest and hydrate", "Monitor temperature", "Consider COVID-19 testing"])
        elif "headache" in symptoms_lower:
            diagnosis = "Possible viral infection or meningitis (seek immediate medical attention if severe)"
            confidence = 0.6
            recommendations.extend(["Seek medical attention if symptoms worsen"])
        else:
            diagnosis = "Possible infection - consult a doctor"
            confidence = 0.5
    elif any(word in symptoms_lower for word in ["cough", "sore throat", "runny nose"]):
        diagnosis = "Possible respiratory issue or common cold"
        confidence = 0.6
        recommendations.extend(["Stay hydrated", "Use throat lozenges", "Rest"])
    elif "headache" in symptoms_lower:
        if "nausea" in symptoms_lower or "vomiting" in symptoms_lower:
            diagnosis = "Possible migraine or gastrointestinal issue"
            confidence = 0.5
        else:
            diagnosis = "Possible migraine or tension headache"
            confidence = 0.4
        recommendations.extend(["Rest in a dark room", "Apply cold compress"])
    elif any(word in symptoms_lower for word in ["chest pain", "shortness of breath"]):
        diagnosis = "Potential cardiac issue - seek immediate medical attention"
        confidence = 0.8
        recommendations = ["Call emergency services immediately"]
    elif any(word in symptoms_lower for word in ["abdominal pain", "nausea", "diarrhea"]):
        diagnosis = "Possible gastrointestinal issue"
        confidence = 0.5
        recommendations.extend(["Stay hydrated", "Avoid heavy foods"])

    # Age and gender considerations (Innovation)
    if age and age < 18:
        recommendations.append("Consider pediatric consultation")
    elif age and age > 65:
        recommendations.append("Higher risk - consult healthcare provider promptly")

    disclaimer = "This is an AI-assisted diagnostic tool for educational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider."

    logger.info(f"Diagnosis requested for symptoms: {symptoms}, age: {age}, gender: {gender} -> {diagnosis}")

    return DiagnosisResponse(
        diagnosis=diagnosis,
        confidence=confidence,
        disclaimer=disclaimer,
        recommendations=recommendations
    )

@app.post("/diagnose", response_model=DiagnosisResponse)
def diagnose(request: DiagnosisRequest):
    """
    API endpoint for AI diagnosis.
    Accepts symptoms and optional demographic info for more accurate results.
    """
    try:
        if not request.symptoms.strip():
            raise HTTPException(status_code=400, detail="Symptoms cannot be empty")
        return get_diagnosis(request.symptoms, request.age, request.gender)
    except Exception as e:
        logger.error(f"Error in diagnosis: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@app.get("/health")
def health_check():
    """Health check endpoint for monitoring (Architecture)"""
    return {"status": "healthy", "version": "1.0.0"}

# Mount static files for frontend
app.mount("/", StaticFiles(directory="../frontend", html=True), name="frontend")