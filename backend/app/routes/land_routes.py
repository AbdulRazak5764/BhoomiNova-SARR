from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from typing import List
import os
import uuid
from app.config.database import get_db
from app.models.user_model import User, RoleEnum
from app.schemas.land_schema import LandCreate, LandUpdate, LandOut, SavedLandOut
from app.services.auth_service import get_current_active_user
from app.services import land_service
from app.utils.file_upload import save_upload_file
from app.utils.helpers import StandardResponse, format_response, logger

router = APIRouter(prefix="/api/lands", tags=["lands"])

@router.post("", response_model=StandardResponse[LandOut])
def create_land(land: LandCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_active_user)):
    logger.info(f"User {current_user.id} attempting to create land")
    if current_user.role != RoleEnum.LANDOWNER:
        logger.warning(f"User {current_user.id} denied land creation - Role: {current_user.role}")
        raise HTTPException(status_code=403, detail="Only landowners can add land")
        
    new_land = land_service.create_land(db, land, current_user.id)
    logger.info(f"Land {new_land.id} successfully created by {current_user.id}")
    return format_response(True, "Land created successfully", new_land)

@router.put("/{land_id}", response_model=StandardResponse[LandOut])
def update_land(land_id: int, land_update: LandUpdate, db: Session = Depends(get_db), current_user: User = Depends(get_current_active_user)):
    logger.info(f"User {current_user.id} attempting to update land {land_id}")
    if current_user.role != RoleEnum.LANDOWNER:
        raise HTTPException(status_code=403, detail="Only landowners can update lands")
    
    land = land_service.get_land_by_id(db, land_id)
    if not land:
        raise HTTPException(status_code=404, detail="Land not found")
        
    if land.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="You can only update your own lands")
        
    updated = land_service.update_land(db, land, land_update)
    logger.info(f"Land {land_id} successfully updated by {current_user.id}")
    return format_response(True, "Land updated successfully", updated)

@router.post("/upload")
async def upload_land_image(file: UploadFile = File(...), current_user: User = Depends(get_current_active_user)):
    logger.info(f"User {current_user.id} requested land image upload")
    if current_user.role != RoleEnum.LANDOWNER:
        raise HTTPException(status_code=403, detail="Only landowners can upload images")
    
    file_url = await save_upload_file(file, destination="app/static/uploads")
    logger.info(f"Land image uploaded to {file_url} for user {current_user.id}")
    # Returns raw string because front-end might expect simple json based on previous routes
    return format_response(True, "Image uploaded", {"filename": file_url})

@router.get("", response_model=StandardResponse[List[LandOut]])
def get_all_lands(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    logger.info(f"Fetching all available lands. Skip: {skip}, Limit: {limit}")
    lands = land_service.get_all_available_lands(db, skip, limit)
    return format_response(True, "Available lands retrieved", lands)

@router.get("/mine", response_model=StandardResponse[List[LandOut]])
def get_my_lands(db: Session = Depends(get_db), current_user: User = Depends(get_current_active_user)):
    if current_user.role != RoleEnum.LANDOWNER:
        logger.warning(f"User {current_user.id} denied viewing lands - Role: {current_user.role}")
        raise HTTPException(status_code=403, detail="Only landowners have lands")
        
    lands = land_service.get_lands_by_owner(db, current_user.id)
    logger.info(f"Retrieved {len(lands)} lands for user {current_user.id}")
    return format_response(True, "Your lands retrieved", lands)

@router.get("/saved", response_model=StandardResponse[List[SavedLandOut]])
def get_saved_lands(db: Session = Depends(get_db), current_user: User = Depends(get_current_active_user)):
    if current_user.role != RoleEnum.FARMER:
        raise HTTPException(status_code=403, detail="Only farmers can save lands")
        
    saved = land_service.get_saved_lands_for_farmer(db, current_user.id)
    return format_response(True, "Saved lands retrieved", saved)

@router.post("/{land_id}/save", response_model=StandardResponse[SavedLandOut])
def save_land(land_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_active_user)):
    logger.info(f"User {current_user.id} attempting to save land {land_id}")
    if current_user.role != RoleEnum.FARMER:
        raise HTTPException(status_code=403, detail="Only farmers can save lands")
    
    land = land_service.get_land_by_id(db, land_id)
    if not land:
        raise HTTPException(status_code=404, detail="Land not found")
        
    existing_saved = db.query(land_service.SavedLand).filter(
        land_service.SavedLand.land_id == land_id, 
        land_service.SavedLand.farmer_id == current_user.id
    ).first()
    
    if existing_saved:
        raise HTTPException(status_code=400, detail="Already saved")
        
    saved = land_service.save_land_for_farmer(db, land_id, current_user.id)
    logger.info(f"User {current_user.id} successfully saved land {land_id}")
    return format_response(True, "Land saved successfully", saved)

@router.delete("/saved/{saved_id}", response_model=StandardResponse[dict])
def remove_saved_land(saved_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_active_user)):
    logger.info(f"User {current_user.id} attempting to remove saved land {saved_id}")
    if current_user.role != RoleEnum.FARMER:
        raise HTTPException(status_code=403, detail="Only farmers can remove saved lands")
    
    success = land_service.remove_saved_land(db, saved_id, current_user.id)
    if not success:
        logger.warning(f"Remove saved land failed for User {current_user.id} - Not found or unauthorized")
        raise HTTPException(status_code=404, detail="Saved land not found or unauthorized")
        
    logger.info(f"User {current_user.id} removed saved land {saved_id}")
    return format_response(True, "Removed successfully", {"message": "Removed successfully"})
