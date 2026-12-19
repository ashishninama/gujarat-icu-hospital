import { Building2, Compass, HeartHandshake, ShieldCheck, Target } from "lucide-react";
import { useHospital } from "../context/HospitalContext";

const INFRASTRUCTURE_HIGHLIGHTS = [
  {
    src: "/images/hospital/reception-lounge.jpg",
    title: "Reception & Waiting Lounge",
    subtitle: "Welcoming front desk & comfortable seating for families",
  },
  {
    src: "/images/hospital/icu-ward-2.jpg",
    title: "Dedicated ICU Bays",
    subtitle: "Well-lit critical care beds with bedside monitoring",
  },
  {
    src: "/images/hospital/modular-ot.jpg",
    title: "Modular Operation Theatre",
    subtitle: "Clean surgical & procedural suite with modern workstation",
  },
  {
    src: "/images/hospital/patient-room-1.jpg",
    title: "Private Patient Rooms",
    subtitle: "Air-conditioned recovery rooms with attendant bed",
  },
];

export default function AboutSection() {
  const { hospitalInfo } = useHospital();

  return (
    <section id="about" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-cyanmed-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-cyanmed-700 ring-1 ring-cyanmed-200">
              <Building2 className="h-3.5 w-3.5" />
              About Our Hospital
            </div>

            <h2 className="font-display text-3xl font-extrabold tracking-tight text-medical-900 sm:text-4xl">
              Dedicated 24-Hour Critical &amp; Multispeciality Care in Gota
            </h2>

            <p className="text-base leading-relaxed text-slate-600">{hospitalInfo.about_intro}</p>

            <div className="grid gap-4 sm:grid-cols-2 pt-2">
              <div className="rounded-2xl border border-medical-100 bg-gradient-to-br from-medical-50/80 to-white p-5 shadow-soft">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-medical-600 text-white shadow-sm">
                  <Target className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-medical-900">Our Mission</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {hospitalInfo.mission}
                </p>
              </div>

              <div className="rounded-2xl border border-cyanmed-100 bg-gradient-to-br from-cyanmed-50/80 to-white p-5 shadow-soft">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyanmed-600 text-white shadow-sm">
                  <Compass className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-medical-900">Our Vision</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {hospitalInfo.vision}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-200/70 bg-gradient-to-r from-emerald-50/70 to-cyanmed-50/40 p-5 flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
                <HeartHandshake className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  Patient-Focused Healthcare Approach
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  Guided by Trust, Care, and Cure, we prioritize transparent updates for attendants,
                  clean clinical wards, attentive 24/7 nursing, and calm inpatient comfort.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-medical-900">
                  Hospital Environment &amp; Infrastructure
                </h3>
                <p className="text-sm text-slate-500">
                  Actual photographs from Shlok Infinity B, 608–613, Gota
                </p>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
                <ShieldCheck className="h-3.5 w-3.5" />
                Verified Photos
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {INFRASTRUCTURE_HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition-all hover:-translate-y-1 hover:shadow-card"
                >
                  <div className="h-44 overflow-hidden bg-slate-100">
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="font-display text-sm font-bold text-medical-900">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs text-slate-600">{item.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
