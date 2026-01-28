from fastapi import APIRouter, UploadFile, File
from services.image_preprocess import preprocess_image
from services.inference import predict_xray

router = APIRouter()

@router.post("/predict")
async def predict(file: UploadFile = File(...)):
    image_bytes = await file.read()
    processed_image = preprocess_image(image_bytes)

    label, confidence = predict_xray(processed_image)

    return {
        "prediction": label,
        "confidence": confidence
    }
