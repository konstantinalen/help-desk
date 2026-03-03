from sqlalchemy import create_engine, Column, Integer, String, JSON, Text, ForeignKey
from sqlalchemy.orm import sessionmaker, declarative_base

DATABASE_URL = "mysql+pymysql://root:@localhost:3306/helpdeskdb"

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    name = Column("Name", String(50))
    surname = Column("Surname", String(50))
    country = Column("Country", String(50))
    city = Column("City", String(50))
    address = Column("Address", String(50))
    email = Column("Email", String(50), unique=True)
    username = Column("Username", String(50))
    password = Column("Password", String(50))
    role = Column("Role", String(20), default=None)
    photo_profile = Column("PhotoProfile", JSON)

class inProgressIssues(Base):
    __tablename__ = "inprogressissues"
    id = Column(Integer, primary_key=True, index=True)
    fromUser = Column("FromUser", String(50))
    category = Column("Category", String(50))
    priority = Column("Priority", String(50))
    title = Column("Title", String(50))
    content = Column("Content", String(50))
    photos = Column("Photos", JSON)
    comments = Column("Comments", String(50))
    state = Column("State", String(50))
    technician = Column("Technician", String(50))

class Announcement(Base):
    __tablename__ = "announcement"
    id = Column(Integer, primary_key=True, index=True)
    Title = Column("Title", Text)
    Content = Column("Content", Text)
    Photos = Column("Photos", JSON)

class Category(Base):
    __tablename__ = "category"
    id = Column(Integer, primary_key=True, index=True)
    title = Column("title", String(50))
    priority = Column("priority", Integer)


Base.metadata.create_all(bind=engine)