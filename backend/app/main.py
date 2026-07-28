from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.router import api_router
from app.db.base import Base
from app.db.database import engine

app = FastAPI(
    title="LifePilot AI",
    version="1.0.0",
    description="Production Ready AI Productivity Platform",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def initialize_database():
    Base.metadata.create_all(bind=engine)


@app.get("/")
def root():
    return {"message": "LifePilot AI Backend Running 🚀"}

app.include_router(api_router)