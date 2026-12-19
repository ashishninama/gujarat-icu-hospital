export const VERIFIED_HOSPITAL_INFO = {
  name: "Gujarat ICU & Multi-speciality Hospital",
  tagline: "Trust · Care · Cure",
  address:
    "Shlok Infinity B, 608–613, Chandlodiya Road, Opp. Vishvakarma Temple, Gota, Ahmedabad, Gujarat – 382481",
  city: "Ahmedabad",
  state: "Gujarat",
  pincode: "382481",
  phone: "090999 14400",
  emergency_phone: "090999 14400",
  whatsapp_number: "919099914400",
  email: "",
  hours_label: "Open 24 Hours",
  google_rating: 5.0,
  google_review_count: 15,
  map_query:
    "Gujarat ICU & Multi-speciality Hospital, Shlok Infinity B, Chandlodiya Road, Opp. Vishvakarma Temple, Gota, Ahmedabad, Gujarat 382481",
  about_intro:
    "Located at Shlok Infinity B on Chandlodiya Road in Gota, Ahmedabad, Gujarat ICU & Multi-speciality Hospital is structured around uninterrupted critical care, prompt emergency medical response, and attentive inpatient recovery.",
  mission:
    "To deliver ethical, timely, and attentive medical care 24 hours a day—combining continuous ICU vigilance, responsive emergency support, and respectful bedside nursing for patients and families.",
  vision:
    "To serve Gota and the wider Ahmedabad community as a dependable center for critical care and multispeciality medicine grounded in clarity, clinical discipline, and compassion.",
};

export const CONFIRMED_SERVICES = [
  {
    id: 1,
    title: "ICU Care",
    slug: "icu-care",
    short_description:
      "Round-the-clock intensive care supervision with dedicated bedside monitors and central nursing visibility.",
    detailed_description:
      "Our Intensive Care Unit is arranged for continuous observation and stabilization of critically ill patients. With centrally positioned nursing stations, multiparameter bedside monitoring, piped oxygen supply, and emergency resuscitation readiness, clinical teams stay responsive at every hour.",
    icon_name: "HeartPulse",
    image_url: "/images/hospital/icu-ward-1.jpg",
    features: [
      "24-hour intensive care bed availability",
      "Multiparameter bedside vital monitoring",
      "Central nursing station oversight",
      "Emergency crash cart and airway support readiness",
    ],
  },
  {
    id: 2,
    title: "Emergency Care",
    slug: "emergency-care",
    short_description:
      "Immediate 24-hour triage, acute stabilization, and direct coordination with inpatient and ICU teams.",
    detailed_description:
      "Medical emergencies demand calm coordination without delay. Open 24 hours a day on Chandlodiya Road, our emergency reception and clinical team prioritize rapid assessment, vital stabilization, and seamless inpatient admission when required.",
    icon_name: "Ambulance",
    image_url: "/images/hospital/reception-logo.jpg",
    features: [
      "Open 24 hours, 7 days a week",
      "Direct telephone access on 090999 14400",
      "Rapid clinical triage and stabilization",
      "Seamless transition to ICU or inpatient ward",
    ],
  },
  {
    id: 3,
    title: "General Medicine",
    slug: "general-medicine",
    short_description:
      "Outpatient medical consultations, diagnostic evaluation, and structured inpatient physician management.",
    detailed_description:
      "Our General Medicine service focuses on careful clinical evaluation, clear diagnosis, and attentive management of acute illnesses, fevers, and ongoing medical conditions in calm, private consultation suites.",
    icon_name: "Stethoscope",
    image_url: "/images/hospital/medical-consultation.jpg",
    features: [
      "Private OPD consultation cabins",
      "Thorough medical evaluation and follow-up",
      "Coordinated inpatient physician care",
      "Transparent communication with family members",
    ],
  },
  {
    id: 4,
    title: "Multispeciality Care",
    slug: "multispeciality-care",
    short_description:
      "Coordinated specialist consultations, surgical infrastructure, and recovery rooms under one roof.",
    detailed_description:
      "Built to provide accessible multispeciality medical and surgical support in Gota, the hospital integrates private consultation cabins, a modular operation theatre, and comfortable inpatient rooms.",
    icon_name: "Building2",
    image_url: "/images/hospital/modular-ot.jpg",
    features: [
      "Integrated specialist consultation pathways",
      "Modular operation theatre infrastructure",
      "Private air-conditioned inpatient rooms",
      "Continuity from outpatient visit to recovery",
    ],
  },
  {
    id: 5,
    title: "Patient Monitoring",
    slug: "patient-monitoring",
    short_description:
      "Continuous bedside vital surveillance and portable clinical evaluations throughout recovery.",
    detailed_description:
      "Consistent monitoring enables early clinical response. Our inpatient wards and ICU bays utilize bedside vital tracking alongside portable bedside diagnostic assessment when indicated.",
    icon_name: "Activity",
    image_url: "/images/hospital/bedside-monitoring.jpg",
    features: [
      "Continuous bedside vital sign observation",
      "Bedside ultrasound and clinical assessment",
      "Scheduled physician and nursing rounds",
      "Clear progress updates for attendants",
    ],
  },
  {
    id: 6,
    title: "Nursing Care",
    slug: "nursing-care",
    short_description:
      "Attentive 24-hour bedside nursing supporting hygiene, medication accuracy, and patient comfort.",
    detailed_description:
      "Compassionate nursing underpins every recovery. Our nursing staff maintains clean wards, timely medication administration, and reassuring day-and-night care for both patients and attending family members.",
    icon_name: "HandHeart",
    image_url: "/images/hospital/patient-room-1.jpg",
    features: [
      "24/7 bedside nursing presence",
      "Accurate, scheduled medication delivery",
      "Clean, well-ventilated recovery rooms",
      "Supportive environment for patient attendants",
    ],
  },
];

