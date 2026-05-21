from fastapi import FastAPI
from .routers import task
from .database import Base, engine
from .models import Task
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind= engine)

@app.get("/")
def root():
    return {"status": "backend is running"}

app.include_router(task.router)