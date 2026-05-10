from fastapi import APIRouter
from app.api.v1.endpoints import auth, users, ideas, erp, pitch_deck, ml

api_router = APIRouter()
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(ideas.router, prefix="/ideas", tags=["ideas"])
api_router.include_router(erp.router, prefix="/erp", tags=["erp"])
api_router.include_router(pitch_deck.router, prefix="/pitch-deck", tags=["pitch-deck"])
api_router.include_router(ml.router, prefix="/ml", tags=["ml"])
