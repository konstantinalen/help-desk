from pydantic import BaseModel
from fastapi_sessions.frontends.implementations import SessionCookie, CookieParameters
from fastapi_sessions.backends.implementations import InMemoryBackend
from fastapi_sessions.session_verifier import SessionVerifier
from uuid import UUID
from fastapi import HTTPException, status, Request

#-------------Schema-------------
class SessionData(BaseModel):
    id: int
    username: str 
    role: str

#--------- Frontend ----------
#This is sent to the browser
CookieParams = CookieParameters(
    same_site="none",
    http_only=True
)

Cookie = SessionCookie(
    cookie_name="Credential",
    identifier= "general_verifier",
    auto_error= False,
    secret_key= "0045L",
    cookie_params = CookieParams,
)

#--------- Backend -----------
#this is how it stores session to the server
Backend = InMemoryBackend[UUID, SessionData]()
#---------- Veifier ----------

class BasicVerifier(SessionVerifier[UUID, SessionData]):
    identifier = "general_verifier"
    backend = Backend
    auth_http_exception = HTTPException(
        status_code = status.HTTP_401_UNAUTHORIZED,
        detail= "Invalid session"
    )

verifier = BasicVerifier()




async def get_session_data(request: Request):
    try:
        session_id = Cookie(request)
    except Exception as e:
        print(f"DEBUG: Cookie extraction error: {e}")
        raise HTTPException(status_code=401, detail="Error reading cookie")

    if not session_id:
        print("DEBUG: No session_id found in cookie")
        raise HTTPException(status_code=401, detail="Sssion not found")

    data = await Backend.read(session_id)
    
    print(f"DEBUG: Session ID extracted: {session_id}")
    print(f"DEBUG: Data from Backend: {data}")

    if not data:
        raise HTTPException(status_code=401, detail="Error")

    return data