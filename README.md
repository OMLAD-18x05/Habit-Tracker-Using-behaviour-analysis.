# Habit ML — Behavioral Pattern Tracker

Full-stack habit tracker with a Python ML backend and React dashboard.

## Stack

| Layer     | Tech                                      |
|-----------|-------------------------------------------|
| Frontend  | React + Vite + Recharts                   |
| Backend   | FastAPI + Uvicorn                         |
| ML Engine | scikit-learn, numpy, statsmodels          |
| DB        | JSON flat-file (easily swappable to SQLite/Postgres) |

## ML Algorithms

| Algorithm                    | Purpose                              |
|------------------------------|--------------------------------------|
| K-Means++ (scikit-learn)     | Weekly behavior archetypes           |
| Logistic Regression          | Tomorrow completion probability      |
| Naive Bayes                  | Day-of-week pattern discovery        |
| CUSUM (custom numpy)         | Change-point detection               |
| Holt's Exp. Smoothing        | 7-day forecast + trend               |
| Pearson Correlation (numpy)  | Habit synergy matrix                 |

## Project Structure

```
habit-ml/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app + CORS
│   │   ├── ml/
│   │   │   ├── __init__.py
│   │   │   ├── pipeline.py      # Master ML runner
│   │   │   ├── clustering.py    # K-Means++
│   │   │   ├── regression.py    # Logistic Regression
│   │   │   ├── forecasting.py   # Holt's Smoothing
│   │   │   ├── changepoint.py   # CUSUM detection
│   │   │   ├── bayes.py         # Naive Bayes day predictor
│   │   │   └── correlation.py   # Pearson synergy matrix
│   │   ├── api/
│   │   │   ├── __init__.py
│   │   │   ├── habits.py        # Habit CRUD routes
│   │   │   └── analysis.py      # ML analysis routes
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   └── schemas.py       # Pydantic models
│   │   └── db.py                # JSON file database
│   ├── data/
│   │   └── habits.json          # Persistent storage
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── main.jsx
    │   ├── App.jsx
    │   ├── components/
    │   │   ├── Sidebar.jsx       # Habit list + add/delete
    │   │   ├── MLDashboard.jsx   # Main analysis view
    │   │   ├── Heatmap.jsx       # Clickable 90-day grid
    │   │   ├── ProbRing.jsx      # SVG probability ring
    │   │   ├── TrendChart.jsx    # Recharts line chart
    │   │   ├── ForecastStrip.jsx # 7-day bar forecast
    │   │   ├── DayBars.jsx       # Naive Bayes bars
    │   │   ├── ClusterBadges.jsx # K-Means week labels
    │   │   └── CorrelationMatrix.jsx
    │   ├── hooks/
    │   │   ├── useHabits.js      # Habit CRUD + state
    │   │   └── useML.js          # ML data fetching
    │   ├── api/
    │   │   └── client.js         # Axios API wrapper
    │   └── types/
    │       └── index.js          # JSDoc type definitions
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## Quick Start

### 1. Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

API docs auto-generated at: http://localhost:8000/docs

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open: http://localhost:5173

### 3. Verify

```bash
curl http://localhost:8000/health
# {"status": "ok"}
```
How to start the app:
1. Backend: `cd c:\Users\OM\OneDrive\Desktop\mini project\Habit_tracker\backend`
`.\venv\Scripts\activate`
`uvicorn app.main:app --reload`

2. Frontend: `cd c:\Users\OM\OneDrive\Desktop\mini project\Habit_tracker\frontend | npm run dev`