import { useEffect, useState } from "react";
import {
  AlertCircle,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MessageSquare,
  PhoneCall,
  Stethoscope,
  User,
} from "lucide-react";
import { useHospital } from "../context/HospitalContext";
import { api } from "../services/api";

const TIME_SLOTS = [
  "Morning (09:00 AM – 12:00 PM)",
  "Afternoon (12:00 PM – 04:00 PM)",
  "Evening (04:00 PM – 08:00 PM)",
  "Night / Urgent (24-Hour Duty)",
];

const PHONE_REGEX = /^(\+91[\-\s]?)?[6-9]\d{9}$|^0\d{10}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AppointmentSection() {
  const { hospitalInfo, services, selectedDepartment } = useHospital();
  const todayStr = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    patient_name: "",
    mobile_number: "",
    email: "",
    department: selectedDepartment || "General Medicine",
    preferred_date: todayStr,
    preferred_time: TIME_SLOTS[0],
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [confirmedAppointment, setConfirmedAppointment] = useState(null);

  useEffect(() => {
    if (selectedDepartment) {
      setForm((prev) => ({ ...prev, department: selectedDepartment }));
    }
  }, [selectedDepartment]);

  const validate = () => {
    const next = {};
    if (!form.patient_name.trim() || form.patient_name.trim().length < 2) {
      next.patient_name = "Please enter the patient's full name (at least 2 characters).";
    }
    const cleanPhone = form.mobile_number.replace(/[\s\-()]/g, "");
    if (!PHONE_REGEX.test(cleanPhone)) {
      next.mobile_number = "Enter a valid 10-digit Indian mobile number.";
    }
    if (form.email.trim() && !EMAIL_REGEX.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.department) {
      next.department = "Please select a department.";
    }
    if (!form.preferred_date) {
      next.preferred_date = "Please choose your preferred appointment date.";
    } else if (form.preferred_date < todayStr) {
      next.preferred_date = "Appointment date cannot be in the past.";
    }
    if (!form.preferred_time) {
      next.preferred_time = "Please select a preferred time slot.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    setConfirmedAppointment(null);

    if (!validate()) return;

    setSubmitting(true);
    try {
      const saved = await api.createAppointment({
        patient_name: form.patient_name.trim(),
        mobile_number: form.mobile_number.trim(),
        email: form.email.trim() || null,
        department: form.department,
        preferred_date: form.preferred_date,
        preferred_time: form.preferred_time,
        message: form.message.trim(),
      });
      setConfirmedAppointment(saved);
      setForm({
        patient_name: "",
        mobile_number: "",
        email: "",
        department: services[0]?.title || "General Medicine",
        preferred_date: todayStr,
        preferred_time: TIME_SLOTS[0],
        message: "",
      });
      setErrors({});
    } catch (err) {
      setServerError(
        err?.message ||
          "Unable to reach the appointment server right now. Please call 090999 14400 directly so our 24/7 desk can assist you."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const telHref = `tel:${hospitalInfo.phone.replace(/\s+/g, "")}`;

  return (
    <section
      id="appointment"
      className="relative bg-gradient-to-br from-medical-900 via-medical-800 to-cyanmed-800 py-16 sm:py-24 text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cyanmed-200 ring-1 ring-white/20">
              <CalendarCheck className="h-3.5 w-3.5" />
              Appointment Booking
            </span>

            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Schedule Your Visit or Consultation
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-medical-100">
              Submit your preferred department, date, and time. Your request is saved directly to
              our hospital appointment system for confirmation by our reception desk.
            </p>

            <div className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur space-y-3">
              <div className="flex items-center gap-2.5 text-rose-200 font-bold text-sm">
                <PhoneCall className="h-4 w-4" />
                <span>For Immediate ICU or Medical Emergency</span>
              </div>
              <p className="text-xs text-medical-100 leading-relaxed">
                Do not wait for an online slot during an emergency. Our hospital is{" "}
                <strong>Open 24 Hours</strong>—call our emergency desk directly anytime.
              </p>
              <a
                href={telHref}
                className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-rose-500 transition-colors"
              >
                <PhoneCall className="h-4 w-4" />
                Call {hospitalInfo.phone} Now
              </a>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/20 bg-white/5">
              <img
                src="/images/hospital/consultation-room-2.jpg"
                alt="Doctor consultation room at Gujarat ICU & Multi-speciality Hospital"
                loading="lazy"
                className="h-48 w-full object-cover"
              />
              <div className="px-4 py-3 text-xs text-cyanmed-100">
                Clean, private OPD consultation cabins at Shlok Infinity B, 608–613, Gota
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white p-6 sm:p-8 text-slate-800 shadow-2xl">
              <h3 className="font-display text-xl font-extrabold text-medical-900">
                Patient Appointment Request Form
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Fields marked with * are required. Real-time server confirmation will be shown on
                submission.
              </p>

              {confirmedAppointment && (
                <div
                  role="status"
                  className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
                    <div className="space-y-1 text-sm">
                      <p className="font-bold">
                        Appointment Request Received — Reference:{" "}
                        <span className="font-mono text-emerald-800">
                          {confirmedAppointment.reference_code}
                        </span>
                      </p>
                      <p className="text-xs text-emerald-800">
                        Patient: <strong>{confirmedAppointment.patient_name}</strong> · Department:{" "}
                        <strong>{confirmedAppointment.department}</strong> · Date:{" "}
                        <strong>{confirmedAppointment.preferred_date}</strong> (
                        {confirmedAppointment.preferred_time})
                      </p>
                      <p className="text-xs text-emerald-700">
                        Status:{" "}
                        <span className="uppercase font-semibold">
                          {confirmedAppointment.status}
                        </span>
                        . Our reception team will confirm your visit shortly.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {serverError && (
                <div
                  role="alert"
                  className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-900"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 shrink-0 text-rose-600 mt-0.5" />
                    <div className="text-sm space-y-1">
                      <p className="font-bold">Could Not Submit Appointment</p>
                      <p className="text-xs">{serverError}</p>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="appt-name">
                    Patient Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                    <input
                      id="appt-name"
                      type="text"
                      value={form.patient_name}
                      onChange={(e) => setForm({ ...form, patient_name: e.target.value })}
                      placeholder="Enter full name"
                      className="w-full rounded-xl border border-slate-200 pl-10 pr-3.5 py-2.5 text-sm focus:border-medical-500 focus:outline-none focus:ring-2 focus:ring-medical-200"
                    />
                  </div>
                  {errors.patient_name && (
                    <p className="mt-1 text-xs text-rose-600">{errors.patient_name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="appt-phone">
                    Mobile Number *
                  </label>
                  <div className="relative">
                    <PhoneCall className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                    <input
                      id="appt-phone"
                      type="tel"
                      value={form.mobile_number}
                      onChange={(e) => setForm({ ...form, mobile_number: e.target.value })}
                      placeholder="e.g. 9876543210"
                      className="w-full rounded-xl border border-slate-200 pl-10 pr-3.5 py-2.5 text-sm focus:border-medical-500 focus:outline-none focus:ring-2 focus:ring-medical-200"
                    />
                  </div>
                  {errors.mobile_number && (
                    <p className="mt-1 text-xs text-rose-600">{errors.mobile_number}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="appt-email">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                    <input
                      id="appt-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="patient@example.com (optional)"
                      className="w-full rounded-xl border border-slate-200 pl-10 pr-3.5 py-2.5 text-sm focus:border-medical-500 focus:outline-none focus:ring-2 focus:ring-medical-200"
                    />
                  </div>
                  {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="appt-dept">
                    Select Department *
                  </label>
                  <div className="relative">
                    <Stethoscope className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                    <select
                      id="appt-dept"
                      value={form.department}
                      onChange={(e) => setForm({ ...form, department: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3.5 py-2.5 text-sm focus:border-medical-500 focus:outline-none focus:ring-2 focus:ring-medical-200"
                    >
                      {services.map((svc) => (
                        <option key={svc.slug || svc.title} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.department && (
                    <p className="mt-1 text-xs text-rose-600">{errors.department}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="appt-date">
                    Preferred Appointment Date *
                  </label>
                  <input
                    id="appt-date"
                    type="date"
                    min={todayStr}
                    value={form.preferred_date}
                    onChange={(e) => setForm({ ...form, preferred_date: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-medical-500 focus:outline-none focus:ring-2 focus:ring-medical-200"
                  />
                  {errors.preferred_date && (
                    <p className="mt-1 text-xs text-rose-600">{errors.preferred_date}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="appt-time">
                    Preferred Time *
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                    <select
                      id="appt-time"
                      value={form.preferred_time}
                      onChange={(e) => setForm({ ...form, preferred_time: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3.5 py-2.5 text-sm focus:border-medical-500 focus:outline-none focus:ring-2 focus:ring-medical-200"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.preferred_time && (
                    <p className="mt-1 text-xs text-rose-600">{errors.preferred_time}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="appt-msg">
                    Message / Symptoms (Optional)
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                    <textarea
                      id="appt-msg"
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Briefly describe your consultation need or preferred notes..."
                      className="w-full rounded-xl border border-slate-200 pl-10 pr-3.5 py-2.5 text-sm focus:border-medical-500 focus:outline-none focus:ring-2 focus:ring-medical-200"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-medical-600 to-cyanmed-600 px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-glow hover:from-medical-700 hover:to-cyanmed-700 disabled:opacity-60 transition-all"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Submitting Appointment Request...
                      </>
                    ) : (
                      <>
                        <CalendarCheck className="h-5 w-5" />
                        Submit Appointment
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
