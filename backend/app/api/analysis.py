"""
api/analysis.py — ML analysis endpoints.
"""
from fastapi import APIRouter, HTTPException
from app.models.schemas import MLResult, SynergyMatrix, CorrelationPair
from app.ml.pipeline import run_pipeline
from app.ml.correlation import synergy_matrix
from app import db

router = APIRouter(prefix="/analysis", tags=["ml"])


@router.get("/synergy/matrix", response_model=SynergyMatrix)
def get_synergy_matrix():
    """Compute Pearson correlation between all habit pairs."""
    habits = db.load_habits()
    raw = synergy_matrix([{"id": h.id, "logs": [l.model_dump() for l in h.logs]} for h in habits])
    return SynergyMatrix(pairs=[CorrelationPair(**p) for p in raw])


@router.get("/{habit_id}", response_model=MLResult)
def analyse_habit(habit_id: int):
    """Run the full ML pipeline for a single habit."""
    habit = db.get_habit(habit_id)
    if not habit:
        raise HTTPException(status_code=404, detail="Habit not found")
    result = run_pipeline(habit)
    if result is None:
        raise HTTPException(
            status_code=422,
            detail=f"Not enough data — need at least 14 log entries, found {len(habit.logs)}",
        )
    return result
