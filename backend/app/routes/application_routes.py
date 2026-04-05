from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.config.database import get_db
from app.models.user_model import User, RoleEnum
from app.schemas.application_schema import ApplicationCreate, ApplicationOut, ApplicationStatusUpdate
from app.services.auth_service import get_current_active_user
from app.services import application_service, land_service
from app.services.notification_service import push_notification
from app.utils.helpers import StandardResponse, format_response, logger

router = APIRouter(prefix="/api/applications", tags=["applications"])

@router.post("", response_model=StandardResponse[ApplicationOut])
async def apply_for_land(application: ApplicationCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_active_user)):
    logger.info(f"User {current_user.id} applying for land {application.land_id}")
    if current_user.role != RoleEnum.FARMER:
        raise HTTPException(status_code=403, detail="Only farmers can apply")
        
    land = land_service.get_land_by_id(db, application.land_id)
    if not land or land.status != "AVAILABLE":
        raise HTTPException(status_code=400, detail="Land not found or not available")
        
    # Check if already applied
    existing_apps = application_service.get_farmer_applications(db, current_user.id)
    if any(app.land_id == land.id for app in existing_apps):
        logger.warning(f"User {current_user.id} rejected application - already applied to {land.id}")
        raise HTTPException(status_code=400, detail="You have already applied")

    new_app = application_service.create_application(db, application, current_user.id)
    logger.info(f"Application {new_app.id} successfully created")
    await push_notification(land.owner_id, f"You have a new application for land ID {land.id}", "NEW_APPLICATION")
    return format_response(True, "Application submitted successfully", new_app)

@router.get("/mine", response_model=StandardResponse[List[ApplicationOut]])
def get_my_applications(db: Session = Depends(get_db), current_user: User = Depends(get_current_active_user)):
    logger.info(f"User {current_user.id} retrieving their applications")
    if current_user.role == RoleEnum.FARMER:
        apps = application_service.get_farmer_applications(db, current_user.id)
        return format_response(True, "Farmer applications retrieved", apps)
    else:
        apps = application_service.get_landowner_applications(db, current_user.id)
        return format_response(True, "Landowner applications retrieved", apps)

@router.put("/{app_id}/status", response_model=StandardResponse[ApplicationOut])
async def update_application_status(app_id: int, status_update: ApplicationStatusUpdate, db: Session = Depends(get_db), current_user: User = Depends(get_current_active_user)):
    logger.info(f"User {current_user.id} attempting to update application {app_id} status to {status_update.status}")
    if current_user.role != RoleEnum.LANDOWNER:
        raise HTTPException(status_code=403, detail="Only landowners can update status")

    app = application_service.get_application_by_id(db, app_id)
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")

    land = land_service.get_land_by_id(db, app.land_id)
    if land.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    updated_app = application_service.update_application_status(db, app, status_update.status, land)
    logger.info(f"Application {app_id} successfully updated to {status_update.status}")
    await push_notification(app.farmer_id, f"Your application for land ID {land.id} was {status_update.status.value}", "STATUS_UPDATE")
    return format_response(True, f"Application status updated to {status_update.status.value}", updated_app)
