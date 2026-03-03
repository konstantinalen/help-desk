from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from app.Routers import Admin, signup, login, check_user, view_user, edit_user, CookieInfo, logout, create_announcement, ProfileView, Issue_Submission,Edit_issue, view_requestNEW, Issue_History, Edit_category

app = FastAPI()

app.mount("/Interfaces", StaticFiles(directory="Interfaces"), name="Interfaces")
app.mount("/images", StaticFiles(directory="images"), name="images")

app.include_router(signup.router, prefix="/api/signup")
app.include_router(login.router, prefix="/api/login")
app.include_router(CookieInfo.router)
app.include_router(logout.router, prefix="/api/logout")
app.include_router(check_user.router, prefix="/api/check_user")
app.include_router(view_user.router, prefix="/api/view_user")
app.include_router(edit_user.router, prefix="/api/edit_user")
app.include_router(create_announcement.router, prefix="/api/create_announcement")
app.include_router(Admin.router, prefix="/api/Admin")
app.include_router(ProfileView.router, prefix="/api/ProfileView")
app.include_router(Issue_Submission.router, prefix="/api/Issue_Submission")
app.include_router(Edit_issue.router, prefix="/api/Edit_issue")
app.include_router(view_requestNEW.router, prefix="/api/view_requestNEW")
app.include_router(Issue_History.router, prefix="/api/Issue_History")
app.include_router(Edit_category.router, prefix="/api/Edit_category")