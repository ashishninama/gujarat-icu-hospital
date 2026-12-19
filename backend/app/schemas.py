import re
from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, Field, field_validator

PHONE_RE = re.compile(r"^(\+91[\-\s]?)?[6-9]\d{9}$|^0\d{10}$")
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def validate_phone(value: str) -> str:
    cleaned = re.sub(r"[\s\-()]", "", value.strip())
    if not PHONE_RE.match(cleaned):
        raise ValueError("Please enter a valid 10-digit Indian mobile number.")
    return cleaned


def validate_optional_email(value: Optional[str]) -> Optional[str]:
    if value is None or value.strip() == "":
        return None
    val = value.strip()
    if not EMAIL_RE.match(val):
        raise ValueError("Please enter a valid email address.")
    return val


class LoginRequest(BaseModel):
    username: str = Field(..., min_length=2, max_length=64)
    password: str = Field(..., min_length=4, max_length=128)


class AdminUserOut(BaseModel):
    id: int
    username: str
    email: str
    full_name: str
    role: str
    is_active: bool

    class Config:
        from_attributes = True


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: AdminUserOut


class HospitalInfoBase(BaseModel):
    name: str = Field(..., min_length=3, max_length=200)
    tagline: str = Field(..., min_length=2, max_length=200)
    address: str = Field(..., min_length=10)
    city: str = Field(..., min_length=2, max_length=100)
    state: str = Field(..., min_length=2, max_length=100)
    pincode: str = Field(..., min_length=4, max_length=20)
    phone: str = Field(..., min_length=8, max_length=32)
    emergency_phone: str = Field(..., min_length=8, max_length=32)
    whatsapp_number: str = Field(..., min_length=8, max_length=32)
    email: Optional[str] = None
    hours_label: str = Field(..., min_length=3, max_length=120)
    google_rating: float = Field(..., ge=1.0, le=5.0)
    google_review_count: int = Field(..., ge=0)
    map_query: str = Field(..., min_length=3, max_length=300)
    about_intro: str = Field(..., min_length=10)
    mission: str = Field(..., min_length=10)
    vision: str = Field(..., min_length=10)


class HospitalInfoOut(HospitalInfoBase):
    id: int
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class ServiceBase(BaseModel):
    title: str = Field(..., min_length=2, max_length=140)
    slug: str = Field(..., min_length=2, max_length=140)
    short_description: str = Field(..., min_length=10)
    detailed_description: str = Field(..., min_length=10)
    icon_name: str = "HeartPulse"
    image_url: Optional[str] = None
    features: List[str] = Field(default_factory=list)
    is_active: bool = True
    display_order: int = 0


class ServiceOut(BaseModel):
    id: int
    title: str
    slug: str
    short_description: str
    detailed_description: str
    icon_name: str
    image_url: Optional[str] = None
    features: List[str]
    is_active: bool
    display_order: int


class DoctorBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=160)
    qualification: str = Field(..., min_length=2, max_length=200)
    specialization: str = Field(..., min_length=2, max_length=160)
    department: str = Field(..., min_length=2, max_length=120)
    experience: str = Field(..., min_length=1, max_length=80)
    photo_url: Optional[str] = None
    availability: str = "By Appointment"
    bio: Optional[str] = None
    is_placeholder: bool = False
    is_active: bool = True
    display_order: int = 0


class DoctorOut(DoctorBase):
    id: int

    class Config:
        from_attributes = True


class AppointmentCreate(BaseModel):
    patient_name: str = Field(..., min_length=2, max_length=150)
    mobile_number: str = Field(..., min_length=10, max_length=20)
    email: Optional[str] = None
    department: str = Field(..., min_length=2, max_length=120)
    preferred_date: str = Field(..., min_length=8, max_length=20)
    preferred_time: str = Field(..., min_length=3, max_length=30)
    message: Optional[str] = Field(default="", max_length=1500)

    @field_validator("patient_name", "department", "preferred_date", "preferred_time")
    @classmethod
    def strip_required(cls, v: str) -> str:
        val = v.strip()
        if not val:
            raise ValueError("This field is required.")
        return val

    @field_validator("mobile_number")
    @classmethod
    def check_mobile(cls, v: str) -> str:
        return validate_phone(v)

    @field_validator("email")
    @classmethod
    def check_email(cls, v: Optional[str]) -> Optional[str]:
        return validate_optional_email(v)


class AppointmentUpdate(BaseModel):
    status: Optional[str] = Field(default=None, pattern="^(pending|confirmed|completed|cancelled)$")
    admin_notes: Optional[str] = None


class AppointmentOut(BaseModel):
    id: int
    reference_code: str
    patient_name: str
    mobile_number: str
    email: Optional[str] = None
    department: str
    preferred_date: str
    preferred_time: str
    message: Optional[str] = None
    status: str
    admin_notes: Optional[str] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class ContactCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=150)
    phone: str = Field(..., min_length=10, max_length=20)
    email: Optional[str] = None
    subject: str = Field(..., min_length=2, max_length=200)
    message: str = Field(..., min_length=5, max_length=2000)

    @field_validator("phone")
    @classmethod
    def check_phone(cls, v: str) -> str:
        return validate_phone(v)

    @field_validator("email")
    @classmethod
    def check_email(cls, v: Optional[str]) -> Optional[str]:
        return validate_optional_email(v)


class ContactUpdate(BaseModel):
    status: str = Field(..., pattern="^(unread|read|resolved)$")


class ContactOut(BaseModel):
    id: int
    name: str
    phone: str
    email: Optional[str] = None
    subject: str
    message: str
    status: str
    created_at: datetime

    class Config:
        from_attributes = True


class GalleryBase(BaseModel):
    title: str = Field(..., min_length=2, max_length=160)
    category: str = Field(..., min_length=2, max_length=80)
    caption: Optional[str] = None
    image_url: str = Field(..., min_length=3, max_length=500)
    is_active: bool = True
    display_order: int = 0


class GalleryOut(GalleryBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


class TestimonialBase(BaseModel):
    patient_name: str = Field(..., min_length=2, max_length=140)
    rating: int = Field(..., ge=1, le=5)
    review_text: str = Field(default="", max_length=1500)
    source: str = "Google Review"
    visit_department: Optional[str] = None
    review_date_label: Optional[str] = None
    profile_url: Optional[str] = None
    is_verified: bool = True
    is_active: bool = True


class PublicReviewCreate(BaseModel):
    patient_name: str = Field(..., min_length=2, max_length=140)
    rating: int = Field(..., ge=1, le=5)
    review_text: str = Field(..., min_length=5, max_length=1500)
    visit_department: Optional[str] = Field(default="Overall Experience", max_length=120)

    @field_validator("patient_name", "review_text")
    @classmethod
    def strip_text(cls, v: str) -> str:
        val = v.strip()
        if not val:
            raise ValueError("This field is required.")
        return val


class TestimonialOut(TestimonialBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True
