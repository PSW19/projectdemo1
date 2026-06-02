from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")


class ConsultationCreate(BaseModel):
    name: str
    email: str
    phone: str
    service: str
    message: Optional[str] = ""

class ConsultationResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    name: str
    email: str
    phone: str
    service: str
    message: str
    created_at: str


@api_router.get("/")
async def root():
    return {"message": "Jugal Solanki CA - API"}


@api_router.post("/consultations", response_model=ConsultationResponse)
async def create_consultation(data: ConsultationCreate):
    doc = {
        "id": str(uuid.uuid4()),
        "name": data.name,
        "email": data.email,
        "phone": data.phone,
        "service": data.service,
        "message": data.message or "",
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    await db.consultations.insert_one(doc)
    return ConsultationResponse(**{k: v for k, v in doc.items() if k != "_id"})


@api_router.get("/consultations", response_model=List[ConsultationResponse])
async def get_consultations():
    docs = await db.consultations.find({}, {"_id": 0}).to_list(1000)
    return docs


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
