import json
import secrets
import shutil
from contextlib import asynccontextmanager
from pathlib import Path
from typing import List, Optional

from fastapi import Depends, FastAPI, File, Form, HTTPException, UploadFile, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session

from .auth import create_access_token, get_current_user, require_roles, verify_password
from .config import CORS_ORIGINS, UPLOAD_DIR
from .database import Base, SessionLocal, engine, get_db
from .models import (
    AdminUser,
    Appointment,
    ContactMessage,
    Doctor,
    GalleryItem,
    HospitalInfo,
    Service,
    Testimonial,
)
from .schemas import (
    AdminUserOut,
    AppointmentCreate,
    AppointmentOut,
    AppointmentUpdate,
    ContactCreate,
    ContactOut,
    ContactUpdate,
    DoctorBase,
    DoctorOut,
    GalleryBase,
    GalleryOut,
    HospitalInfoBase,
    HospitalInfoOut,
    LoginRequest,
    PublicReviewCreate,
    ServiceBase,
    ServiceOut,
    TestimonialBase,
    TestimonialOut,
    TokenResponse,
)
from .seed import seed_database

ALLOWED_IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".webp"}


@asynccontextmanager
async def lifespan(_: FastAPI):
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_database(db)
    finally:
        db.close()
    yield


app = FastAPI(
    title="Gujarat ICU & Multi-speciality Hospital API",
    version="1.0.0",
    description="REST API and Admin backend for Gujarat ICU & Multi-speciality Hospital, Gota, Ahmedabad.",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/uploads", StaticFiles(directory=str(UPLOAD_DIR)), name="uploads")


def serialize_service(svc: Service) -> ServiceOut:
    try:
        features = json.loads(svc.features_json or "[]")
        if not isinstance(features, list):
            features = []
    except json.JSONDecodeError:
        features = []
    return ServiceOut(
        id=svc.id,
        title=svc.title,
        slug=svc.slug,
        short_description=svc.short_description,
        detailed_description=svc.detailed_description,
        icon_name=svc.icon_name,
        image_url=svc.image_url,
        features=features,
        is_active=svc.is_active,
        display_order=svc.display_order,
    )


@app.get("/api/health")
def health_check():
    return {"status": "ok", "hospital": "Gujarat ICU & Multi-speciality Hospital"}


# ---------------- PUBLIC ENDPOINTS ---------------- #


@app.get("/api/hospital-info", response_model=HospitalInfoOut)
def get_hospital_info(db: Session = Depends(get_db)):
    info = db.query(HospitalInfo).first()
    if not info:
        raise HTTPException(status_code=404, detail="Hospital information not configured.")
    return info


@app.get("/api/services", response_model=List[ServiceOut])
def list_public_services(db: Session = Depends(get_db)):
    rows = (
        db.query(Service)
        .filter(Service.is_active.is_(True))
        .order_by(Service.display_order.asc(), Service.id.asc())
        .all()
    )
    return [serialize_service(row) for row in rows]


@app.get("/api/doctors", response_model=List[DoctorOut])
def list_public_doctors(db: Session = Depends(get_db)):
    return (
        db.query(Doctor)
        .filter(Doctor.is_active.is_(True))
        .order_by(Doctor.display_order.asc(), Doctor.id.asc())
        .all()
    )


@app.get("/api/gallery", response_model=List[GalleryOut])
def list_public_gallery(category: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(GalleryItem).filter(GalleryItem.is_active.is_(True))
    if category and category.lower() != "all":
        query = query.filter(GalleryItem.category == category)
    return query.order_by(GalleryItem.display_order.asc(), GalleryItem.id.desc()).all()


@app.get("/api/testimonials", response_model=List[TestimonialOut])
def list_public_testimonials(db: Session = Depends(get_db)):
    return (
        db.query(Testimonial)
        .filter(Testimonial.is_active.is_(True))
        .order_by(Testimonial.created_at.desc(), Testimonial.id.desc())
        .all()
    )


@app.post("/api/testimonials", response_model=TestimonialOut, status_code=status.HTTP_201_CREATED)
def submit_public_review(payload: PublicReviewCreate, db: Session = Depends(get_db)):
    row = Testimonial(
        patient_name=payload.patient_name,
        rating=payload.rating,
        review_text=payload.review_text,
        source="Website Patient Review",
        visit_department=payload.visit_department or "Overall Experience",
        review_date_label="Just now",
        is_verified=False,
        is_active=True,
    )
    db.add(row)
    db.commit()
    db.refresh(row)
    return row


@app.post("/api/appointments", response_model=AppointmentOut, status_code=status.HTTP_201_CREATED)
def create_appointment(payload: AppointmentCreate, db: Session = Depends(get_db)):
    ref = f"GIMH-{secrets.token_hex(3).upper()}"
    appointment = Appointment(
        reference_code=ref,
        patient_name=payload.patient_name,
        mobile_number=payload.mobile_number,
        email=payload.email,
        department=payload.department,
        preferred_date=payload.preferred_date,
        preferred_time=payload.preferred_time,
        message=payload.message or "",
        status="pending",
    )
    db.add(appointment)
    db.commit()
    db.refresh(appointment)
    return appointment


@app.post("/api/contact", response_model=ContactOut, status_code=status.HTTP_201_CREATED)
def submit_contact_message(payload: ContactCreate, db: Session = Depends(get_db)):
    msg = ContactMessage(
        name=payload.name.strip(),
        phone=payload.phone,
        email=payload.email,
        subject=payload.subject.strip(),
        message=payload.message.strip(),
        status="unread",
    )
    db.add(msg)
    db.commit()
    db.refresh(msg)
    return msg


# ---------------- AUTHENTICATION ---------------- #


@app.post("/api/auth/login", response_model=TokenResponse)
def admin_login(payload: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(AdminUser).filter(AdminUser.username == payload.username.strip()).first()
    if not user or not user.is_active or not verify_password(payload.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password.",
        )
    token = create_access_token(user)
    return TokenResponse(access_token=token, user=AdminUserOut.model_validate(user))


@app.get("/api/auth/me", response_model=AdminUserOut)
def get_me(current_user: AdminUser = Depends(get_current_user)):
    return current_user


# ---------------- ADMIN DASHBOARD ENDPOINTS ---------------- #


@app.get("/api/admin/stats")
def get_admin_stats(
    _: AdminUser = Depends(require_roles(["super_admin", "staff"])),
    db: Session = Depends(get_db),
):
    return {
        "total_appointments": db.query(Appointment).count(),
        "pending_appointments": db.query(Appointment).filter(Appointment.status == "pending").count(),
        "confirmed_appointments": db.query(Appointment).filter(Appointment.status == "confirmed").count(),
        "unread_messages": db.query(ContactMessage).filter(ContactMessage.status == "unread").count(),
        "active_doctors": db.query(Doctor).filter(Doctor.is_active.is_(True)).count(),
        "active_services": db.query(Service).filter(Service.is_active.is_(True)).count(),
        "gallery_photos": db.query(GalleryItem).filter(GalleryItem.is_active.is_(True)).count(),
        "testimonials_count": db.query(Testimonial).filter(Testimonial.is_active.is_(True)).count(),
    }


@app.get("/api/admin/appointments", response_model=List[AppointmentOut])
def admin_list_appointments(
    status_filter: Optional[str] = None,
    _: AdminUser = Depends(require_roles(["super_admin", "staff"])),
    db: Session = Depends(get_db),
):
    query = db.query(Appointment)
    if status_filter and status_filter != "all":
        query = query.filter(Appointment.status == status_filter)
    return query.order_by(Appointment.created_at.desc()).all()


@app.patch("/api/admin/appointments/{appointment_id}", response_model=AppointmentOut)
def admin_update_appointment(
    appointment_id: int,
    payload: AppointmentUpdate,
    _: AdminUser = Depends(require_roles(["super_admin", "staff"])),
    db: Session = Depends(get_db),
):
    row = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Appointment not found.")
    if payload.status is not None:
        row.status = payload.status
    if payload.admin_notes is not None:
        row.admin_notes = payload.admin_notes
    db.commit()
    db.refresh(row)
    return row


@app.delete("/api/admin/appointments/{appointment_id}")
def admin_delete_appointment(
    appointment_id: int,
    _: AdminUser = Depends(require_roles(["super_admin"])),
    db: Session = Depends(get_db),
):
    row = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Appointment not found.")
    db.delete(row)
    db.commit()
    return {"deleted": True, "id": appointment_id}


@app.get("/api/admin/contacts", response_model=List[ContactOut])
def admin_list_contacts(
    _: AdminUser = Depends(require_roles(["super_admin", "staff"])),
    db: Session = Depends(get_db),
):
    return db.query(ContactMessage).order_by(ContactMessage.created_at.desc()).all()


@app.patch("/api/admin/contacts/{contact_id}", response_model=ContactOut)
def admin_update_contact(
    contact_id: int,
    payload: ContactUpdate,
    _: AdminUser = Depends(require_roles(["super_admin", "staff"])),
    db: Session = Depends(get_db),
):
    row = db.query(ContactMessage).filter(ContactMessage.id == contact_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Contact message not found.")
    row.status = payload.status
    db.commit()
    db.refresh(row)
    return row


@app.get("/api/admin/doctors", response_model=List[DoctorOut])
def admin_list_doctors(
    _: AdminUser = Depends(require_roles(["super_admin", "staff"])),
    db: Session = Depends(get_db),
):
    return db.query(Doctor).order_by(Doctor.display_order.asc(), Doctor.id.asc()).all()


@app.post("/api/admin/doctors", response_model=DoctorOut, status_code=status.HTTP_201_CREATED)
def admin_create_doctor(
    payload: DoctorBase,
    _: AdminUser = Depends(require_roles(["super_admin"])),
    db: Session = Depends(get_db),
):
    doc = Doctor(**payload.model_dump())
    db.add(doc)
    db.commit()
    db.refresh(doc)
    return doc


@app.put("/api/admin/doctors/{doctor_id}", response_model=DoctorOut)
def admin_update_doctor(
    doctor_id: int,
    payload: DoctorBase,
    _: AdminUser = Depends(require_roles(["super_admin"])),
    db: Session = Depends(get_db),
):
    doc = db.query(Doctor).filter(Doctor.id == doctor_id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Doctor profile not found.")
    for key, val in payload.model_dump().items():
        setattr(doc, key, val)
    db.commit()
    db.refresh(doc)
    return doc


@app.delete("/api/admin/doctors/{doctor_id}")
def admin_delete_doctor(
    doctor_id: int,
    _: AdminUser = Depends(require_roles(["super_admin"])),
    db: Session = Depends(get_db),
):
    doc = db.query(Doctor).filter(Doctor.id == doctor_id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Doctor profile not found.")
    db.delete(doc)
    db.commit()
    return {"deleted": True, "id": doctor_id}


@app.get("/api/admin/services", response_model=List[ServiceOut])
def admin_list_services(
    _: AdminUser = Depends(require_roles(["super_admin", "staff"])),
    db: Session = Depends(get_db),
):
    rows = db.query(Service).order_by(Service.display_order.asc(), Service.id.asc()).all()
    return [serialize_service(row) for row in rows]


@app.post("/api/admin/services", response_model=ServiceOut, status_code=status.HTTP_201_CREATED)
def admin_create_service(
    payload: ServiceBase,
    _: AdminUser = Depends(require_roles(["super_admin"])),
    db: Session = Depends(get_db),
):
    if db.query(Service).filter(Service.slug == payload.slug).first():
        raise HTTPException(status_code=400, detail="Service slug already exists.")
    svc = Service(
        title=payload.title,
        slug=payload.slug,
        short_description=payload.short_description,
        detailed_description=payload.detailed_description,
        icon_name=payload.icon_name,
        image_url=payload.image_url,
        features_json=json.dumps(payload.features),
        is_active=payload.is_active,
        display_order=payload.display_order,
    )
    db.add(svc)
    db.commit()
    db.refresh(svc)
    return serialize_service(svc)


@app.put("/api/admin/services/{service_id}", response_model=ServiceOut)
def admin_update_service(
    service_id: int,
    payload: ServiceBase,
    _: AdminUser = Depends(require_roles(["super_admin"])),
    db: Session = Depends(get_db),
):
    svc = db.query(Service).filter(Service.id == service_id).first()
    if not svc:
        raise HTTPException(status_code=404, detail="Service not found.")
    svc.title = payload.title
    svc.slug = payload.slug
    svc.short_description = payload.short_description
    svc.detailed_description = payload.detailed_description
    svc.icon_name = payload.icon_name
    svc.image_url = payload.image_url
    svc.features_json = json.dumps(payload.features)
    svc.is_active = payload.is_active
    svc.display_order = payload.display_order
    db.commit()
    db.refresh(svc)
    return serialize_service(svc)


@app.delete("/api/admin/services/{service_id}")
def admin_delete_service(
    service_id: int,
    _: AdminUser = Depends(require_roles(["super_admin"])),
    db: Session = Depends(get_db),
):
    svc = db.query(Service).filter(Service.id == service_id).first()
    if not svc:
        raise HTTPException(status_code=404, detail="Service not found.")
    db.delete(svc)
    db.commit()
    return {"deleted": True, "id": service_id}


@app.post("/api/admin/upload")
def admin_upload_image(
    file: UploadFile = File(...),
    _: AdminUser = Depends(require_roles(["super_admin", "staff"])),
):
    ext = Path(file.filename or "").suffix.lower()
    if ext not in ALLOWED_IMAGE_EXTS:
        raise HTTPException(
            status_code=400,
            detail="Only .jpg, .jpeg, .png, and .webp image files are supported.",
        )
    filename = f"hospital_{secrets.token_hex(8)}{ext}"
    dest = UPLOAD_DIR / filename
    with dest.open("wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    return {"url": f"/uploads/{filename}", "filename": filename}


@app.get("/api/admin/gallery", response_model=List[GalleryOut])
def admin_list_gallery(
    _: AdminUser = Depends(require_roles(["super_admin", "staff"])),
    db: Session = Depends(get_db),
):
    return db.query(GalleryItem).order_by(GalleryItem.display_order.asc(), GalleryItem.id.desc()).all()


@app.post("/api/admin/gallery", response_model=GalleryOut, status_code=status.HTTP_201_CREATED)
def admin_create_gallery_item(
    payload: GalleryBase,
    _: AdminUser = Depends(require_roles(["super_admin", "staff"])),
    db: Session = Depends(get_db),
):
    item = GalleryItem(**payload.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@app.post("/api/admin/gallery/upload", response_model=GalleryOut, status_code=status.HTTP_201_CREATED)
def admin_upload_gallery_photo(
    title: str = Form(...),
    category: str = Form(...),
    caption: str = Form(""),
    file: UploadFile = File(...),
    _: AdminUser = Depends(require_roles(["super_admin", "staff"])),
    db: Session = Depends(get_db),
):
    ext = Path(file.filename or "").suffix.lower()
    if ext not in ALLOWED_IMAGE_EXTS:
        raise HTTPException(status_code=400, detail="Unsupported image format.")
    filename = f"gallery_{secrets.token_hex(8)}{ext}"
    dest = UPLOAD_DIR / filename
    with dest.open("wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    item = GalleryItem(
        title=title.strip(),
        category=category.strip(),
        caption=caption.strip(),
        image_url=f"/uploads/{filename}",
        is_active=True,
        display_order=0,
    )
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@app.put("/api/admin/gallery/{item_id}", response_model=GalleryOut)
def admin_update_gallery_item(
    item_id: int,
    payload: GalleryBase,
    _: AdminUser = Depends(require_roles(["super_admin", "staff"])),
    db: Session = Depends(get_db),
):
    item = db.query(GalleryItem).filter(GalleryItem.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Gallery item not found.")
    for key, val in payload.model_dump().items():
        setattr(item, key, val)
    db.commit()
    db.refresh(item)
    return item


@app.delete("/api/admin/gallery/{item_id}")
def admin_delete_gallery_item(
    item_id: int,
    _: AdminUser = Depends(require_roles(["super_admin"])),
    db: Session = Depends(get_db),
):
    item = db.query(GalleryItem).filter(GalleryItem.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Gallery item not found.")
    db.delete(item)
    db.commit()
    return {"deleted": True, "id": item_id}


@app.get("/api/admin/testimonials", response_model=List[TestimonialOut])
def admin_list_testimonials(
    _: AdminUser = Depends(require_roles(["super_admin", "staff"])),
    db: Session = Depends(get_db),
):
    return db.query(Testimonial).order_by(Testimonial.created_at.desc()).all()


@app.post("/api/admin/testimonials", response_model=TestimonialOut, status_code=status.HTTP_201_CREATED)
def admin_create_testimonial(
    payload: TestimonialBase,
    _: AdminUser = Depends(require_roles(["super_admin"])),
    db: Session = Depends(get_db),
):
    row = Testimonial(**payload.model_dump())
    db.add(row)
    db.commit()
    db.refresh(row)
    return row


@app.put("/api/admin/testimonials/{item_id}", response_model=TestimonialOut)
def admin_update_testimonial(
    item_id: int,
    payload: TestimonialBase,
    _: AdminUser = Depends(require_roles(["super_admin"])),
    db: Session = Depends(get_db),
):
    row = db.query(Testimonial).filter(Testimonial.id == item_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Testimonial not found.")
    for key, val in payload.model_dump().items():
        setattr(row, key, val)
    db.commit()
    db.refresh(row)
    return row


@app.delete("/api/admin/testimonials/{item_id}")
def admin_delete_testimonial(
    item_id: int,
    _: AdminUser = Depends(require_roles(["super_admin"])),
    db: Session = Depends(get_db),
):
    row = db.query(Testimonial).filter(Testimonial.id == item_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Testimonial not found.")
    db.delete(row)
    db.commit()
    return {"deleted": True, "id": item_id}


@app.put("/api/admin/hospital-info", response_model=HospitalInfoOut)
def admin_update_hospital_info(
    payload: HospitalInfoBase,
    _: AdminUser = Depends(require_roles(["super_admin"])),
    db: Session = Depends(get_db),
):
    info = db.query(HospitalInfo).first()
    if not info:
        info = HospitalInfo(**payload.model_dump())
        db.add(info)
    else:
        for key, val in payload.model_dump().items():
            setattr(info, key, val)
    db.commit()
    db.refresh(info)
    return info
