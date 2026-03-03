from fastapi import APIRouter, Depends, Form, File, UploadFile
from sqlalchemy.orm import Session
from typing import List
from app.Models.database import get_db, Announcement, inProgressIssues, Category

router = APIRouter()

#--------------------------------------Ανάκτηση ανακοινώσεων-----------------------------------------

@router.get("/announcements")

def get_announceents(db: Session = Depends(get_db)):
    return db.query(Announcement).all()


#--------------------------------------Ανάκτηση αιτημάτων-------------------------------------------

@router.get("/issues")

def get_issues(db: Session = Depends(get_db)):
    return db.query(inProgressIssues).all()

#--------------------------------------Ανάκτηση κατηγοριών-------------------------------------------

@router.get("/categories")

def get_categories(db: Session = Depends(get_db)):
    return db.query(Category).all()
