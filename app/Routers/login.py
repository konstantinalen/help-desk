from fastapi import APIRouter, Depends, HTTPException, Response
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session
from uuid import uuid4
from app.Scemas.User import UserDataLogIn
from app.Models.database import Base, engine, get_db, User
from app.Auth.Sessions import Backend, Cookie, SessionData

router = APIRouter()

@router.post("/")
async def login_user(credentials: UserDataLogIn, db: Session = Depends(get_db)):

    user = db.query(User).filter(User.username == credentials.username).first()

    if not user:
        raise HTTPException(status_code=401, detail="Wrong username or password")

    if user.password != credentials.password:
        raise HTTPException(status_code=401, detail="Wrong username or password")
    
    if user.role == 'PENDING':
        raise HTTPException(status_code=401, detail="Your account is pending")

    SessionId = uuid4()
    Data = SessionData(id = user.id, username = user.username, role = user.role)
    await Backend.create(SessionId, Data)

    response = JSONResponse({
        "message": "Successfull login",
        "username": user.username,
        "role": user.role
    })
    
    Cookie.attach_to_response(response, SessionId)

   
    return response