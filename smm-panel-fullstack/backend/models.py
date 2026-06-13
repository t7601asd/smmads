import datetime
from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, index=True, nullable=False)
    email = Column(String(100), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    balance = Column(Float, default=0.0)
    role = Column(String(20), default="user")  # "user" or "admin"
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    orders = relationship("Order", back_populates="user")
    payments = relationship("Payment", back_populates="user")
    tickets = relationship("Ticket", back_populates="user")

class Provider(Base):
    __tablename__ = "providers"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    api_url = Column(String(255), nullable=False)
    api_key = Column(String(255), nullable=False)
    is_active = Column(Boolean, default=True)

    services = relationship("Service", back_populates="provider")

class Service(Base):
    __tablename__ = "services"

    id = Column(Integer, primary_key=True, index=True)
    category = Column(String(100), nullable=False)
    name = Column(String(255), nullable=False)
    rate = Column(Float, nullable=False)  # rate per 1000
    min_quantity = Column(Integer, default=10)
    max_quantity = Column(Integer, default=10000)
    description = Column(Text, nullable=True)
    average_time = Column(String(50), default="1-3 hours")
    is_active = Column(Boolean, default=True)

    provider_id = Column(Integer, ForeignKey("providers.id"), nullable=True)
    provider_service_id = Column(Integer, nullable=True)

    provider = relationship("Provider", back_populates="services")
    orders = relationship("Order", back_populates="service")

class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    service_id = Column(Integer, ForeignKey("services.id"), nullable=False)
    link = Column(String(500), nullable=False)
    quantity = Column(Integer, nullable=False)
    charge = Column(Float, nullable=False)
    status = Column(String(50), default="pending")  # pending, processing, completed, failed, cancelled, refunded
    provider_order_id = Column(String(100), nullable=True)
    start_count = Column(Integer, default=0)
    remains = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    user = relationship("User", back_populates="orders")
    service = relationship("Service", back_populates="orders")

class Payment(Base):
    __tablename__ = "payments"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    amount = Column(Float, nullable=False)
    method = Column(String(50), nullable=False)  # binance, khqr, acleda, paypal, manual
    transaction_id = Column(String(255), unique=True, index=True, nullable=False)
    status = Column(String(50), default="pending")  # pending, completed, failed
    receipt_url = Column(String(500), nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    user = relationship("User", back_populates="payments")

class Ticket(Base):
    __tablename__ = "tickets"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    subject = Column(String(255), nullable=False)
    message = Column(Text, nullable=False)
    status = Column(String(50), default="open")  # open, answered, closed
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    user = relationship("User", back_populates="tickets")