export const PLACEHOLDER_DOCTORS = [
  {
    id: 1,
    name: "ICU & Critical Care Consultant",
    qualification: "Credentials pending hospital update",
    specialization: "ICU Care & Patient Monitoring",
    department: "ICU Care",
    experience: "Editable profile",
    photo_url: "/images/hospital/bedside-monitoring.jpg",
    availability: "24-Hour Critical Care Coverage",
    bio: "Placeholder profile for the ICU & Critical Care medical lead. Verified name, degree, and schedule can be published via the Admin Dashboard.",
    is_placeholder: true,
  },
  {
    id: 2,
    name: "General Medicine Physician",
    qualification: "Credentials pending hospital update",
    specialization: "General Medicine & Inpatient Care",
    department: "General Medicine",
    experience: "Editable profile",
    photo_url: "/images/hospital/medical-consultation.jpg",
    availability: "By Appointment",
    bio: "Placeholder profile for General Medicine consultation. Replace with verified physician details in the Admin Dashboard.",
    is_placeholder: true,
  },
  {
    id: 3,
    name: "Emergency Care Officer",
    qualification: "Credentials pending hospital update",
    specialization: "24-Hour Emergency & Acute Stabilization",
    department: "Emergency Care",
    experience: "Editable profile",
    photo_url: "/images/hospital/icu-ward-2.jpg",
    availability: "Open 24 Hours",
    bio: "Placeholder profile for 24-hour Emergency Care duty medical officer. Editable from the Admin Dashboard.",
    is_placeholder: true,
  },
  {
    id: 4,
    name: "Multispeciality Consultant",
    qualification: "Credentials pending hospital update",
    specialization: "Multispeciality Medical & Surgical Support",
    department: "Multispeciality Care",
    experience: "Editable profile",
    photo_url: "/images/hospital/consultation-room-2.jpg",
    availability: "By Appointment",
    bio: "Placeholder profile for Multispeciality Care specialist. Replace with verified doctor information via the Admin Dashboard.",
    is_placeholder: true,
  },
];

