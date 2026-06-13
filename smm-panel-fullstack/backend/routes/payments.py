from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from sqlalchemy.orm import Session
import models
import schemas
import auth
from database import get_db
import uuid
import os

router = APIRouter(prefix="/payments", tags=["payments"])

@router.post("/deposit", response_model=schemas.PaymentOut)
def deposit_funds(payment: schemas.PaymentCreate, db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_active_user)):
    # Create a completed or pending transaction depending on payment method
    status = "completed" if payment.method in ("binance", "paypal") else "pending"
    
    new_payment = models.Payment(
        user_id=current_user.id,
        amount=payment.amount,
        method=payment.method,
        transaction_id=payment.transaction_id,
        status=status,
        receipt_url=payment.receipt_url
    )
    
    if status == "completed":
        current_user.balance += payment.amount
        
    db.add(new_payment)
    db.commit()
    db.refresh(new_payment)
    return new_payment

@router.post("/upload-receipt", response_model=schemas.PaymentOut)
def upload_receipt(
    amount: float = Form(...),
    method: str = Form(...),
    transaction_id: str = Form(...),
    receipt: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_active_user)
):
    # Simulated file saving - in production, upload to S3 or a local server volume
    uploads_dir = os.path.join(os.path.dirname(__file__), "..", "static", "receipts")
    os.makedirs(uploads_dir, exist_ok=True)
    
    file_ext = os.path.splitext(receipt.filename)[1]
    saved_filename = f"{uuid.uuid4()}{file_ext}"
    filepath = os.path.join(uploads_dir, saved_filename)
    
    with open(filepath, "wb") as buffer:
        buffer.write(receipt.file.read())
        
    receipt_url = f"/static/receipts/{saved_filename}"
    
    new_payment = models.Payment(
        user_id=current_user.id,
        amount=amount,
        method=method,
        transaction_id=transaction_id,
        status="pending",
        receipt_url=receipt_url
    )
    
    db.add(new_payment)
    db.commit()
    db.refresh(new_payment)
    return new_payment

@router.get("/my", response_model=list[schemas.PaymentOut])
def get_my_payments(db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_active_user)):
    return db.query(models.Payment).filter(models.Payment.user_id == current_user.id).order_by(models.Payment.id.desc()).all()

@router.get("/admin/pending", response_model=list[schemas.PaymentOut])
def get_pending_payments(db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_admin)):
    return db.query(models.Payment).filter(models.Payment.status == "pending").order_by(models.Payment.id.desc()).all()

@router.put("/admin/{payment_id}/approve")
def approve_payment(payment_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_admin)):
    payment = db.query(models.Payment).filter(models.Payment.id == payment_id).first()
    if not payment:
        raise HTTPException(status_code=404, detail="Payment transaction not found")
        
    if payment.status != "pending":
        raise HTTPException(status_code=400, detail="Payment transaction is already processed")
        
    user = db.query(models.User).filter(models.User.id == payment.user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="Depositing user not found")
        
    # Mark payment as completed and add amount to user balance
    payment.status = "completed"
    user.balance += payment.amount
    db.commit()
    return {"message": f"Successfully approved deposit of ${payment.amount} to user {user.username}."}
