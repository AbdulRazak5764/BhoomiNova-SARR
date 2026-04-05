from sqlalchemy.orm import Session
from app.models.application_model import Application, ApplicationStatus
from app.models.land_model import Land
from app.schemas.application_schema import ApplicationCreate

def create_application(db: Session, application: ApplicationCreate, farmer_id: int):
    db_app = Application(**application.model_dump(), farmer_id=farmer_id)
    db.add(db_app)
    db.commit()
    db.refresh(db_app)
    return db_app

def get_farmer_applications(db: Session, farmer_id: int):
    return db.query(Application).filter(Application.farmer_id == farmer_id).all()

def get_landowner_applications(db: Session, landowner_id: int):
    return db.query(Application).join(Land).filter(Land.owner_id == landowner_id).all()

def get_application_by_id(db: Session, app_id: int):
    return db.query(Application).filter(Application.id == app_id).first()

def update_application_status(db: Session, app: Application, status: ApplicationStatus, land: Land):
    app.status = status
    if status == ApplicationStatus.ACCEPTED:
        # Reject others
        other_apps = db.query(Application).filter(
            Application.land_id == land.id, 
            Application.id != app.id, 
            Application.status == ApplicationStatus.PENDING
        ).all()
        for other in other_apps:
            other.status = ApplicationStatus.REJECTED
        land.status = "OCCUPIED"
        
    db.commit()
    db.refresh(app)
    return app
