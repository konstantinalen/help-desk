from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import or_
from pydantic import BaseModel
from app.Auth.Sessions import get_session_data, SessionData
from app.Models.database import get_db, inProgressIssues, User

router = APIRouter()



#--------------------------------------Ανάκτηση τεχνικών--------------------------------------------------------

@router.get("/technicians/all")

def get_technicians(db: Session = Depends(get_db)):
    technicians = db.query(User).filter(User.role == "technician").all()
    return technicians


#--------------------------------------Ανάκτηση ρόλου--------------------------------------------------------


@router.get("/me")

async def view_profile(session: SessionData = Depends(get_session_data), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == session.id).first()
    
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    return {
        "username": user.username,
        "role": user.role 
    }

#--------------------------------------Εμφάνιση συγκεκριμένου αιτήματος----------------------------------------

@router.get("/{request_id}")

def get_user(request_id: int, db: Session = Depends(get_db)):
    request = db.query(inProgressIssues).filter(inProgressIssues.id == request_id).first()
    if not request:
        raise HTTPException(status_code=404, detail="Request not found")

    user_info = db.query(User).filter(User.username == request.fromUser).first()

    if user_info:
        request.fromUser = f"{user_info.name} {user_info.surname}"

    return request


#--------------------------------------Αποθήκευση τεχνικού για συγκεκριμένο αίτημα-------------------------------

class TechnicianUpdate(BaseModel):
    technician_username: str

@router.put("/update_technician/{request_id}")

def update_issue_technician(request_id: int, update_data: TechnicianUpdate, db: Session = Depends(get_db)):
    issue = db.query(inProgressIssues).filter(inProgressIssues.id == request_id).first()
    
    if not issue:
        raise HTTPException(status_code=404, detail="Issue not found")
    
    if update_data.technician_username:
        issue.technician = update_data.technician_username
    else:
        issue.technician = None
    
    db.commit()
    return {"message": "Technician updated successfully"}

#--------------------------------------Επεξεργασία κατάστασης αιτήματος-------------------------------

class stateUpdate(BaseModel):
    state: str

@router.put("/update_state/{request_id}")

def update_state(request_id: int, update_data: stateUpdate, db: Session = Depends(get_db)):
    issue = db.query(inProgressIssues).filter(inProgressIssues.id == request_id).first()
    
    if not issue:
        raise HTTPException(status_code=404, detail="Issue not found")
    
    new_state = update_data.state
    
    active_states = ["New", "In Progress"]
    
    if issue.state in active_states and new_state not in active_states:
        old_priority = issue.priority
        
        issue.priority = 0
        
        if old_priority is not None and old_priority > 0:
            db.query(inProgressIssues).filter(
                inProgressIssues.priority > old_priority
            ).update(
                {"priority": inProgressIssues.priority - 1},
                synchronize_session=False 
            )

    if new_state:
        issue.state = new_state
    else:
        issue.state = None
    
    db.commit()
    return {"message": "State updated successfully"}

#--------------------------------------Αποθήκευση σχολίου για συγκεκριμένο αίτημα-------------------------------

class CommentUpdate(BaseModel):
    comment_text: str

@router.put("/update_comment/{request_id}")

def update_issue_comment(request_id: int, comment_data: CommentUpdate, db: Session = Depends(get_db)):
    
    issue = db.query(inProgressIssues).filter(inProgressIssues.id == request_id).first()
    
    if not issue:
        raise HTTPException(status_code=404, detail="Issue not found")
    
    issue.comments = comment_data.comment_text
    
    db.commit()
    return {"message": "Comment updated successfully"}