export const REAL_HOSPITAL_GALLERY = [
  {
    id: 1,
    title: "Hospital Reception & Brand Wall",
    category: "Reception",
    caption: "Front reception desk featuring Gujarat ICU & Multi-speciality Hospital signage.",
    image_url: "/images/hospital/reception-logo.jpg",
  },
  {
    id: 2,
    title: "Reception & Waiting Lounge",
    category: "Reception",
    caption: "Bright, spacious reception and seating area for patients and families.",
    image_url: "/images/hospital/reception-lounge.jpg",
  },
  {
    id: 3,
    title: "Intensive Care Unit (ICU) Ward",
    category: "ICU",
    caption: "Multi-bed ICU ward with centralized nursing desk and emergency crash cart.",
    image_url: "/images/hospital/icu-ward-1.jpg",
  },
  {
    id: 4,
    title: "ICU Daylight Critical Care Bay",
    category: "ICU",
    caption: "Well-ventilated ICU bay equipped with bedside monitors and medical gas outlets.",
    image_url: "/images/hospital/icu-ward-2.jpg",
  },
  {
    id: 5,
    title: "Modular Operation Theatre",
    category: "Medical Facilities",
    caption: "Sterile modular surgical suite with anesthesia workstation and overhead OT lights.",
    image_url: "/images/hospital/modular-ot.jpg",
  },
  {
    id: 6,
    title: "Bedside Patient Monitoring",
    category: "Medical Facilities",
    caption: "Clinician conducting portable bedside ultrasound evaluation in inpatient care.",
    image_url: "/images/hospital/bedside-monitoring.jpg",
  },
  {
    id: 7,
    title: "Private Patient Room",
    category: "Patient Rooms",
    caption: "Air-conditioned private patient room with natural light and attendant bedding.",
    image_url: "/images/hospital/patient-room-1.jpg",
  },
  {
    id: 8,
    title: "Inpatient Recovery Room",
    category: "Patient Rooms",
    caption: "Quiet, clean recovery room designed for restful inpatient care.",
    image_url: "/images/hospital/patient-room-2.jpg",
  },
  {
    id: 9,
    title: "OPD Consultation Suite",
    category: "Hospital Environment",
    caption: "Private consultation room with patient and attendant seating.",
    image_url: "/images/hospital/consultation-room-1.png",
  },
  {
    id: 10,
    title: "Specialist Consultation Cabin",
    category: "Hospital Environment",
    caption: "Modern consultation cabin for detailed clinical discussions.",
    image_url: "/images/hospital/consultation-room-2.jpg",
  },
  {
    id: 11,
    title: "Clinical Consultation",
    category: "Medical Facilities",
    caption: "Physician and clinical staff discussing patient care in the consultation cabin.",
    image_url: "/images/hospital/medical-consultation.jpg",
  },
  {
    id: 12,
    title: "Hospital Care Coordination",
    category: "Hospital Environment",
    caption: "Medical and administrative team coordinating hospital operations.",
    image_url: "/images/hospital/staff-discussion.jpg",
  },
  {
    id: 13,
    title: "Hospital Inauguration Milestone",
    category: "Hospital Exterior",
    caption: "Official inauguration ceremony at Gujarat ICU & Multi-speciality Hospital, Gota.",
    image_url: "/images/hospital/hospital-inauguration.jpg",
  },
];

