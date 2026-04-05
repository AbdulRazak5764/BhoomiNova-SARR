from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os
from app.config.database import engine, Base
from app.routes import auth_routes, land_routes, application_routes, recommendation_routes, user_routes, notification_routes

# Create static directory if not exists
os.makedirs("app/static/uploads", exist_ok=True)

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="BhoomiNova API",
    description="Smart Agriculture Land Leasing and Recommendation System",
    version="1.0.0"
)

# Configure CORS
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "*",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(auth_routes.router)
app.include_router(user_routes.router)
app.include_router(land_routes.router)
app.include_router(application_routes.router)
app.include_router(recommendation_routes.router)
app.include_router(notification_routes.router)

# Mount static files for image uploads
app.mount("/static", StaticFiles(directory="app/static"), name="static")

@app.get("/")
def read_root():
    return {"message": "Welcome to BhoomiNova API."}

if __name__ == "__main__":
    import uvicorn
    # Use Render's assigned port
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run("app.main:app", host="0.0.0.0", port=port, reload=False)
