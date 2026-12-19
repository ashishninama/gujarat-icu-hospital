import json
from sqlalchemy.orm import Session

from .auth import hash_password
from .models import AdminUser, Doctor, GalleryItem, HospitalInfo, Service, Testimonial


def seed_database(db: Session) -> None:
    """Populate initial verified hospital data, confirmed services, editable placeholders, and real photos."""
    if not db.query(AdminUser).first():
        db.add_all(
            [
                AdminUser(
                    username="admin",
                    email="admin@gujaraticuhospital.in",
                    full_name="Hospital Administrator",
                    password_hash=hash_password("GujaratICU@2026"),
                    role="super_admin",
                    is_active=True,
                ),
                AdminUser(
                    username="desk",
                    email="desk@gujaraticuhospital.in",
                    full_name="Front Desk Coordinator",
                    password_hash=hash_password("FrontDesk@2026"),
                    role="staff",
                    is_active=True,
                ),
            ]
        )

    if not db.query(HospitalInfo).first():
        db.add(
            HospitalInfo(
                name="Gujarat ICU & Multi-speciality Hospital",
                tagline="Trust · Care · Cure",
                address="Shlok Infinity B, 608–613, Chandlodiya Road, Opposite Vishvakarma Temple, Gota, Ahmedabad, Gujarat – 382481",
                city="Ahmedabad",
                state="Gujarat",
                pincode="382481",
                phone="090999 14400",
                emergency_phone="090999 14400",
                whatsapp_number="919099914400",
                email="",
                hours_label="Open 24 Hours",
                google_rating=5.0,
                google_review_count=15,
                map_query="Gujarat ICU & Multi-speciality Hospital, Shlok Infinity B, Chandlodiya Road, Opposite Vishvakarma Temple, Gota, Ahmedabad, Gujarat 382481",
                about_intro=(
                    "Gujarat ICU & Multi-speciality Hospital is a dedicated 24-hour critical care and multispeciality healthcare facility "
                    "located at Shlok Infinity B, Gota, Ahmedabad. Guided by our core ethos of Trust, Care, and Cure, we provide round-the-clock "
                    "intensive care, emergency medical response, general medicine, and supportive inpatient nursing in a calm, clean, and patient-focused setting."
                ),
                mission=(
                    "To deliver timely, ethical, and compassionate medical care around the clock—combining vigilant ICU monitoring, "
                    "responsive emergency support, and attentive nursing for patients and families across Gota and Ahmedabad."
                ),
                vision=(
                    "To stand as a trusted neighborhood center for critical care and multispeciality treatment in Ahmedabad, "
                    "where every patient receives dignified, transparent, and evidence-guided medical attention."
                ),
            )
        )

    if not db.query(Service).first():
        services_data = [
            {
                "title": "ICU Care",
                "slug": "icu-care",
                "short_description": "24/7 critical care unit equipped with dedicated bedside monitoring, central nursing station oversight, and emergency readiness.",
                "detailed_description": (
                    "Our Intensive Care Unit is structured for continuous observation and stabilization of critically ill patients. "
                    "With centrally positioned nursing stations, multiparameter bedside monitors, oxygen supply lines, and dedicated crash carts, "
                    "our team ensures rapid clinical responsiveness at every hour."
                ),
                "icon_name": "HeartPulse",
                "image_url": "/images/hospital/icu-ward-1.jpg",
                "features": [
                    "24/7 ICU bed availability & critical care supervision",
                    "Multiparameter bedside vital monitoring",
                    "Centralized nursing station visibility",
                    "Emergency crash cart & resuscitation readiness",
                ],
                "display_order": 1,
            },
            {
                "title": "Emergency Care",
                "slug": "emergency-care",
                "short_description": "Immediate 24-hour triage, stabilization, and urgent medical attention for acute health situations.",
                "detailed_description": (
                    "Medical emergencies require calm, coordinated action without delay. Open 24 hours a day on Chandlodiya Road, Gota, "
                    "our emergency care desk coordinates rapid initial assessment, stabilization, and seamless transition to ICU or inpatient wards."
                ),
                "icon_name": "Ambulance",
                "image_url": "/images/hospital/reception-logo.jpg",
                "features": [
                    "Open 24 Hours, 7 days a week",
                    "Direct helpline access on 090999 14400",
                    "Prompt medical triage and vital stabilization",
                    "Immediate coordination with ICU & inpatient care",
                ],
                "display_order": 2,
            },
            {
                "title": "General Medicine",
                "slug": "general-medicine",
                "short_description": "Comprehensive outpatient consultations, medical evaluations, and ongoing inpatient physician care.",
                "detailed_description": (
                    "Our General Medicine consultations focus on thorough clinical assessment, accurate diagnosis, and clear treatment plans "
                    "for acute illnesses, fever management, chronic condition follow-ups, and preventive medical guidance."
                ),
                "icon_name": "Stethoscope",
                "image_url": "/images/hospital/medical-consultation.jpg",
                "features": [
                    "Private consultation cabins for patient comfort",
                    "Detailed clinical history & physical examination",
                    "Inpatient medical management & follow-up care",
                    "Clear communication with patients and attendants",
                ],
                "display_order": 3,
            },
            {
                "title": "Multispeciality Care",
                "slug": "multispeciality-care",
                "short_description": "Coordinated multispeciality medical and surgical support under one accessible roof in Gota, Ahmedabad.",
                "detailed_description": (
                    "Designed to bring integrated specialist support closer to families in Gota and nearby Chandlodiya, our facility "
                    "features dedicated consultation rooms, a modular operation theatre setup, and inpatient recovery rooms for coordinated care."
                ),
                "icon_name": "Building2",
                "image_url": "/images/hospital/modular-ot.jpg",
                "features": [
                    "Coordinated specialist consultation & care pathways",
                    "Clean modular procedure & surgical infrastructure",
                    "Comfortable private rooms with attendant seating",
                    "Seamless outpatient-to-inpatient continuity",
                ],
                "display_order": 4,
            },
            {
                "title": "Patient Monitoring",
                "slug": "patient-monitoring",
                "short_description": "Continuous vital signs tracking and bedside clinical assessments for safe inpatient recovery.",
                "detailed_description": (
                    "Close observation helps detect changes early. Our clinical team conducts continuous bedside monitoring, "
                    "portable bedside diagnostic assessments, and regular vital checks throughout the patient's stay."
                ),
                "icon_name": "Activity",
                "image_url": "/images/hospital/bedside-monitoring.jpg",
                "features": [
                    "Continuous bedside vital sign surveillance",
                    "Bedside diagnostic support when clinically needed",
                    "Regular physician & nursing round updates",
                    "Structured recovery tracking for families",
                ],
                "display_order": 5,
            },
            {
                "title": "Nursing Care",
                "slug": "nursing-care",
                "short_description": "Compassionate, attentive 24/7 bedside nursing supporting hygiene, medication schedules, and recovery.",
                "detailed_description": (
                    "Dedicated nursing care is the backbone of recovery. Our nursing team maintains clean wards, timely medication "
                    "administration, patient comfort, and reassuring communication with family members day and night."
                ),
                "icon_name": "HandHeart",
                "image_url": "/images/hospital/patient-room-1.jpg",
                "features": [
                    "Round-the-clock bedside nursing presence",
                    "Timely medication & treatment administration",
                    "Clean, well-ventilated patient rooms",
                    "Supportive, respectful care for patients & attendants",
                ],
                "display_order": 6,
            },
        ]
        for svc in services_data:
            db.add(
                Service(
                    title=svc["title"],
                    slug=svc["slug"],
                    short_description=svc["short_description"],
                    detailed_description=svc["detailed_description"],
                    icon_name=svc["icon_name"],
                    image_url=svc["image_url"],
                    features_json=json.dumps(svc["features"]),
                    is_active=True,
                    display_order=svc["display_order"],
                )
            )

    if not db.query(Doctor).first():
        # Editable placeholder profiles only — no fabricated doctor names or qualifications.
        placeholders = [
            Doctor(
                name="ICU & Critical Care Consultant (Profile Pending)",
                qualification="Qualification details to be updated by Hospital Admin",
                specialization="Intensive Care Unit (ICU) & Patient Monitoring",
                department="Intensive Care Unit (ICU)",
                experience="Update via Admin Dashboard",
                photo_url="/images/hospital/bedside-monitoring.jpg",
                availability="24/7 Critical Care Coverage",
                bio="Placeholder profile for the ICU & Critical Care medical lead. Authorized administrators can update full doctor name, degree, and schedule from the Admin Dashboard.",
                is_placeholder=True,
                is_active=True,
                display_order=1,
            ),
            Doctor(
                name="General Medicine Consultant (Profile Pending)",
                qualification="Qualification details to be updated by Hospital Admin",
                specialization="General Medicine & Inpatient Care",
                department="General Medicine",
                experience="Update via Admin Dashboard",
                photo_url="/images/hospital/medical-consultation.jpg",
                availability="By Appointment",
                bio="Placeholder profile for General Medicine consultation. Replace with verified physician credentials in the Admin Dashboard.",
                is_placeholder=True,
                is_active=True,
                display_order=2,
            ),
            Doctor(
                name="Emergency Care Physician (Profile Pending)",
                qualification="Qualification details to be updated by Hospital Admin",
                specialization="24-Hour Emergency & Acute Stabilization",
                department="Emergency Care",
                experience="Update via Admin Dashboard",
                photo_url="/images/hospital/icu-ward-2.jpg",
                availability="Open 24 Hours",
                bio="Placeholder profile for 24/7 Emergency Care duty physician. Administrators can add verified doctor profiles anytime.",
                is_placeholder=True,
                is_active=True,
                display_order=3,
            ),
            Doctor(
                name="Multispeciality Consultant (Profile Pending)",
                qualification="Qualification details to be updated by Hospital Admin",
                specialization="Multispeciality Medical & Surgical Support",
                department="Multispeciality Care",
                experience="Update via Admin Dashboard",
                photo_url="/images/hospital/consultation-room-2.jpg",
                availability="By Appointment",
                bio="Placeholder profile for Multispeciality Care specialist. Editable and replaceable from the Doctors manager in Admin Dashboard.",
                is_placeholder=True,
                is_active=True,
                display_order=4,
            ),
        ]
        db.add_all(placeholders)

    if not db.query(GalleryItem).first():
        gallery_seed = [
            ("Hospital Reception & Brand Wall", "Reception", "Front reception desk featuring Gujarat ICU & Multi-speciality Hospital signage.", "/images/hospital/reception-logo.jpg", 1),
            ("Reception & Waiting Lounge", "Reception", "Bright, spacious reception and seating area for patients and families.", "/images/hospital/reception-lounge.jpg", 2),
            ("Intensive Care Unit (ICU) Ward", "ICU", "Multi-bed ICU ward with centralized nursing desk and emergency crash cart.", "/images/hospital/icu-ward-1.jpg", 3),
            ("ICU Daylight Critical Care Bay", "ICU", "Well-ventilated ICU bay equipped with bedside monitors and medical gas outlets.", "/images/hospital/icu-ward-2.jpg", 4),
            ("Modular Operation Theatre", "Medical Facilities", "Sterile modular surgical suite with anesthesia workstation and overhead OT lights.", "/images/hospital/modular-ot.jpg", 5),
            ("Bedside Patient Monitoring", "Medical Facilities", "Clinician conducting portable bedside ultrasound evaluation in inpatient care.", "/images/hospital/bedside-monitoring.jpg", 6),
            ("Private Patient Room", "Patient Rooms", "Air-conditioned private patient room with natural light and attendant bedding.", "/images/hospital/patient-room-1.jpg", 7),
            ("Inpatient Recovery Room", "Patient Rooms", "Quiet, clean recovery room designed for restful inpatient care.", "/images/hospital/patient-room-2.jpg", 8),
            ("OPD Consultation Suite", "Hospital Environment", "Private consultation room with patient and attendant seating.", "/images/hospital/consultation-room-1.png", 9),
            ("Specialist Consultation Cabin", "Hospital Environment", "Modern consultation cabin for detailed clinical discussions.", "/images/hospital/consultation-room-2.jpg", 10),
            ("Clinical Consultation", "Medical Facilities", "Physician and clinical staff discussing patient care in the consultation cabin.", "/images/hospital/medical-consultation.jpg", 11),
            ("Hospital Care Coordination", "Hospital Environment", "Medical and administrative team coordinating hospital operations.", "/images/hospital/staff-discussion.jpg", 12),
            ("Hospital Inauguration Milestone", "Hospital Exterior", "Official inauguration ceremony at Gujarat ICU & Multi-speciality Hospital, Gota.", "/images/hospital/hospital-inauguration.jpg", 13),
        ]
        for title, category, caption, url, order in gallery_seed:
            db.add(
                GalleryItem(
                    title=title,
                    category=category,
                    caption=caption,
                    image_url=url,
                    is_active=True,
                    display_order=order,
                )
            )

    if not db.query(Testimonial).first():
        # Seed strictly the 15 verified Google reviews provided by the user (inserted oldest->newest so desc() shows relevant/newest cleanly)
        google_reviews = [
            ("Jay Patel", 5, "", "Google Review · Local Guide · 23 reviews", "Google Rating", "3 months ago", "https://www.google.com/maps/contrib/109968343930383139415/reviews?hl=en-IN"),
            ("Chauhan Akshay", 5, "", "Google Review · Local Guide", "Google Rating", "3 months ago", "https://www.google.com/maps/contrib/108411501176760523754/reviews?hl=en-IN"),
            ("Manali Patel", 5, "", "Google Review · 7 reviews", "Google Rating", "3 months ago", "https://www.google.com/maps/contrib/100325363346104676302/reviews?hl=en-IN"),
            ("Trishu Dhakad", 5, "", "Google Review · 3 reviews", "Google Rating", "2 months ago", "https://www.google.com/maps/contrib/109041823783659512135/reviews?hl=en-IN"),
            ("Launcer", 5, "", "Google Review · Local Guide · 23 reviews", "Google Rating", "2 months ago", "https://www.google.com/maps/contrib/113535161363270667054/reviews?hl=en-IN"),
            ("LAGDHIR RABARI", 5, "", "Google Review", "Google Rating", "3 weeks ago", "https://www.google.com/maps/contrib/115291969086029069169/reviews?hl=en-IN"),
            ("purvish gor", 5, "Best Doctor and Best Treatment", "Google Review · 9 reviews", "Doctor & Treatment", "3 months ago", "https://www.google.com/maps/contrib/117059273205150287731/reviews?hl=en-IN"),
            ("Rafiq", 5, "Overall experience \"had a very good experience at Gujarat icu & multipeciality Hospital. The staff was polite and supportive, and the doctors explained everything clearly and took good care of us. Thank you to the entire team.\"", "Google Review", "Team & Treatment", "2 months ago", "https://www.google.com/maps/contrib/109866585810139016803/reviews?hl=en-IN"),
            ("Rahul Dhakad", 5, "Hospital set-up very nice doctor and all staff support and care supp... Gujrat icu multi-speciality hospital", "Google Review · Local Guide · 5 reviews", "Team & Environment", "a month ago", "https://www.google.com/maps/contrib/116802486899354590517/reviews?hl=en-IN"),
            ("Parma Jayashree", 5, "I was impressed with the cleanliness and hygiene maintained at gujrat ICU & multispeciality hospital. The rooms and common areas were well maintained ovreall a comfortable experience.", "Google Review · 2 reviews", "Environment", "a month ago", "https://www.google.com/maps/contrib/110142569305014474379/reviews?hl=en-IN"),
            ("Hitesh Mer", 5, "Very good experience with the nursing staff evryone was cooperative attentive and caring throughout out stay. The staff made us feel comfortable and supported", "Google Review · Nursing Care", "Team & Nursing", "a month ago", "https://www.google.com/maps/contrib/113594654019934793210/reviews?hl=en-IN"),
            ("Jagruti Patel", 5, "The hospital has a comfortable and welcoming environment. The staff was courteous, the facilities were good, and our overall experience was satisfactory.", "Google Review", "Environment", "a month ago", "https://www.google.com/maps/contrib/112008342015653064687/reviews?hl=en-IN"),
            ("DEVSEEBHAI Chaudhary", 5, "We visited gujrat icu & multi-speciality hospital during an emergency and received prompt attention. The doctor and staff acted quickly and guided us properly. Really appreciate the support provided during a difficult time. Dr. Shankar Chaudhary", "Google Review · 2 reviews", "Emergency Care", "2 months ago", "https://www.google.com/maps/contrib/111014292920045625304/reviews?hl=en-IN"),
            ("pray suthar", 5, "1. Overall Experience \"Had a very good experience at Gujarat ICU & Multispeciality Hospital. The staff …\"", "Google Review · 4 reviews", "Team & Care", "2 months ago", "https://www.google.com/maps/contrib/107447933239174767706/reviews?hl=en-IN"),
            ("Baldev Parmar", 5, "I am very satisfied with the treatment i received at Gujarat ICU & MULTISPECIALITY HOSPITAL. The doctor listened patiently, explained the condition properly, and guided us throughout the treatment. Very professional and caring team.", "Google Review · 2 reviews", "Doctor & Treatment", "2 months ago", "https://www.google.com/maps/contrib/116588647024977431398/reviews?hl=en-IN"),
        ]
        for name, rating, text, source, dept, date_lbl, url in google_reviews:
            db.add(
                Testimonial(
                    patient_name=name,
                    rating=rating,
                    review_text=text,
                    source=source,
                    visit_department=dept,
                    review_date_label=date_lbl,
                    profile_url=url,
                    is_verified=True,
                    is_active=True,
                )
            )

    db.commit()
