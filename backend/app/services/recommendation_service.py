from app.ml.model import get_recommendation

def generate_crop_recommendation(fertility_score: float, previous_crop: str):
    """
    Wrapper around the ML model inference function to keep the service layer abstracted.
    """
    try:
        result = get_recommendation(fertility_score, previous_crop)
        return result
    except Exception as e:
        return {
            "recommended_crop": "Unknown",
            "suitability_score": 0,
            "suggestion": f"ML Error: {str(e)}"
        }
