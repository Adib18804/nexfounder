from typing import List, Optional
from pydantic import BaseModel, EmailStr
from datetime import datetime

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

class UserBase(BaseModel):
    email: Optional[EmailStr] = None
    full_name: Optional[str] = None
    is_active: Optional[int] = 1

class UserCreate(UserBase):
    email: EmailStr
    password: str

class User(UserBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

class StartupIdeaCreate(BaseModel):
    title: str
    description: str

class StartupIdea(BaseModel):
    id: int
    title: str
    description: str
    feasibility_score: Optional[float] = None
    analysis_report: Optional[dict] = None
    created_at: datetime

    class Config:
        from_attributes = True

class PitchDeckCreate(BaseModel):
    company_name: str
    tagline: str
    problem: str
    solution: str
    market: str
    business_model: str
    team: str
    funding_ask: str
    equity: float

class ERPCommand(BaseModel):
    data: List[dict]
    command: str
