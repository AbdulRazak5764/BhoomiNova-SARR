from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.orm import Session
from app.schemas.user_schema import UserOut
from app.services.auth_service import get_current_active_user
from app.models.user_model import User
from app.config.database import get_db
from app.utils.file_upload import save_upload_file
from app.utils.helpers import StandardResponse, format_response, logger

router = APIRouter(prefix="/api/users", tags=["users"])

@router.get("/me", response_model=StandardResponse[UserOut])
def read_users_me(current_user: User = Depends(get_current_active_user)):
    logger.info(f"User {current_user.email} grabbed their profile")
    return format_response(True, "User profile retrieved", current_user)

@router.post("/profile-image", response_model=StandardResponse[UserOut])
async def upload_profile_image(
    file: UploadFile = File(...), 
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    logger.info(f"User {current_user.email} uploading profile image")
    try:
        file_url = await save_upload_file(file, destination="app/static/profiles")
    except Exception as e:
        logger.error(f"Failed to upload profile image for user {current_user.email}: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))
        
    current_user.profile_photo = file_url
    db.commit()
    db.refresh(current_user)
    
    logger.info(f"User {current_user.email} successfully updated profile image")
    return format_response(True, "Profile image updated successfully", current_user)
