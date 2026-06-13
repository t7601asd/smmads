from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import models
import schemas
import auth
from database import get_db
import requests

router = APIRouter(prefix="/orders", tags=["orders"])

@router.post("/", response_model=schemas.OrderOut)
def create_order(order: schemas.OrderCreate, db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_active_user)):
    service = db.query(models.Service).filter(models.Service.id == order.service_id, models.Service.is_active == True).first()
    if not service:
        raise HTTPException(status_code=404, detail="SMM Service not found or inactive")
        
    if order.quantity < service.min_quantity or order.quantity > service.max_quantity:
        raise HTTPException(
            status_code=400, 
            detail=f"Quantity must be between {service.min_quantity} and {service.max_quantity}"
        )
        
    charge = (service.rate / 1000.0) * order.quantity
    
    if current_user.balance < charge:
        raise HTTPException(status_code=400, detail="Insufficient wallet balance. Please add funds.")
        
    # Deduct wallet balance
    current_user.balance -= charge
    
    # Initialize order entry
    new_order = models.Order(
        user_id=current_user.id,
        service_id=service.id,
        link=order.link,
        quantity=order.quantity,
        charge=charge,
        status="pending"
    )
    
    # If service is linked to SMM Provider, forward the order via SMM API
    if service.provider_id:
        provider = db.query(models.Provider).filter(models.Provider.id == service.provider_id).first()
        if provider and provider.is_active:
            try:
                # Setup payload for upstream provider api
                # In production:
                # response = requests.post(provider.api_url, data={
                #     "key": provider.api_key,
                #     "action": "add",
                #     "service": service.provider_service_id,
                #     "link": order.link,
                #     "quantity": order.quantity
                # })
                # res_data = response.json()
                # new_order.provider_order_id = res_data.get("order")
                # new_order.status = "processing"
                
                # Mock API return for local development demonstration
                import random
                mock_order_id = str(random.randint(100000, 999999))
                new_order.provider_order_id = mock_order_id
                new_order.status = "processing"
            except Exception:
                # Log provider failure but save order as pending for manual review
                pass
                
    db.add(new_order)
    db.commit()
    db.refresh(new_order)
    return new_order

@router.get("/my", response_model=list[schemas.OrderOut])
def get_my_orders(db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_active_user)):
    return db.query(models.Order).filter(models.Order.user_id == current_user.id).order_by(models.Order.id.desc()).all()

@router.get("/admin/list", response_model=list[schemas.OrderOut])
def get_admin_orders(db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_admin)):
    return db.query(models.Order).order_by(models.Order.id.desc()).all()

@router.put("/admin/{order_id}/status")
def update_order_status(order_id: int, status: str, db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_admin)):
    order = db.query(models.Order).filter(models.Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
        
    allowed_statuses = ["pending", "processing", "completed", "failed", "cancelled", "refunded"]
    if status not in allowed_statuses:
        raise HTTPException(status_code=400, detail="Invalid order status type")
        
    # If order is refunded or cancelled, return the charge back to user balance
    if status in ("refunded", "cancelled") and order.status not in ("refunded", "cancelled"):
        user = db.query(models.User).filter(models.User.id == order.user_id).first()
        if user:
            user.balance += order.charge
            
    order.status = status
    db.commit()
    return {"message": f"Order status updated to {status}"}
