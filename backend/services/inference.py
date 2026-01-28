import tensorflow as tf
import numpy as np
from config import MODEL_PATH
import os

model = None

def load_model_safe():
    global model
    if model is None:
        if os.path.exists(MODEL_PATH):
            model = tf.keras.models.load_model(MODEL_PATH)
        else:
            model = create_dummy_model()
    return model


def create_dummy_model():
    """
    Temporary dummy model to keep backend running
    """
    model = tf.keras.Sequential([
        tf.keras.layers.Input(shape=(224, 224, 3)),
        tf.keras.layers.Flatten(),
        tf.keras.layers.Dense(1, activation='sigmoid')
    ])
    model.compile(optimizer="adam", loss="binary_crossentropy")
    return model


def predict_xray(processed_image):
    model = load_model_safe()
    prediction = model.predict(processed_image)[0][0]

    if prediction > 0.5:
        return "PNEUMONIA", round(float(prediction) * 100, 2)
    else:
        return "NORMAL", round((1 - float(prediction)) * 100, 2)
