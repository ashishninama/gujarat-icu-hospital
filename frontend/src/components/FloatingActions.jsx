import { CalendarCheck, PhoneCall } from "lucide-react";
import { useHospital } from "../context/HospitalContext";

export default function FloatingActions() {
  const { hospitalInfo } = useHospital();
  const telHref = `tel:${hospitalInfo.phone.replace(/\s+/g, "")}`;
  const waHref = `https://wa.me/${hospitalInfo.whatsapp_number}?text=${encodeURIComponent(
    "Hello Gujarat ICU & Multi-speciality Hospital, I need assistance with an appointment or hospital inquiry."
  )}`;

  const scrollToAppointment = () => {
    document.getElementById("appointment")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="fixed bottom-6 right-5 z-30 hidden md:flex flex-col gap-3">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Gujarat ICU Hospital"
          className="flex items-center gap-2.5 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-slate-800 shadow-lg ring-1 ring-slate-200 hover:bg-emerald-50 transition-all hover:scale-105"
        >
          <img
            src="/images/whatsapp-icon.png"
            alt="WhatsApp"
            className="h-6 w-6 rounded-full object-cover"
          />
          <span>WhatsApp Us</span>
        </a>
        <a
          href={telHref}
          aria-label="Emergency 24/7 Call"
          className="flex items-center gap-2.5 rounded-full bg-gradient-to-r from-rose-600 to-rose-500 px-4 py-3 text-sm font-bold text-white shadow-lg hover:from-rose-700 hover:to-rose-600 transition-all hover:scale-105"
        >
          <PhoneCall className="h-5 w-5" />
          <span>24/7 Emergency</span>
        </a>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-slate-200 bg-white/95 backdrop-blur md:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <a
          href={telHref}
          className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-bold text-medical-700 active:bg-medical-50"
        >
          <PhoneCall className="h-4 w-4" />
          <span>Emergency Call</span>
        </a>
        <button
          type="button"
          onClick={scrollToAppointment}
          className="flex flex-col items-center justify-center gap-1 bg-gradient-to-r from-medical-600 to-cyanmed-600 py-2.5 text-[11px] font-bold text-white"
        >
          <CalendarCheck className="h-4 w-4" />
          <span>Book Visit</span>
        </button>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-bold text-emerald-700 active:bg-emerald-50"
        >
          <img
            src="/images/whatsapp-icon.png"
            alt="WhatsApp"
            className="h-4 w-4 rounded-full object-cover"
          />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
