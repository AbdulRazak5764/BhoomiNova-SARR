# BhoomiNova - Smart Agriculture Land Leasing Hub

A complete full-stack platform designed to bridge the gap between Farmers and Landowners. Allows seamless land leasing, application tracking, and an integrated Machine Learning model that predicts crop suitability based on advanced soil fertility algorithms.

## Features

- **JWT Role-Based Auth**: Securely login as a Farmer or Landowner.
- **Landowner Tools**: List lands, upload real property photos, track lands, and instantly accept/reject incoming bids.
- **Farmer Tools**: Browse a modern grid of properties, check AI-powered Crop Recommendations, and apply.
- **Machine Learning**: `scikit-learn` Random Forest dynamically estimates suitability scores out of 100% and recommends crop rotations.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Lucide Icons
- **Backend**: FastAPI, PyMySQL, SQLAlchemy, scikit-learn
- **Database**: MySQL (Auto-bootstraps schema)

---

## 🚀 Step-by-Step Setup

### Prerequisites
- Python 3.9+
- Node.js v16+
- A running MySQL server on `localhost:3306` with credentials `root:root`.

### 1. Starting the Backend
The backend application automatically provisions the `bhoominova_db` natively via `PyMySQL` on startup.

```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate | Mac/Linux: source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload
```
*Your API is now actively listening on `http://localhost:8000`*

### 2. Starting the Frontend

```bash
cd frontend
npm install
npm run dev
```
*Your UI is now actively rendering dynamically on `http://localhost:5173`*

Enjoy the platform!
