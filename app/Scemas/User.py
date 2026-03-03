from pydantic import BaseModel
from typing import Optional

class UserDataLogIn(BaseModel):
    username: str
    password: str

class UserDataSignUp(BaseModel):
    name: str
    surname: str
    country: str
    city: str
    address: str
    email: str
    username: str
    password: str
    role: Optional[str] = None