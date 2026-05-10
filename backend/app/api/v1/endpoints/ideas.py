from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.db import get_db
from app.models import models
from app.schemas import schemas
from app.ai.validator import idea_validator
from app.ml.scoring import scorer

router = APIRouter()

@router.post("/", response_model=schemas.StartupIdea)
async def create_idea(
    idea_in: schemas.StartupIdeaCreate, 
    db: Session = Depends(get_db)
):
    # Get AI validation
    ai_report = await idea_validator.validate(idea_in.description)
    
    # Get ML scoring (mocking industry/location/market/competition/capital for now)
    ml_result = scorer.predict(0, 0, 8, 4, 50000)
    
    db_idea = models.StartupIdea(
        title=idea_in.title,
        description=idea_in.description,
        feasibility_score=ml_result["feasibility_score"],
        analysis_report={**ai_report, **ml_result},
        user_id=1 # Mock user ID
    )
    db.add(db_idea)
    db.commit()
    db.refresh(db_idea)
    return db_idea

@router.get("/", response_model=List[schemas.StartupIdea])
def get_ideas(db: Session = Depends(get_db)):
    return db.query(models.StartupIdea).all()
