from fastapi import APIRouter, Depends, Response
from app.schemas import schemas
from app.services.pitch_deck import pitch_deck_generator

router = APIRouter()

@router.post("/generate")
def generate_pitch_deck(data_in: schemas.PitchDeckCreate):
    pptx_io = pitch_deck_generator.generate(data_in.dict())
    
    return Response(
        content=pptx_io.getvalue(),
        media_type="application/vnd.openxmlformats-officedocument.presentationml.presentation",
        headers={"Content-Disposition": f"attachment; filename={data_in.company_name}_pitch_deck.pptx"}
    )
