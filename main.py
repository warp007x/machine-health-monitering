from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from test import handle_test_signal
from train import handle_train_model
import os

app = FastAPI()

# ✅ Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Serve static files (frontend)
app.mount("/static", StaticFiles(directory="static"), name="static")

@app.get("/")
async def serve_frontend():
    return FileResponse("static/index.html")

# ✅ Health check
@app.get("/ping")
async def ping():
    return {"status": "ok", "message": "Server is alive"}

# ✅ Test endpoint
@app.post("/test_signal/")
async def test_signal(file: UploadFile = File(...), motor_id: str = Form("motor_default")):
    result = await handle_test_signal(file=file, motor_id=motor_id)
    return result

# ✅ Train endpoint
@app.post("/train_model/")
async def train_model(file: UploadFile = File(...), motor_id: str = Form("motor_default")):
    result = await handle_train_model(file=file, motor_id=motor_id)
    return result

# ✅ List available models
@app.get("/models")
async def list_models():
    if not os.path.exists("models"):
        return {"models": []}
    files = [f for f in os.listdir("models") if f.endswith(".joblib")]
    return {"models": files}

# Run: uvicorn main:app --reload
