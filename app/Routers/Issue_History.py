from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import or_
from pydantic import BaseModel
from app.Models.database import get_db, inProgressIssues, User
from app.Auth.Sessions import get_session_data, SessionData

router = APIRouter()


#--------------------------------------Ανάκτηση αιτημάτων σε εξέλιξη--------------------------------------------------------

@router.get("/inProgress")

def get_issues_in_progress(session: SessionData = Depends(get_session_data), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == session.id).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    return db.query(inProgressIssues).filter(
    or_(inProgressIssues.state == "In Progress", inProgressIssues.state == "New"), inProgressIssues.fromUser == user.username).all()

#--------------------------------------Ανάκτηση ολοκληρωμένων αιτημάτων------------------------------------------------------

@router.get("/resolved")

def get_resolved_issues(session: SessionData = Depends(get_session_data), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == session.id).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    return db.query(inProgressIssues).filter(inProgressIssues.state == "Resolved", inProgressIssues.fromUser == user.username).all()