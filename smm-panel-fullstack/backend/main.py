from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os

from database import engine, Base
from routes import users, services, orders, payments, tickets

# Initialize Database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="SMM Panel Core REST API",
    description="Backend API serving the Social Media Marketing Dashboard",
    version="1.0.0"
)

# Enable CORS (Cross Origin Resource Sharing) for Next.js app communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, restrict to actual domain list
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include all modular routers under the /api prefix
app.include_router(users.router, prefix="/api")
app.include_router(services.router, prefix="/api")
app.include_router(orders.router, prefix="/api")
app.include_router(payments.router, prefix="/api")
app.include_router(tickets.router, prefix="/api")

# Static receipts folder setup
static_dir = os.path.join(os.path.dirname(__file__), "static")
os.makedirs(os.path.join(static_dir, "receipts"), exist_ok=True)
app.mount("/static", StaticFiles(directory=static_dir), name="static")

@app.get("/")
def read_root():
    return {
        "status": "Online",
        "message": "SMM Panel FastAPI Backend is running successfully.",
        "docs_url": "/docs"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
