from fastapi import FastAPI
from app.database import engine, Base
from app.routers import pattern, tokens, numbering
from fastapi.middleware.cors import CORSMiddleware

# Create all tables automatically on startup
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Numbering Pattern API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(pattern.router)
app.include_router(tokens.router)
app.include_router(numbering.router)