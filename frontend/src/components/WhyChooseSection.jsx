import { Clock, HeartHandshake, ShieldCheck, Sparkles, Users } from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "../data/hospitalDefaults";

const ICONS = [Clock, HeartHandshake, Users, Sparkles, ShieldCheck];

export default function WhyChooseSection() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200">
            Why Choose Us?
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-medical-900 sm:text-4xl">
            Care Built Around Trust, Comfort &amp; 24/7 Readiness
          </h2>
          <p className="text-base text-slate-600">
            Families across Gota and Chandlodiya rely on us for calm, responsive healthcare day and
            night.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICONS[idx] || ShieldCheck;
            return (
              <div
                key={item.title}
                className="rounded-3xl border border-slate-200/90 bg-gradient-to-b from-white to-medical-50/40 p-6 shadow-soft transition-all hover:-translate-y-1.5 hover:shadow-card"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-medical-600 to-cyanmed-600 text-white shadow-sm">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-base font-bold text-medical-900">{item.title}</h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
