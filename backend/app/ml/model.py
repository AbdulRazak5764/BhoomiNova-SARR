from .predictor import predict
from .train_model import train

def get_recommendation(fertility_score: float, previous_crop: str):
    """
    Inference entry point.
    """
    return predict(fertility_score, previous_crop)

def run_training():
    """
    Training pipeline entry point.
    """
    return train()

if __name__ == "__main__":
    # If run directly, perform training
    run_training()
    print("Test recommendation:", get_recommendation(85.0, "Corn"))
