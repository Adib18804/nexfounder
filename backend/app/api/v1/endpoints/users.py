from fastapi import APIRouter
router = APIRouter()
@router.get("/me")
def get_me():
    return {"email": "user@example.com", "full_name": "Demo User"}
