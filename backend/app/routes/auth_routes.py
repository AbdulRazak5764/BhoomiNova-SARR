from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from fastapi.security import OAuth2PasswordRequestForm
from app.config.database import get_db
from app.models.user_model import User
from app.schemas.user_schema import UserCreate, UserOut
from app.schemas.auth_schema import Token
from app.services.auth_service import get_password_hash, verify_password, create_access_token
from app.services.notification_service import push_notification
from app.utils.helpers import StandardResponse, format_response, logger

router = APIRouter(prefix="/api/auth", tags=["auth"])

@router.post("/register", response_model=StandardResponse[UserOut])
def register(user: UserCreate, db: Session = Depends(get_db)):
    logger.info(f"Register attempt for email: {user.email}")
    db_user = db.query(User).filter(User.email == user.email).first()
    if db_user:
        logger.warning(f"Registration failed - Email {user.email} already registered")
        raise HTTPException(status_code=400, detail="Email already registered")
    
    db_phone = db.query(User).filter(User.phone == user.phone).first()
    if db_phone:
        logger.warning(f"Registration failed - Phone {user.phone} already registered")
        raise HTTPException(status_code=400, detail="Phone already registered")

    hashed_password = get_password_hash(user.password)
    new_user = User(
        name=user.name,
        phone=user.phone,
        email=user.email,
        password_hash=hashed_password,
        role=user.role,
        location=user.location
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    logger.info(f"User {user.email} successfully registered")
    push_notification(new_user.id, "Welcome to BhoomiNova!")
    return format_response(True, "User registered successfully", new_user)

@router.post("/login", response_model=StandardResponse[Token])
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    logger.info(f"Login attempt for user: {form_data.username}")
    user = db.query(User).filter(User.email == form_data.username).first()
    if not user or not verify_password(form_data.password, user.password_hash):
        logger.warning(f"Login failed - Incorrect credentials for {form_data.username}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
        
    access_token = create_access_token(data={"sub": user.email, "role": user.role.value})
    logger.info(f"User {form_data.username} successfully logged in")
    return format_response(True, "Login successful", {"access_token": access_token, "token_type": "bearer"})
