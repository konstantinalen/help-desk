from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import or_
from app.Models.database import get_db, User

router = APIRouter()

#--------------------------------------Εμφάνιση συγκεκριμένου χρήστη----------------------------------------

@router.get("/{user_id}")

def get_user(user_id: int, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user