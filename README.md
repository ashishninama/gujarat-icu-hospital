# Gujarat ICU & Multi-speciality Hospital — Full-Stack Web Platform

Modern, responsive healthcare website and Admin Dashboard built with **React.js + Tailwind CSS + Python FastAPI + SQLAlchemy (MySQL / SQLite)**.

## Verified Hospital Details
- **Hospital Name:** Gujarat ICU & Multi-speciality Hospital
- **Tagline:** Trust · Care · Cure
- **Address:** Shlok Infinity B, 608–613, Chandlodiya Road, Opposite Vishvakarma Temple, Gota, Ahmedabad, Gujarat – 382481
- **Contact:** 090999 14400
- **Hours:** Open 24 Hours
- **Google Rating:** 5.0 / 5 (15 reviews)

## Running Locally

### 1. Start FastAPI Backend (Port 8000)
```powershell
cd gujarat-icu-hospital\backend
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```
By default, SQLite (`hospital.db`) is created and seeded automatically on first boot.
To use **MySQL**, run `backend/schema.sql`, copy `backend/.env.example` to `backend/.env`, and set:
```env
DATABASE_URL=mysql+pymysql://username:password@localhost:3306/gujarat_icu_hospital
```

### 2. Start React Frontend (Port 5173)
```powershell
cd gujarat-icu-hospital\frontend
npm run dev
```

## Admin Dashboard (`/admin`)
- **Super Admin (`super_admin`):** `admin` / `GujaratICU@2026`
- **Front Desk Staff (`staff`):** `desk` / `FrontDesk@2026`
