from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from app.services.recommendation_service import generate_crop_recommendation
from app.models.user_model import User
from app.services.auth_service import get_current_active_user

router = APIRouter(prefix="/api/ml", tags=["ml"])

class RecommendationRequest(BaseModel):
    fertility_score: float
    previous_crop: str

class RecommendationResponse(BaseModel):
    recommended_crop: str
    suitability_score: float
    suggestion: str

@router.post("/recommend", response_model=RecommendationResponse)
def get_crop_recommendation_api(
    request: RecommendationRequest, 
    current_user: User = Depends(get_current_active_user)
):
    try:
        return generate_crop_recommendation(request.fertility_score, request.previous_crop)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"ML Error: {str(e)}")
