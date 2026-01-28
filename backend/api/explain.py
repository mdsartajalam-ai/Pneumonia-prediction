from fastapi import APIRouter, UploadFile, File
from fastapi.responses import JSONResponse
import tensorflow as tf
import numpy as np
import cv2
import os
import uuid
import traceback

router = APIRouter()

# =============================
# PATHS
# =============================
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_PATH = os.path.join(BASE_DIR, "models", "xray_model.h5")
STATIC_DIR = os.path.join(BASE_DIR, "static", "heatmaps")

IMG_SIZE = 224

# =============================
# LOAD MODEL
# =============================
model = tf.keras.models.load_model(MODEL_PATH)
print("✅ Explainability model loaded")

# =============================
# SALIENCY MAP FUNCTION
# =============================
def generate_saliency(img_array):
    img_tensor = tf.convert_to_tensor(img_array)

    with tf.GradientTape() as tape:
        tape.watch(img_tensor)
        preds = model(img_tensor)
        loss = preds[:, 0]   # pneumonia class

    grads = tape.gradient(loss, img_tensor)

    # Absolute max across channels
    saliency = tf.reduce_max(tf.abs(grads), axis=-1)[0]

    saliency = saliency.numpy()
    saliency = saliency - saliency.min()
    saliency = saliency / (saliency.max() + 1e-8)

    return saliency

# =============================
# API ENDPOINT
# =============================
@router.post("/explain")
async def explain_xray(file: UploadFile = File(...)):
    try:
        print("\n=== EXPLAIN API CALLED ===")
        print("File:", file.filename)

        contents = await file.read()
        np_img = np.frombuffer(contents, np.uint8)
        img = cv2.imdecode(np_img, cv2.IMREAD_COLOR)

        if img is None:
            raise ValueError("Invalid image")

        print("✅ Image decoded:", img.shape)

        # preprocess
        img_resized = cv2.resize(img, (IMG_SIZE, IMG_SIZE))
        img_array = img_resized / 255.0
        img_array = np.expand_dims(img_array, axis=0).astype("float32")

        # -------------------------
        # Generate Saliency
        # -------------------------
        saliency = generate_saliency(img_array)
        print("✅ Saliency generated")

        saliency = cv2.resize(saliency, (img.shape[1], img.shape[0]))
        saliency = np.uint8(255 * saliency)
        saliency = cv2.applyColorMap(saliency, cv2.COLORMAP_JET)

        overlay = cv2.addWeighted(img, 0.6, saliency, 0.4, 0)

        # -------------------------
        # Save image
        # -------------------------
        os.makedirs(STATIC_DIR, exist_ok=True)
        filename = f"{uuid.uuid4().hex}.png"
        save_path = os.path.join(STATIC_DIR, filename)
        cv2.imwrite(save_path, overlay)

        print("✅ Heatmap saved:", save_path)

        return {
            "heatmap_path": f"static/heatmaps/{filename}"
        }

    except Exception as e:
        traceback.print_exc()
        return JSONResponse(
            status_code=500,
            content={
                "error": "Explainability failed",
                "detail": str(e)
            }
        )
