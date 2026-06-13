from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import models
import schemas
import auth
from database import get_db
import requests

router = APIRouter(prefix="/services", tags=["services"])

# Sample categories and services for seeding the database if empty
DEFAULT_SERVICES = [
    {"category": "Facebook Followers", "name": "FB Profile Followers [Real / Non-Drop]", "rate": 2.50, "min_quantity": 100, "max_quantity": 10000, "description": "High-quality profile followers. Speed: 5k/day. Non-Drop.", "average_time": "1 hour"},
    {"category": "Facebook Followers", "name": "FB Page Likes + Followers [Super Fast]", "rate": 3.80, "min_quantity": 100, "max_quantity": 25000, "description": "Combined Page Likes + Followers. Instant start.", "average_time": "30 mins"},
    {"category": "Facebook Likes", "name": "FB Post Likes [Instant / Custom Quantity]", "rate": 1.20, "min_quantity": 50, "max_quantity": 5000, "description": "Instant post likes. Work on all public posts.", "average_time": "15 mins"},
    {"category": "Facebook Views", "name": "FB Video Views [Monetizable / 3 Hours]", "rate": 0.80, "min_quantity": 500, "max_quantity": 100000, "description": "Watch time views for monetization. Retention: 3+ mins.", "average_time": "2 hours"},
    {"category": "Instagram Followers", "name": "IG Followers [Organic Growth / Non-Drop]", "rate": 1.90, "min_quantity": 100, "max_quantity": 50000, "description": "Real-looking Instagram followers. 30-day refill guarantee.", "average_time": "1 hour"},
    {"category": "TikTok Views", "name": "TikTok Views [Super Viral / High Retention]", "rate": 0.05, "min_quantity": 1000, "max_quantity": 1000000, "description": "Viral views to help push your video to the For You Page.", "average_time": "5 mins"},
    {"category": "YouTube Subscribers", "name": "YT Subscribers [Stable / Lifetime Guarantee]", "rate": 18.50, "min_quantity": 50, "max_quantity": 2000, "description": "Safe, non-drop subscribers. Delivers slowly to mimic organic growth.", "average_time": "24 hours"},
    {"category": "Telegram Members", "name": "Telegram Channel Members [Premium / Active]", "rate": 2.10, "min_quantity": 100, "max_quantity": 20000, "description": "Adds premium members to channels or groups.", "average_time": "45 mins"}
]

@router.get("/", response_model=list[schemas.ServiceOut])
def get_services(db: Session = Depends(get_db)):
    services = db.query(models.Service).filter(models.Service.is_active == True).all()
    if not services:
        # Auto-seed default services for a rich user experience
        for ds in DEFAULT_SERVICES:
            new_service = models.Service(**ds)
            db.add(new_service)
        db.commit()
        services = db.query(models.Service).filter(models.Service.is_active == True).all()
    return services

@router.post("/", response_model=schemas.ServiceOut)
def create_service(service: schemas.ServiceCreate, db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_admin)):
    new_service = models.Service(**service.dict())
    db.add(new_service)
    db.commit()
    db.refresh(new_service)
    return new_service

@router.put("/{service_id}", response_model=schemas.ServiceOut)
def update_service(service_id: int, updated: schemas.ServiceCreate, db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_admin)):
    db_service = db.query(models.Service).filter(models.Service.id == service_id).first()
    if not db_service:
        raise HTTPException(status_code=404, detail="Service not found")
    for key, value in updated.dict().items():
        setattr(db_service, key, value)
    db.commit()
    db.refresh(db_service)
    return db_service

@router.delete("/{service_id}")
def delete_service(service_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_admin)):
    db_service = db.query(models.Service).filter(models.Service.id == service_id).first()
    if not db_service:
        raise HTTPException(status_code=404, detail="Service not found")
    db_service.is_active = False
    db.commit()
    return {"message": "Service deactivated successfully"}

@router.post("/sync-provider/{provider_id}")
def sync_provider_services(provider_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_admin)):
    provider = db.query(models.Provider).filter(models.Provider.id == provider_id).first()
    if not provider:
        raise HTTPException(status_code=404, detail="Provider not found")
    
    # Mock Provider API response for development / demo integration
    try:
        # In production:
        # response = requests.post(provider.api_url, data={"key": provider.api_key, "action": "services"})
        # services_data = response.json()
        
        # Simulated sync data from wholesale panel (smmlarge.com)
        services_data = [
            {"service": 101, "name": "FB Likes [Cheapest]", "category": "Facebook Likes", "rate": "0.95", "min": "100", "max": "5000", "type": "Default"},
            {"service": 102, "name": "FB Followers [HQ]", "category": "Facebook Followers", "rate": "2.10", "min": "100", "max": "10000", "type": "Default"},
            {"service": 201, "name": "IG Followers [Refill]", "category": "Instagram Followers", "rate": "1.45", "min": "50", "max": "50000", "type": "Default"},
            {"service": 301, "name": "TikTok Views [Instant]", "category": "TikTok Views", "rate": "0.03", "min": "1000", "max": "100000", "type": "Default"},
        ]
        
        synced_count = 0
        for s in services_data:
            # Check if service exists
            existing = db.query(models.Service).filter(
                models.Service.provider_id == provider.id,
                models.Service.provider_service_id == int(s["service"])
            ).first()
            
            rate_converted = float(s["rate"]) * 1.5  # Mark up rate by 50% for profit margin
            
            if not existing:
                new_s = models.Service(
                    category=s["category"],
                    name=s["name"],
                    rate=rate_converted,
                    min_quantity=int(s["min"]),
                    max_quantity=int(s["max"]),
                    description=f"Synced from SMM Wholesale provider. Service ID: {s['service']}",
                    provider_id=provider.id,
                    provider_service_id=int(s["service"]),
                    is_active=True
                )
                db.add(new_s)
                synced_count += 1
        db.commit()
        return {"message": f"Successfully synced SMM Provider services. Created {synced_count} new services."}
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to sync SMM Provider API: {str(e)}")
