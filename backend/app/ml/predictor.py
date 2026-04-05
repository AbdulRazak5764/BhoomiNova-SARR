import pandas as pd
import joblib
import os

# Paths constants
MODEL_FOLDER = os.path.dirname(__file__)
MODEL_PATH = os.path.join(MODEL_FOLDER, "crop_model.joblib")
LE_CROP_PATH = os.path.join(MODEL_FOLDER, "le_crop.joblib")
LE_TARGET_PATH = os.path.join(MODEL_FOLDER, "le_target.joblib")

def is_model_trained():
    return os.path.exists(MODEL_PATH) and os.path.exists(LE_CROP_PATH) and os.path.exists(LE_TARGET_PATH)

def predict(fertility_score: float, previous_crop: str):
    """Execution of the inference pipeline."""
    if not is_model_trained():
        from .train_model import train
        train()
        
    model = joblib.load(MODEL_PATH)
    le_crop = joblib.load(LE_CROP_PATH)
    le_target = joblib.load(LE_TARGET_PATH)
    
    try:
        # Default fallback if crop is unknown to LabelEncoder
        if previous_crop not in le_crop.classes_:
            encoded_prev = 0 
        else:
            encoded_prev = le_crop.transform([previous_crop])[0]
            
        X_pred = pd.DataFrame({
            'fertility_score': [fertility_score], 
            'previous_crop_encoded': [encoded_prev]
        })
        
        pred_encoded = model.predict(X_pred)[0]
        
        # Estimate suitability based on classification confidence
        prob = model.predict_proba(X_pred)[0]
        suitability = max(prob) * 100
        
        recommendation = le_target.inverse_transform([pred_encoded])[0]
        
        return {
            "recommended_crop": recommendation,
            "suitability_score": round(suitability, 2),
            "suggestion": f"Based on a fertility score of {fertility_score}% and previous crop {previous_crop}, we suggest planting {recommendation}.",
            "timestamp": pd.Timestamp.now().isoformat()
        }
    except Exception as e:
        return {
            "recommended_crop": "Unknown",
            "suitability_score": 0,
            "suggestion": f"Error: {str(e)}"
        }

if __name__ == "__main__":
    test_result = predict(85, "Corn")
    print(f"Test Result: {test_result}")