export const VERIFIED_GOOGLE_REVIEWS = [
  {
    id: 15,
    patient_name: "Baldev Parmar",
    rating: 5,
    review_text:
      "I am very satisfied with the treatment i received at Gujarat ICU & MULTISPECIALITY HOSPITAL. The doctor listened patiently, explained the condition properly, and guided us throughout the treatment. Very professional and caring team.",
    source: "Google Review · 2 reviews",
    visit_department: "Doctor & Treatment",
    review_date_label: "2 months ago",
    profile_url: "https://www.google.com/maps/contrib/116588647024977431398/reviews?hl=en-IN",
    is_verified: true,
  },
  {
    id: 14,
    patient_name: "pray suthar",
    rating: 5,
    review_text:
      '1. Overall Experience "Had a very good experience at Gujarat ICU & Multispeciality Hospital. The staff …"',
    source: "Google Review · 4 reviews",
    visit_department: "Team & Care",
    review_date_label: "2 months ago",
    profile_url: "https://www.google.com/maps/contrib/107447933239174767706/reviews?hl=en-IN",
    is_verified: true,
  },
  {
    id: 13,
    patient_name: "DEVSEEBHAI Chaudhary",
    rating: 5,
    review_text:
      "We visited gujrat icu & multi-speciality hospital during an emergency and received prompt attention. The doctor and staff acted quickly and guided us properly. Really appreciate the support provided during a difficult time. Dr. Shankar Chaudhary",
    source: "Google Review · 2 reviews",
    visit_department: "Emergency Care",
    review_date_label: "2 months ago",
    profile_url: "https://www.google.com/maps/contrib/111014292920045625304/reviews?hl=en-IN",
    is_verified: true,
  },
  {
    id: 12,
    patient_name: "Jagruti Patel",
    rating: 5,
    review_text:
      "The hospital has a comfortable and welcoming environment. The staff was courteous, the facilities were good, and our overall experience was satisfactory.",
    source: "Google Review",
    visit_department: "Environment",
    review_date_label: "a month ago",
    profile_url: "https://www.google.com/maps/contrib/112008342015653064687/reviews?hl=en-IN",
    is_verified: true,
  },
  {
    id: 11,
    patient_name: "Hitesh Mer",
    rating: 5,
    review_text:
      "Very good experience with the nursing staff evryone was cooperative attentive and caring throughout out stay. The staff made us feel comfortable and supported",
    source: "Google Review · Nursing Care",
    visit_department: "Team & Nursing",
    review_date_label: "a month ago",
    profile_url: "https://www.google.com/maps/contrib/113594654019934793210/reviews?hl=en-IN",
    is_verified: true,
  },
  {
    id: 10,
    patient_name: "Parma Jayashree",
    rating: 5,
    review_text:
      "I was impressed with the cleanliness and hygiene maintained at gujrat ICU & multispeciality hospital. The rooms and common areas were well maintained ovreall a comfortable experience.",
    source: "Google Review · 2 reviews",
    visit_department: "Environment",
    review_date_label: "a month ago",
    profile_url: "https://www.google.com/maps/contrib/110142569305014474379/reviews?hl=en-IN",
    is_verified: true,
  },
  {
    id: 9,
    patient_name: "Rahul Dhakad",
    rating: 5,
    review_text:
      "Hospital set-up very nice doctor and all staff support and care supp... Gujrat icu multi-speciality hospital",
    source: "Google Review · Local Guide · 5 reviews",
    visit_department: "Team & Environment",
    review_date_label: "a month ago",
    profile_url: "https://www.google.com/maps/contrib/116802486899354590517/reviews?hl=en-IN",
    is_verified: true,
  },
  {
    id: 8,
    patient_name: "Rafiq",
    rating: 5,
    review_text:
      'Overall experience "had a very good experience at Gujarat icu & multipeciality Hospital. The staff was polite and supportive, and the doctors explained everything clearly and took good care of us. Thank you to the entire team."',
    source: "Google Review",
    visit_department: "Team & Treatment",
    review_date_label: "2 months ago",
    profile_url: "https://www.google.com/maps/contrib/109866585810139016803/reviews?hl=en-IN",
    is_verified: true,
  },
  {
    id: 7,
    patient_name: "purvish gor",
    rating: 5,
    review_text: "Best Doctor and Best Treatment",
    source: "Google Review · 9 reviews",
    visit_department: "Doctor & Treatment",
    review_date_label: "3 months ago",
    profile_url: "https://www.google.com/maps/contrib/117059273205150287731/reviews?hl=en-IN",
    is_verified: true,
  },
  {
    id: 6,
    patient_name: "LAGDHIR RABARI",
    rating: 5,
    review_text: "",
    source: "Google Review",
    visit_department: "Google Rating",
    review_date_label: "3 weeks ago",
    profile_url: "https://www.google.com/maps/contrib/115291969086029069169/reviews?hl=en-IN",
    is_verified: true,
  },
  {
    id: 5,
    patient_name: "Launcer",
    rating: 5,
    review_text: "",
    source: "Google Review · Local Guide · 23 reviews",
    visit_department: "Google Rating",
    review_date_label: "2 months ago",
    profile_url: "https://www.google.com/maps/contrib/113535161363270667054/reviews?hl=en-IN",
    is_verified: true,
  },
  {
    id: 4,
    patient_name: "Trishu Dhakad",
    rating: 5,
    review_text: "",
    source: "Google Review · 3 reviews",
    visit_department: "Google Rating",
    review_date_label: "2 months ago",
    profile_url: "https://www.google.com/maps/contrib/109041823783659512135/reviews?hl=en-IN",
    is_verified: true,
  },
  {
    id: 3,
    patient_name: "Manali Patel",
    rating: 5,
    review_text: "",
    source: "Google Review · 7 reviews",
    visit_department: "Google Rating",
    review_date_label: "3 months ago",
    profile_url: "https://www.google.com/maps/contrib/100325363346104676302/reviews?hl=en-IN",
    is_verified: true,
  },
  {
    id: 2,
    patient_name: "Chauhan Akshay",
    rating: 5,
    review_text: "",
    source: "Google Review · Local Guide",
    visit_department: "Google Rating",
    review_date_label: "3 months ago",
    profile_url: "https://www.google.com/maps/contrib/108411501176760523754/reviews?hl=en-IN",
    is_verified: true,
  },
  {
    id: 1,
    patient_name: "Jay Patel",
    rating: 5,
    review_text: "",
    source: "Google Review · Local Guide · 23 reviews",
    visit_department: "Google Rating",
    review_date_label: "3 months ago",
    profile_url: "https://www.google.com/maps/contrib/109968343930383139415/reviews?hl=en-IN",
    is_verified: true,
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: "24/7 Availability",
    description:
      "Uninterrupted ICU admissions, emergency stabilization, and medical coverage every hour of the year.",
  },
  {
    title: "Patient-focused Care",
    description:
      "Clinical care plans and bedside communication designed around patient dignity, safety, and clarity.",
  },
  {
    title: "Supportive Medical Staff",
    description:
      "Attentive physicians, nursing staff, and front-desk coordinators committed to calm, respectful guidance.",
  },
  {
    title: "Comfortable Environment",
    description:
      "Clean, sunlit wards and private air-conditioned rooms with dedicated seating and bedding for attendants.",
  },
  {
    title: "Professional Medical Support",
    description:
      "Disciplined bedside monitoring, modular procedural facilities, and structured recovery oversight in Gota.",
  },
];
