import { Link } from "react-router-dom";
import { Clock, ExternalLink, MapPin, PhoneCall, Star } from "lucide-react";
import { useHospital } from "../context/HospitalContext";
import HospitalLogo from "./HospitalLogo";

export default function Footer() {
  const { hospitalInfo, services } = useHospital();
  const telHref = `tel:${hospitalInfo.phone.replace(/\s+/g, "")}`;
  const waHref = `https://wa.me/${hospitalInfo.whatsapp_number}?text=${encodeURIComponent(
    "Hello Gujarat ICU & Multi-speciality Hospital, I would like information regarding an appointment."
  )}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    hospitalInfo.map_query
  )}`;

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <HospitalLogo light />
            <p className="text-sm leading-relaxed text-slate-400">
              {hospitalInfo.name} provides 24-hour Intensive Care, Emergency Care, General Medicine,
              and Multispeciality support in Gota, Ahmedabad.
            </p>
            <div className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-amber-300 ring-1 ring-slate-800">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span>
                {Number(hospitalInfo.google_rating).toFixed(1)}/5 Google Rating ({hospitalInfo.google_review_count} reviews)
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                ["Home", "home"],
                ["About Hospital", "about"],
                ["Doctors & Team", "doctors"],
                ["Book Appointment", "appointment"],
                ["Hospital Gallery", "gallery"],
                ["Patient Reviews", "reviews"],
                ["Contact & Directions", "contact"],
              ].map(([label, id]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(id)}
                    className="hover:text-cyanmed-300 transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
              <li>
                <Link to="/admin" className="text-cyanmed-300 hover:underline">
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Medical Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {services.map((svc) => (
                <li key={svc.id || svc.slug}>
                  <button
                    type="button"
                    onClick={() => scrollTo("services")}
                    className="text-left hover:text-cyanmed-300 transition-colors"
                  >
                    {svc.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              24/7 Contact &amp; Location
            </h3>
            <div className="space-y-3 text-sm">
              <p className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="h-4 w-4 shrink-0 text-cyanmed-400 mt-1" />
                <span>{hospitalInfo.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <PhoneCall className="h-4 w-4 shrink-0 text-rose-400" />
                <a href={telHref} className="font-bold text-white hover:text-cyanmed-300">
                  {hospitalInfo.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5 text-emerald-300 font-medium">
                <Clock className="h-4 w-4 shrink-0" />
                <span>{hospitalInfo.hours_label}</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-50 transition-colors"
              >
                <img
                  src="/images/whatsapp-icon.png"
                  alt="WhatsApp"
                  className="h-4 w-4 rounded object-cover"
                />
                WhatsApp
              </a>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-2 text-xs font-bold text-white hover:bg-slate-700 transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Directions
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {hospitalInfo.name}. All rights reserved.
          </p>
          <p>Gota, Chandlodiya Road, Ahmedabad, Gujarat – 382481</p>
        </div>
      </div>
    </footer>
  );
}
