from fastapi import APIRouter, Depends, Form, File, UploadFile
from sqlalchemy.orm import Session
from typing import List
from app.Models.database import get_db, inProgressIssues, Category

router = APIRouter()

@router.post("/")
async def Issue_Submission( IssUser: str = Form(), IssCategory: str = Form(), IssTitle: str = Form(), IssContent: str = Form(), IssPictures: List[UploadFile] = File(None), db: Session = Depends(get_db) ):
    count = db.query(inProgressIssues).count()
    saved_paths = []

    if not IssPictures:
        IssPictures = []

    for pic in IssPictures:
        if pic.filename:
            file_location = f"images/issues/{pic.filename}"
  
            with open(file_location, "wb") as f:
                f.write(pic.file.read())

            saved_paths.append(file_location)

    all_categories = db.query(Category).all()
    cat_weights = {cat.title: cat.priority for cat in all_categories}
    cat_priority = cat_weights.get(IssCategory, 5) 

    target_priority = 1

    existing_issues = db.query(inProgressIssues).filter(
        inProgressIssues.priority > 0
    ).order_by(inProgressIssues.priority.asc()).all()

    for issue in existing_issues:
        issue_weight = cat_weights.get(issue.category, 5)
        
        if issue_weight <= cat_priority:
            target_priority = issue.priority + 1
        else:
            break
    
    db.query(inProgressIssues).filter(
        inProgressIssues.priority >= target_priority,
        inProgressIssues.priority > 0 
    ).update(
        {"priority": inProgressIssues.priority + 1},
        synchronize_session=False 
    )

    new_issue = inProgressIssues(
        fromUser = IssUser,
        category = IssCategory, 
        title = IssTitle, 
        content = IssContent, 
        state = "New",
        priority = target_priority,
        photos = saved_paths
    )
    
    db.add(new_issue)
    db.commit()

    return {"message": "Issue added successfully!"}