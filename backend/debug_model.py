import os
import tensorflow as tf
import numpy as np

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "models", "xray_model.h5")

print("MODEL PATH:", MODEL_PATH)

model = tf.keras.models.load_model(MODEL_PATH)
print("✅ MODEL LOADED")
