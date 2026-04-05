import os
import uuid
import shutil
from fastapi import UploadFile, HTTPException

async def save_upload_file(file: UploadFile, destination: str = "app/static/uploads") -> str:
    """
    Saves an uploaded file to the specified destination directory.
    Returns the relative URL path to be stored in the database.
    """
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file provided")

    # Ensure destination directory exists
    os.makedirs(destination, exist_ok=True)

    # Generate unique filename to prevent collisions
    file_ext = file.filename.split('.')[-1]
    file_name = f"{uuid.uuid4()}.{file_ext}"
    file_path = os.path.join(destination, file_name)

    # Save file
    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
    except Exception as e:
        raise HTTPException(status_code=500, detail="Could not save file")
    finally:
        file.file.close()

    # Determine URL path
    # Assuming app/static corresponds to /static in the fastAPI mount
    parts = destination.split('/')
    if "static" in parts:
        static_idx = parts.index("static")
        url_base = "/" + "/".join(parts[static_idx:])
        return f"{url_base}/{file_name}"
    
    return f"/{destination}/{file_name}"
