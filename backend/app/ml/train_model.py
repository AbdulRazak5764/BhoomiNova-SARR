import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
import joblib
import os

# Paths constants
MODEL_FOLDER = os.path.dirname(__file__)
MODEL_PATH = os.path.join(MODEL_FOLDER, "crop_model.joblib")
LE_CROP_PATH = os.path.join(MODEL_FOLDER, "le_crop.joblib")
LE_TARGET_PATH = os.path.join(MODEL_FOLDER, "le_target.joblib")

def generate_dummy_data(n_samples=1000):
    """Generates a synthetic dataset for training."""
    np.random.seed(42)
    previous_crops = ['Wheat', 'Corn', 'Rice', 'Soybeans', 'Fallow']
    
    data = {
        'fertility_score': np.random.uniform(20, 100, n_samples),
        'previous_crop': np.random.choice(previous_crops, n_samples),
    }
    
    df = pd.DataFrame(data)
    
    recommendations = []
    for _, row in df.iterrows():
        score = row['fertility_score']
        prev = row['previous_crop']
        
        target = 'Wheat'
        if score > 75:
            target = 'Soybeans' if prev in ['Wheat', 'Corn'] else 'Rice'
        elif score > 50:
            target = 'Corn' if prev == 'Rice' else 'Wheat'
        else:
            target = 'Fallow'
            
        recommendations.append(target)

    # Adding a bit of noise
    noisy_recommendations = [r if np.random.rand() > 0.1 else np.random.choice(previous_crops) for r in recommendations]
    df['recommended_crop'] = noisy_recommendations
    return df

def train():
    """Execution of the training pipeline."""
    print("🚀 Starting ML Pipeline training...")
    df = generate_dummy_data()
    
    le_crop = LabelEncoder()
    le_target = LabelEncoder()
    
    df['previous_crop_encoded'] = le_crop.fit_transform(df['previous_crop'])
    y = le_target.fit_transform(df['recommended_crop'])
    X = df[['fertility_score', 'previous_crop_encoded']]
    
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X, y)
    
    # Save artifacts
    joblib.dump(model, MODEL_PATH)
    joblib.dump(le_crop, LE_CROP_PATH)
    joblib.dump(le_target, LE_TARGET_PATH)
    
    print(f"✅ Model saved to {MODEL_PATH}")
    return True

if __name__ == "__main__":
    train()
