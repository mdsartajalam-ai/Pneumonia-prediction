from fastapi import APIRouter

router = APIRouter()

@router.post("/generate-report")
def generate_report(prediction: str, confidence: float):
    return {
        "report": {
            "prediction": prediction,
            "confidence": confidence,
            "note": "AI-assisted diagnosis. Not a replacement for medical professionals."
        }
    }
