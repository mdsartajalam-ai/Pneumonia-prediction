from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

# -------------------------
# Create FastAPI app
# -------------------------
app = FastAPI(
    title="Explainable X-Ray AI",
    description="AI-powered Chest X-Ray Analysis with Explainable AI",
    version="1.0"
)

# -------------------------
# CORS MIDDLEWARE (ONLY ONCE, TOP PE)
# -------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------
# Root endpoint (test)
# -------------------------
@app.get("/")
def root():
    return {
        "message": "Explainable X-Ray AI Backend is running successfully"
    }

# -------------------------
# Routers
# -------------------------
from api.predict import router as predict_router
from api.explain import router as explain_router
from api.report import router as report_router

app.include_router(predict_router)
app.include_router(explain_router)
app.include_router(report_router)

# -------------------------
# Static files (heatmaps)
# -------------------------
app.mount("/static", StaticFiles(directory="static"), name="static")
