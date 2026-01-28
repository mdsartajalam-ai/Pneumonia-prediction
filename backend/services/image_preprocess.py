import cv2
import numpy as np
from config import IMAGE_SIZE

def preprocess_image(image_bytes):
    """
    Convert uploaded image to model-ready numpy array
    """
    # Convert bytes to numpy array
    image_np = np.frombuffer(image_bytes, np.uint8)
    image = cv2.imdecode(image_np, cv2.IMREAD_COLOR)

    # Resize
    image = cv2.resize(image, IMAGE_SIZE)

    # Normalize
    image = image / 255.0

    # Expand dims for model
    image = np.expand_dims(image, axis=0)

    return image
