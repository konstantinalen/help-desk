from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import or_
from app.Models.database import get_db, User
from app.Auth.Sessions import get_session_data, SessionData

router = APIRouter()

def check_admin_rights(session: SessionData, db: Session):
    user = db.query(User).filter(User.id == session.id).first()
    if not user or user.role != "admin":
        raise HTTPException(status_code=403, detail="Access denied. Admins only.")

#--------------------------------------Ανακτηση χρηστών σε αναμονή----------------------------------------

@router.get("/requests")

def get_pending_users(db: Session = Depends(get_db), session: SessionData = Depends(get_session_data)):
    check_admin_rights(session, db)

    return db.query(User).filter(User.role == "PENDING").all()


#--------------------------------------Έγκριση χρηστών---------------------------------------------------

@router.put("/accept/{user_id}")

def accept_user(user_id: int, db: Session = Depends(get_db), session: SessionData = Depends(get_session_data)):
    check_admin_rights(session, db)

    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    user.role = "user" 
    db.commit()
    return {"message": "User approved"}


#--------------------------------------Απόρριψη και διαγραφή χρηστών----------------------------------------

@router.delete("/decline/{user_id}")

def decline_user(user_id: int, db: Session = Depends(get_db), session: SessionData = Depends(get_session_data)):
    check_admin_rights(session, db)
    
    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    db.delete(user)
    db.commit()
    return {"message": "User declined"}


#--------------------------------------Ανάκτηση όλων των χρηστών----------------------------------------

@router.get("/all")

def get_all_users(db: Session = Depends(get_db)):
    return db.query(User).filter(or_(User.role == "user", User.role == "admin", User.role == "technician")).all()