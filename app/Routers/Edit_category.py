from fastapi import APIRouter, Depends, Form, File, UploadFile
from sqlalchemy.orm import Session
from typing import List
from app.Models.database import get_db, Category

router = APIRouter()

@router.post("/")
async def Edit_category( Go: str = Form(), priority: str = Form(), db: Session = Depends(get_db) ):
    
    current = db.query(Category).filter(Category.priority == priority).first()
    count = db.query(Category).count()

    if not current:
        return {"error": "Database ansychronized"}
    
    if Go == "Up":

        if ((int(current.priority) - 1) > count):
            return {"error": "Can't go up"}

        target = db.query(Category).filter(Category.priority == int(priority) - 1).first()

    elif Go == "Down":

        if ((int(current.priority) + 1) < 1):
            return {"error": "Can't go down"}
        
        target = db.query(Category).filter(Category.priority == int(priority) + 1).first()

    if not target:
        return {"error": "Target issue not found"}
    
    current.priority, target.priority = (target.priority, current.priority)

    db.commit()
    return {"status": "ok"}