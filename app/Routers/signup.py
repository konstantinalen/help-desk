from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.Scemas.User import UserDataSignUp
from sqlalchemy import create_engine, Column, Integer, String
from app.Models.database import Base, engine, get_db, User

router = APIRouter()

@router.post("/")

def create_user(user: UserDataSignUp, db: Session = Depends(get_db)):
    existing_user = db.query(User).filter(User.username == user.username).first()

    if existing_user:
        raise HTTPException(status_code=400, detail="User already exists")

    new_user = User(
        name = user.name,
        surname = user.surname,
        country = user.country,
        city = user.city,
        address = user.address,
        email = user.email,
        username = user.username,
        password = user.password,
        role = user.role if user.role else "PENDING"
    )
    
    db.add(new_user)
    db.commit()
    return {"message": "Successfull register!"}