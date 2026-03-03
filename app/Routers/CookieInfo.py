from fastapi import APIRouter,Depends, FastAPI, Cookie, HTTPException
from app.Auth.Sessions import Backend, Cookie, SessionData

from sqlalchemy.orm import Session

router = APIRouter()

@router.get("/me")
async def Inform(session=Depends(Cookie)):
    
    if not session:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    Info = await Backend.read(session)

    if Info is None:
        raise HTTPException(status_code=401, detail="Not authenticated")

    return {"username": Info.username, "role": Info.role}