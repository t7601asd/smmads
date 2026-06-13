from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import models
import schemas
import auth
from database import get_db

router = APIRouter(prefix="/tickets", tags=["tickets"])

@router.post("/", response_model=schemas.TicketOut)
def create_ticket(ticket: schemas.TicketCreate, db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_active_user)):
    new_ticket = models.Ticket(
        user_id=current_user.id,
        subject=ticket.subject,
        message=ticket.message,
        status="open"
    )
    db.add(new_ticket)
    db.commit()
    db.refresh(new_ticket)
    return new_ticket

@router.get("/my", response_model=list[schemas.TicketOut])
def get_my_tickets(db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_active_user)):
    return db.query(models.Ticket).filter(models.Ticket.user_id == current_user.id).order_by(models.Ticket.id.desc()).all()

@router.get("/admin/list", response_model=list[schemas.TicketOut])
def get_admin_tickets(db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_admin)):
    return db.query(models.Ticket).order_by(models.Ticket.id.desc()).all()

@router.put("/admin/{ticket_id}")
def respond_ticket(ticket_id: int, status: str, db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_admin)):
    ticket = db.query(models.Ticket).filter(models.Ticket.id == ticket_id).first()
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")
        
    allowed_statuses = ["open", "answered", "closed"]
    if status not in allowed_statuses:
        raise HTTPException(status_code=400, detail="Invalid ticket status type")
        
    ticket.status = status
    db.commit()
    return {"message": f"Ticket status set to {status}"}
