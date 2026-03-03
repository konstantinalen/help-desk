from fastapi import APIRouter,Depends, FastAPI, Cookie
from app.Auth.Sessions import Backend, Cookie, SessionData
from fastapi.responses import JSONResponse

from sqlalchemy.orm import Session

router = APIRouter()

@router.post("/")
async def logout_user(session=Depends(Cookie)):

    await Backend.delete(session)

    response = JSONResponse({"message": "Successful Logout"})
    Cookie.delete_from_response(response)

    return response