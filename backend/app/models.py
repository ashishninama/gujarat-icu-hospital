from datetime import datetime, timezone
from sqlalchemy import Boolean, Column, DateTime, Float, Integer, String, Text
from .database import Base


def utcnow():
    return datetime.now(timezone.utc)


class AdminUser(Base):
    __tablename__ = "admin_users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(64), unique=True, nullable=False, index=True)
    email = Column(String(120), unique=True, nullable=False)
    full_name = Column(String(120), nullable=False)
    password_hash = Column(String(256), nullable=False)
    role = Column(String(32), nullable=False, default="staff")  # super_admin | staff
    is_active = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)


class HospitalInfo(Base):
    __tablename__ = "hospital_info"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False)
    tagline = Column(String(200), nullable=False)
    address = Column(Text, nullable=False)
    city = Column(String(100), nullable=False)
    state = Column(String(100), nullable=False)
    pincode = Column(String(20), nullable=False)
    phone = Column(String(32), nullable=False)
    emergency_phone = Column(String(32), nullable=False)
    whatsapp_number = Column(String(32), nullable=False)
    email = Column(String(120), nullable=True)
    hours_label = Column(String(120), nullable=False)
    google_rating = Column(Float, nullable=False, default=5.0)
    google_review_count = Column(Integer, nullable=False, default=15)
    map_query = Column(String(300), nullable=False)
    about_intro = Column(Text, nullable=False)
    mission = Column(Text, nullable=False)
    vision = Column(Text, nullable=False)
    updated_at = Column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)


class Service(Base):
    __tablename__ = "services"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(140), nullable=False)
    slug = Column(String(140), unique=True, nullable=False, index=True)
    short_description = Column(Text, nullable=False)
    detailed_description = Column(Text, nullable=False)
    icon_name = Column(String(64), nullable=False, default="HeartPulse")
    image_url = Column(String(500), nullable=True)
    features_json = Column(Text, nullable=False, default="[]")
    is_active = Column(Boolean, default=True, nullable=False)
    display_order = Column(Integer, default=0, nullable=False)


class Doctor(Base):
    __tablename__ = "doctors"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(160), nullable=False)
    qualification = Column(String(200), nullable=False)
    specialization = Column(String(160), nullable=False)
    department = Column(String(120), nullable=False)
    experience = Column(String(80), nullable=False)
    photo_url = Column(String(500), nullable=True)
    availability = Column(String(120), nullable=False, default="By Appointment")
    bio = Column(Text, nullable=True)
    is_placeholder = Column(Boolean, default=False, nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)
    display_order = Column(Integer, default=0, nullable=False)


class Appointment(Base):
    __tablename__ = "appointments"

    id = Column(Integer, primary_key=True, index=True)
    reference_code = Column(String(32), unique=True, nullable=False, index=True)
    patient_name = Column(String(150), nullable=False)
    mobile_number = Column(String(20), nullable=False)
    email = Column(String(150), nullable=True)
    department = Column(String(120), nullable=False)
    preferred_date = Column(String(20), nullable=False)
    preferred_time = Column(String(30), nullable=False)
    message = Column(Text, nullable=True)
    status = Column(String(32), nullable=False, default="pending")  # pending | confirmed | completed | cancelled
    admin_notes = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)
    updated_at = Column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)


class ContactMessage(Base):
    __tablename__ = "contact_messages"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(150), nullable=False)
    phone = Column(String(20), nullable=False)
    email = Column(String(150), nullable=True)
    subject = Column(String(200), nullable=False)
    message = Column(Text, nullable=False)
    status = Column(String(32), nullable=False, default="unread")  # unread | read | resolved
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)


class GalleryItem(Base):
    __tablename__ = "gallery_items"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(160), nullable=False)
    category = Column(String(80), nullable=False)
    caption = Column(Text, nullable=True)
    image_url = Column(String(500), nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)
    display_order = Column(Integer, default=0, nullable=False)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)


class Testimonial(Base):
    __tablename__ = "testimonials"

    id = Column(Integer, primary_key=True, index=True)
    patient_name = Column(String(140), nullable=False)
    rating = Column(Integer, nullable=False, default=5)
    review_text = Column(Text, nullable=False, default="")
    source = Column(String(120), nullable=False, default="Google Review")
    visit_department = Column(String(120), nullable=True)
    review_date_label = Column(String(80), nullable=True)
    profile_url = Column(String(500), nullable=True)
    is_verified = Column(Boolean, default=True, nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)
