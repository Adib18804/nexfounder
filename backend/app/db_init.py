import time
from sqlalchemy.exc import OperationalError
from app.core.db import SessionLocal, engine
from app.models import models
from app.core.security import get_password_hash

def init_db():
    # Wait for database to be ready
    max_retries = 10
    retry_count = 0
    while retry_count < max_retries:
        try:
            models.Base.metadata.create_all(bind=engine)
            break
        except OperationalError:
            retry_count += 1
            print(f"Database not ready yet, retrying... ({retry_count}/{max_retries})")
            time.sleep(2)
    
    db = SessionLocal()
    
    # Create Demo User
    user = db.query(models.User).filter(models.User.email == "demo@nexfounder.ai").first()
    if not user:
        user = models.User(
            email="demo@nexfounder.ai",
            hashed_password=get_password_hash("demo123"),
            full_name="Demo Founder",
        )
        db.add(user)
        db.commit()
        db.refresh(user)

    # Create Demo Business
    business = db.query(models.Business).filter(models.Business.name == "NexFounder Demo").first()
    if not business:
        business = models.Business(
            name="NexFounder Demo",
            industry="Technology",
            description="A platform to help founders build startups.",
            owner_id=user.id
        )
        db.add(business)
        db.commit()
        db.refresh(business)

    # Add Demo Products
    if not db.query(models.Product).filter(models.Product.business_id == business.id).first():
        products = [
            models.Product(name="Basic Plan", price=29.0, inventory=1000, business_id=business.id),
            models.Product(name="Pro Plan", price=99.0, inventory=500, business_id=business.id),
            models.Product(name="Enterprise", price=499.0, inventory=100, business_id=business.id),
        ]
        db.add_all(products)
        db.commit()

    print("Database initialized successfully!")

if __name__ == "__main__":
    init_db()
