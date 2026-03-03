from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import or_
from app.Models.database import get_db, User
from pydantic import BaseModel
from app.Auth.Sessions import get_session_data, SessionData

router = APIRouter()

#--------------------------------------Εμφάνιση συγκεκριμένου χρήστη----------------------------------------

@router.get("/{user_id}")

def get_user(user_id: int, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user


#--------------------------------------Επεξεργασία συγκεκριμένου χρήστη---------------------------------------

class UserUpdate(BaseModel):
    name: str
    surname: str
    email: str
    username: str
    password: str
    country: str
    city: str
    address: str
    role: str

@router.put("/update/{user_id}")

def update_user(user_id: int, user_data: UserUpdate, db: Session = Depends(get_db), session: SessionData = Depends(get_session_data)):
    requester = db.query(User).filter(User.id == session.id).first()

    if requester.role != "admin":
        raise HTTPException(status_code=403, detail="Permission denied. Only admins can edit users.")

    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    user.name = user_data.name
    user.surname = user_data.surname
    user.email = user_data.email
    user.username = user_data.username
    user.password = user_data.password
    user.country = user_data.country
    user.city = user_data.city
    user.address = user_data.address
    user.role = user_data.role

    db.commit()
    db.refresh(user)
    return {"message": "User updated successfully"}


#--------------------------------------Διαγραφή χρήστη---------------------------------------

@router.delete("/delete/{user_id}")

def delete_user(user_id: int, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    db.delete(user)
    db.commit()
    return {"message": "User deleted"}