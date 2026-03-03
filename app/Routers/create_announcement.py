from fastapi import APIRouter, Depends, Form, File, UploadFile, HTTPException
from sqlalchemy.orm import Session
from typing import List
from PIL import Image, ImageOps
import io
import os
import uuid
from app.Models.database import get_db, Announcement, User
from app.Auth.Sessions import get_session_data, SessionData

router = APIRouter()

UPLOAD_DIR = "images/announcements/"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/")

#--------------------------------------Αποθήκευση ανακοίνωσης---------------------------------------------------
async def create_announcement(title: str = Form(), content: str = Form(), files: List[UploadFile] = File(), db: Session = Depends(get_db), session: SessionData = Depends(get_session_data)):
    user = db.query(User).filter(User.id == session.id).first()
    if not user or user.role != "admin": # Αν δεν είναι Admin
        raise HTTPException(status_code=403, detail="Only admins can create announcements")

        
    saved_paths = []

    for file in files:
        if file.filename:
            try:
                contents = await file.read()
                image = Image.open(io.BytesIO(contents))
            
                if image.mode in ("RGBA", "P"):
                    image = image.convert("RGB")

                target_size = (300, 300)
                image.thumbnail(target_size, Image.Resampling.LANCZOS)

                new_image = Image.new("RGB", target_size, (255, 255, 255))
                
                left = (target_size[0] - image.size[0]) // 2
                top = (target_size[1] - image.size[1]) // 2
                
                new_image.paste(image, (left, top))

                unique_filename = f"{uuid.uuid4()}.jpg"
                file_location = os.path.join(UPLOAD_DIR, unique_filename)

                new_image.save(file_location, "JPEG", quality=90)
                
                saved_paths.append(file_location.replace("\\", "/"))

            except Exception as e:
                print(f"Error processing file {file.filename}: {e}")

    new_announcement = Announcement(Title=title, Content=content, Photos=saved_paths)

    db.add(new_announcement)
    db.commit()
    db.refresh(new_announcement)

    return {"message": "Announcement added successfully!"}