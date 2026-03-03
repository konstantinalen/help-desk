from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.Models.database import get_db, User
from app.Auth.Sessions import get_session_data, SessionData

router = APIRouter()

@router.get("/")
async def view_profile(session: SessionData = Depends(get_session_data), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == session.id).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    return {
        "username": user.username,
        "email": user.email,
        "name": user.name,
        "id": user.id,
        "role": user.role
    }