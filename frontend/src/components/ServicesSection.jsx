import { useState } from "react";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { useHospital } from "../context/HospitalContext";

export default function ServicesSection() {
  const { services, setSelectedDepartment } = useHospital();
  const [activeService, setActiveService] = useState(null);

  const handleBookService = (serviceTitle) => {
    setSelectedDepartment(serviceTitle);
    setActiveService(null);
    document.getElementById("appointment")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="services"
      className="bg-gradient-to-b from-slate-50 via-medical-50/40 to-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-medical-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-medical-800">
            Confirmed Medical Services
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-medical-900 sm:text-4xl">
            Focused Critical Care &amp; Multispeciality Services
          </h2>
          <p className="text-base text-slate-600">
            Every core service offered at Gujarat ICU &amp; Multi-speciality Hospital is backed by
            24-hour medical readiness and attentive nursing support.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.id || service.slug}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card"
            >
              {service.image_url && (
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={service.image_url}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-medical-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 flex-1">
                    {service.short_description}
                  </p>

                  {Array.isArray(service.features) && service.features.length > 0 && (
                    <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4">
                      {service.features.slice(0, 3).map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-cyanmed-600 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-5 flex items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveService(service)}
                      className="text-xs font-bold text-medical-700 hover:text-medical-900 underline underline-offset-4"
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() => handleBookService(service.title)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-medical-50 px-3.5 py-2 text-xs font-bold text-medical-700 hover:bg-medical-600 hover:text-white transition-colors"
                    >
                      Book Visit
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
          ))}
        </div>
      </div>

      {activeService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveService(null)}
              className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-slate-700 shadow hover:bg-white"
              aria-label="Close service details"
            >
              <X className="h-5 w-5" />
            </button>

            {activeService.image_url && (
              <img
                src={activeService.image_url}
                alt={activeService.title}
                className="h-56 w-full object-cover"
              />
            )}

            <div className="p-6 sm:p-8 space-y-4">
              <h3 id="service-modal-title" className="font-display text-2xl font-extrabold text-medical-900">
                {activeService.title}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                {activeService.detailed_description}
              </p>

              {Array.isArray(activeService.features) && activeService.features.length > 0 && (
                <div className="rounded-2xl bg-medical-50/70 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-medical-800 mb-2">
                    Key Care Highlights
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {activeService.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-sm text-slate-700">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleBookService(activeService.title)}
                  className="rounded-xl bg-gradient-to-r from-medical-600 to-cyanmed-600 px-5 py-2.5 text-sm font-bold text-white hover:from-medical-700 hover:to-cyanmed-700"
                >
                  Book {activeService.title} Appointment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
