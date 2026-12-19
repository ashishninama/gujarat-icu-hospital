import { Clock, MapPin, PhoneCall, Star } from "lucide-react";
import { useHospital } from "../context/HospitalContext";

export default function HeroSection() {
  const { hospitalInfo } = useHospital();
  const telHref = `tel:${hospitalInfo.phone.replace(/\s+/g, "")}`;

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative bg-white">
      {/* Full-Bleed Consultation Photograph Hero with Dark Left Scrim */}
      <div className="relative min-h-[520px] sm:min-h-[560px] lg:min-h-[600px] w-full overflow-hidden">
        <img
          src="/images/hospital/hero-consultation.jpg"
          alt="Doctor consultation and patient care at Gujarat ICU & Multi-speciality Hospital"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Rich Sapphire-to-Aqua Editorial Scrim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(8, 34, 71, 0.92) 0%, rgba(10, 66, 130, 0.74) 45%, rgba(0, 134, 168, 0.24) 78%, rgba(8, 34, 71, 0.08) 100%)",
          }}
        />

        {/* Hero Foreground Content */}
        <div className="relative z-10 mx-auto flex min-h-[520px] sm:min-h-[560px] lg:min-h-[600px] max-w-7xl flex-col justify-center px-4 pb-24 pt-14 sm:px-6 lg:px-8">
          <div className="max-w-xl space-y-5 animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-cyanmed-100 backdrop-blur-md ring-1 ring-cyanmed-300/35">
              <span className="inline-flex h-2 w-2 rounded-full bg-cyanmed-300 animate-ping" />
              <span>{hospitalInfo.hours_label} · Gota, Ahmedabad</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.12] text-white drop-shadow-sm">
              Your Health, Our Priority.
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-medical-50/95 max-w-lg">
              Compassionate Care, Advanced Treatment, Better Tomorrow. Round-the-clock ICU,
              emergency care, and multispeciality support at Chandlodiya Road, Gota.
            </p>

            {/* Primary Pill CTA Buttons: Ice-White & Vibrant Emergency Coral */}
            <div className="flex flex-wrap items-center gap-3.5 pt-3">
              <button
                type="button"
                onClick={() => scrollTo("appointment")}
                className="rounded-full bg-white px-7 py-3.5 text-sm sm:text-base font-bold text-medical-800 shadow-lg ring-2 ring-cyanmed-300/40 hover:bg-cyanmed-50 transition-all hover:-translate-y-0.5"
              >
                Book an Appointment
              </button>

              <a
                href={telHref}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-rose-500 px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-lg hover:from-rose-700 hover:to-rose-600 transition-all hover:-translate-y-0.5"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Emergency: {hospitalInfo.phone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Multi-Tone Sapphire, Aqua & Ice-Cyan Curved Wave */}
        <svg
          viewBox="0 0 1440 118"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 z-10 h-16 sm:h-24 w-full"
        >
          <defs>
            <linearGradient id="heroCurveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#082247" />
              <stop offset="52%" stopColor="#0086A8" />
              <stop offset="100%" stopColor="#32C2DE" />
            </linearGradient>
          </defs>
          <path
            d="M0,34 C380,108 980,8 1440,66 L1440,118 L0,118 Z"
            fill="#ADEAF4"
            fillOpacity="0.85"
          />
          <path
            d="M0,52 C420,112 1030,26 1440,84 L1440,118 L0,118 Z"
            fill="url(#heroCurveGrad)"
          />
          <path
            d="M0,74 C460,118 1090,48 1440,102 L1440,118 L0,118 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      {/* Verified Hospital Information Strip Beneath Curve */}
      <div className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-6 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3.5 rounded-2xl border border-medical-100 bg-medical-50/40 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-medical-100 text-medical-700">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Availability
              </p>
              <p className="text-sm font-extrabold text-slate-900">{hospitalInfo.hours_label}</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
              <Star className="h-5 w-5 fill-amber-500 text-amber-500" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Google Rating
              </p>
              <p className="text-sm font-extrabold text-slate-900">
                {Number(hospitalInfo.google_rating).toFixed(1)}/5 ({hospitalInfo.google_review_count} reviews)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-medical-100 text-medical-700">
              <PhoneCall className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                24/7 Helpline
              </p>
              <a href={telHref} className="text-sm font-extrabold text-medical-900 hover:underline">
                {hospitalInfo.phone}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyanmed-100 text-cyanmed-700">
              <MapPin className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Gota, Ahmedabad
              </p>
              <p className="text-xs font-bold text-slate-900 truncate">
                Shlok Infinity B, 608–613
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
