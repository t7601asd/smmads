from pydantic import BaseModel, EmailStr
from typing import Optional, List
import datetime

# --- Token Schemas ---
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

# --- User Schemas ---
class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    username: str
    password: str

class UserOut(BaseModel):
    id: int
    username: str
    email: EmailStr
    balance: float
    role: str
    is_active: bool
    created_at: datetime.datetime

    class Config:
        from_attributes = True

# --- Service Schemas ---
class ServiceCreate(BaseModel):
    category: str
    name: str
    rate: float
    min_quantity: int
    max_quantity: int
    description: Optional[str] = None
    average_time: Optional[str] = "1-3 hours"
    provider_id: Optional[int] = None
    provider_service_id: Optional[int] = None

class ServiceOut(BaseModel):
    id: int
    category: str
    name: str
    rate: float
    min_quantity: int
    max_quantity: int
    description: Optional[str]
    average_time: str
    is_active: bool
    provider_id: Optional[int]
    provider_service_id: Optional[int]

    class Config:
        from_attributes = True

# --- Order Schemas ---
class OrderCreate(BaseModel):
    service_id: int
    link: str
    quantity: int

class OrderOut(BaseModel):
    id: int
    user_id: int
    service_id: int
    link: str
    quantity: int
    charge: float
    status: str
    provider_order_id: Optional[str]
    start_count: int
    remains: int
    created_at: datetime.datetime

    class Config:
        from_attributes = True

# --- Payment Schemas ---
class PaymentCreate(BaseModel):
    amount: float
    method: str
    transaction_id: str
    receipt_url: Optional[str] = None

class PaymentOut(BaseModel):
    id: int
    user_id: int
    amount: float
    method: str
    transaction_id: str
    status: str
    receipt_url: Optional[str]
    created_at: datetime.datetime

    class Config:
        from_attributes = True

# --- Ticket Schemas ---
class TicketCreate(BaseModel):
    subject: str
    message: str

class TicketOut(BaseModel):
    id: int
    user_id: int
    subject: str
    message: str
    status: str
    created_at: datetime.datetime

    class Config:
        from_attributes = True

# --- Provider Schemas ---
class ProviderCreate(BaseModel):
    name: str
    api_url: str
    api_key: str

class ProviderOut(BaseModel):
    id: int
    name: str
    api_url: str
    is_active: bool

    class Config:
        from_attributes = True
