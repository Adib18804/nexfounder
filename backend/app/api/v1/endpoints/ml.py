from fastapi import APIRouter
from app.ml.scoring import scorer

router = APIRouter()

@router.get("/forecast")
def get_forecast():
    # Mock forecasting
    return {
        "revenue_projection": [1000, 1200, 1500, 2000, 2500],
        "growth_rate": "20%",
        "market_sentiment": "Positive"
    }
