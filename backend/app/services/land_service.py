from sqlalchemy.orm import Session
from app.models.land_model import Land
from app.models.saved_model import SavedLand
from app.schemas.land_schema import LandCreate, LandUpdate

def create_land(db: Session, land: LandCreate, owner_id: int):
    db_land = Land(**land.model_dump(), owner_id=owner_id)
    db.add(db_land)
    db.commit()
    db.refresh(db_land)
    return db_land

def update_land(db: Session, land: Land, land_update: LandUpdate):
    update_data = land_update.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(land, key, value)
    db.commit()
    db.refresh(land)
    return land

def get_all_available_lands(db: Session, skip: int = 0, limit: int = 100):
    return db.query(Land).filter(Land.status == "AVAILABLE").offset(skip).limit(limit).all()

def get_lands_by_owner(db: Session, owner_id: int):
    return db.query(Land).filter(Land.owner_id == owner_id).all()

def get_land_by_id(db: Session, land_id: int):
    return db.query(Land).filter(Land.id == land_id).first()

def save_land_for_farmer(db: Session, land_id: int, farmer_id: int):
    saved = SavedLand(land_id=land_id, farmer_id=farmer_id)
    db.add(saved)
    db.commit()
    db.refresh(saved)
    return saved

def remove_saved_land(db: Session, saved_id: int, farmer_id: int):
    saved = db.query(SavedLand).filter(SavedLand.id == saved_id, SavedLand.farmer_id == farmer_id).first()
    if saved:
        db.delete(saved)
        db.commit()
        return True
    return False

def get_saved_lands_for_farmer(db: Session, farmer_id: int):
    return db.query(SavedLand).filter(SavedLand.farmer_id == farmer_id).all()
