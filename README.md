# 🛠️ Machine Health Monitoring System  

This project is an **AI-powered asset health monitoring system**. It uses vibration data from machines/motors, performs FFT analysis, trains an **autoencoder model** to learn "healthy" behavior, and detects anomalies that indicate **faults or degradation**.  

---

## 🚀 Features  
- Train models using vibration data (`.zip` of healthy machine data).  
- Test machine health from vibration signals (`.mat` files).  
- Detects if a machine is **Healthy** or **Faulty** with a **fault degree percentage**.  
- REST API with **Swagger docs** (`/docs`) for testing endpoints.  
- Dashboard with forms to train/test models and check server status.  
- Data and models are saved locally for reuse.  

---

## 📂 Project Structure
```
project/
│── main.py              # FastAPI backend
│── train.py             # Training logic
│── test.py              # Testing logic
│── utils.py             # Helper functions
│── requirements.txt     # Python dependencies
│── models/              # Trained models are stored here
│── static/              # Frontend files
    │── index.html
    │── style.css
    │── script.js
│── screenshots/         # Place screenshots here for README
```

---

## ⚙️ Setup Instructions  

### 1. Clone repository & install dependencies
```bash
git clone <repo_url>
cd project
pip install -r requirements.txt
```

### 2. Run the FastAPI backend
```bash
uvicorn main:app --reload
```

- API available at: [http://127.0.0.1:8000](http://127.0.0.1:8000)  
- Interactive API docs: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)  

### 3. Access the Dashboard
Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/) in your browser.  

---

## 📊 API Endpoints  

### ✅ Health Check
```http
GET /ping
```
Response:
```json
{ "status": "ok", "message": "Server is alive" }
```

### ✅ Train Model
```http
POST /train_model/
```
Form Data:
- `file` → ZIP file containing healthy machine vibration data.  
- `motor_id` → (optional) ID for the motor (default: `motor_default`).  

Response:
```json
{ "message": "Model trained successfully", "motor_id": "motor_default" }
```

### ✅ Test Signal
```http
POST /test_signal/
```
Form Data:
- `file` → `.mat` file containing vibration signal.  
- `motor_id` → (optional) which trained model to use.  

Response:
```json
{
  "predicted_label": "Healthy",
  "fault_degree": 12.5
}
```

### ✅ List Models
```http
GET /models
```
Response:
```json
{ "models": ["motor_default.joblib", "motor_XYZ.joblib"] }
```

---

## 🖥️ Frontend Usage  

### Dashboard  
![Dashboard Screenshot](screenshots/dashboard.png)  

### API Docs  
![API Docs Screenshot](screenshots/docs.png)  

---

## 🔄 Example Workflow  

Here’s how you typically use the system step by step:  

### 🟢 Step 1: Calibration & Training  
1. Collect **healthy machine vibration data**.  
2. Upload the data as a `.zip` file via the dashboard (**Train Model** section).  
3. System trains an **autoencoder** model and saves it under the chosen motor ID.  

> Example: Upload `healthy_motor.zip` → system saves `motor_default.joblib`  

---

### 🟡 Step 2: Testing Machine Health  
1. Collect a new vibration signal (from a machine that may or may not be faulty).  
2. Upload the `.mat` file via the dashboard (**Test Machine Signal** section).  
3. System compares signal with the trained model and returns:  
   - **Healthy ✅** (low fault degree)  
   - **Faulty ❌** (high fault degree)  
   - Fault Degree % (confidence indicator).  

---

### 🔴 Step 3: Monitoring  
- Regularly upload new signals at intervals.  
- Dashboard + API keep results stored.  
- Results can be backed up to cloud and displayed in a larger monitoring dashboard.  

---

## 📌 Notes  
- Ensure vibration data is in correct formats (`.zip` for training, `.mat` for testing).  
- Models are stored locally in `models/`.  
- This system can be extended for **real-time streaming data** from sensors.  

---

## 🏁 Next Steps (Optional Enhancements)  
- Add **trend graphs** to visualize health over time.  
- Integrate with **cloud dashboards** (AWS, GCP, Azure).  
- User authentication & multi-user management.  
- Real-time anomaly detection from IoT sensors.  
