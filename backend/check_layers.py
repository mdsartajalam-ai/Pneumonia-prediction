import tensorflow as tf

model = tf.keras.models.load_model("models/xray_model.h5")

print("=== MODEL LAYERS ===")
for layer in model.layers:
    try:
        print(layer.name, layer.output.shape)
    except:
        print(layer.name, "NO OUTPUT SHAPE")
