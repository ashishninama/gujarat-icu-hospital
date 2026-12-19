import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, Clock, Lock, Menu, PhoneCall, Star, X } from "lucide-react";
import { useHospital } from "../context/HospitalContext";
import HospitalLogo from "./HospitalLogo";

const NAV_ITEMS = [
  { label: "About Us", sectionId: "about" },
  { label: "Services", sectionId: "services", hasMenu: true },
  { label: "Our Doctors", sectionId: "doctors" },
  { label: "Facilities", sectionId: "gallery", hasMenu: true },
  { label: "Reviews", sectionId: "reviews" },
  { label: "Contact", sectionId: "contact" },
];

export default function Navbar() {
  const { hospitalInfo } = useHospital();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const telHref = `tel:${hospitalInfo.phone.replace(/\s+/g, "")}`;

  const handleNavClick = (sectionId) => {
    setMobileOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 120);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200/80 shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Right Utility Strip (matching clean reference header) */}
        <div className="hidden md:flex items-center justify-end gap-5 pt-2 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5 font-semibold text-medical-700">
            <Clock className="h-3.5 w-3.5 text-cyanmed-600" />
            {hospitalInfo.hours_label}
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-amber-600">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {Number(hospitalInfo.google_rating).toFixed(1)}/5 ({hospitalInfo.google_review_count} Google Reviews)
          </span>
          <button
            type="button"
            onClick={() => handleNavClick("contact")}
            className="hover:text-medical-700 transition-colors"
          >
            Directions &amp; Help
          </button>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1 hover:text-medical-700 transition-colors"
          >
            <Lock className="h-3 w-3" />
            Admin
          </Link>
        </div>

        {/* Main Navigation Bar */}
        <div className="flex items-center justify-between gap-4 py-3">
          <button
            type="button"
            onClick={() => handleNavClick("home")}
            className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-medical-500 rounded-lg"
            aria-label="Go to Gujarat ICU & Multi-speciality Hospital home"
          >
            <HospitalLogo />
          </button>

          <nav className="hidden xl:flex items-center gap-5" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => handleNavClick(item.sectionId)}
                className="inline-flex items-center gap-1 text-sm font-semibold text-slate-800 hover:text-medical-600 transition-colors"
              >
                <span>{item.label}</span>
                {item.hasMenu && <ChevronDown className="h-3.5 w-3.5 text-cyanmed-600" />}
              </button>
            ))}
          </nav>

          {/* Dual Pill CTA Buttons in Medical Blue & Cyan */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleNavClick("appointment")}
              className="rounded-full bg-gradient-to-r from-medical-600 to-cyanmed-600 px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:from-medical-700 hover:to-cyanmed-700 transition-all"
            >
              Book Appointment
            </button>
            <a
              href={telHref}
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-medical-600 bg-white px-5 py-2 text-xs sm:text-sm font-bold text-medical-700 hover:bg-medical-50 transition-colors"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              <span>{hospitalInfo.phone}</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex xl:hidden items-center justify-center rounded-xl border border-slate-200 p-2.5 text-slate-700 hover:bg-slate-100"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg">
          <div className="grid gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => handleNavClick(item.sectionId)}
                className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-slate-700 hover:bg-medical-50 hover:text-medical-700"
              >
                {item.label}
              </button>
            ))}
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
            >
              <Lock className="h-4 w-4" />
              Admin Dashboard
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => handleNavClick("appointment")}
              className="rounded-full bg-gradient-to-r from-medical-600 to-cyanmed-600 px-4 py-3 text-sm font-bold text-white"
            >
              Book Appointment
            </button>
            <a
              href={telHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-medical-600 px-4 py-2.5 text-sm font-bold text-medical-700"
            >
              <PhoneCall className="h-4 w-4" />
              {hospitalInfo.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
