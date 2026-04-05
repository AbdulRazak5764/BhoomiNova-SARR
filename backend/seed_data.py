import os
import sys

# Add the current directory so app can be imported
sys.path.append(os.getcwd())

from app.config.database import SessionLocal, Base, engine
from app.models.user_model import User, RoleEnum
from app.models.land_model import Land, LandStatusEnum
from app.services.auth_service import get_password_hash

def seed():
    # Create tables
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    
    try:
        # 1. Create a Farmer Admin
        farmer_email = "farmer@gmail.com"
        if not db.query(User).filter(User.email == farmer_email).first():
            hashed_pw = get_password_hash("password")
            farmer = User(
                name="Rajesh Farmer",
                email=farmer_email,
                phone="9876543210",
                password_hash=hashed_pw,
                role=RoleEnum.FARMER,
                location="Kurnool"
            )
            db.add(farmer)
            print(f"Created Farmer: {farmer_email}")

        # 2. Create a Landowner
        owner_email = "owner@gmail.com"
        existing_owner = db.query(User).filter(User.email == owner_email).first()
        if not existing_owner:
            owner = User(
                name="Somu Landowner",
                email=owner_email,
                phone="1234567890",
                password_hash=get_password_hash("password"),
                role=RoleEnum.LANDOWNER,
                location="Anantapur"
            )
            db.add(owner)
            db.commit()
            db.refresh(owner)
            print(f"Created Owner: {owner_email}")
            existing_owner = owner

        # 3. Add Some Sample Land for the Owner
        if db.query(Land).count() == 0:
            lands = [
                Land(
                    owner_id=existing_owner.id,
                    size=10.5,
                    location="Green Valley, Kurnool",
                    previous_crop="Wheat",
                    season="Kharif",
                    price=25000,
                    fertility_score=85.0,
                    status=LandStatusEnum.AVAILABLE
                ),
                Land(
                    owner_id=existing_owner.id,
                    size=5.0,
                    location="Highland Farm, Guntur",
                    previous_crop="Cotton",
                    season="Rabi",
                    price=15000,
                    fertility_score=65.0,
                    status=LandStatusEnum.AVAILABLE
                ),
                Land(
                    owner_id=existing_owner.id,
                    size=20.0,
                    location="Riverfront Acres, Vijayawada",
                    previous_crop="Rice",
                    season="Kharif",
                    price=50000,
                    fertility_score=92.0,
                    status=LandStatusEnum.AVAILABLE
                )
            ]
            db.add_all(lands)
            print("Added 3 demo land properties.")

        db.commit()
        print("Seeding complete!")
    except Exception as e:
        import traceback
        traceback.print_exc()
        print(f"Seeding error: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed()
