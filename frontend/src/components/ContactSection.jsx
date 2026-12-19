import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  MapPin,
  PhoneCall,
  Send,
} from "lucide-react";
import { useHospital } from "../context/HospitalContext";
import { api } from "../services/api";

const PHONE_REGEX = /^(\+91[\-\s]?)?[6-9]\d{9}$|^0\d{10}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const { hospitalInfo } = useHospital();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [serverError, setServerError] = useState("");

  const telHref = `tel:${hospitalInfo.phone.replace(/\s+/g, "")}`;
  const waHref = `https://wa.me/${hospitalInfo.whatsapp_number}`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    hospitalInfo.map_query
  )}`;
  const embedMapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    hospitalInfo.map_query
  )}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    if (!PHONE_REGEX.test(form.phone.replace(/[\s\-()]/g, ""))) {
      next.phone = "Enter a valid 10-digit Indian phone number.";
    }
    if (form.email.trim() && !EMAIL_REGEX.test(form.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!form.subject.trim()) {
      next.subject = "Please enter a subject.";
    }
    if (!form.message.trim() || form.message.trim().length < 5) {
      next.message = "Please enter your message (at least 5 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg("");
    setServerError("");
    if (!validate()) return;

    setSubmitting(true);
    try {
      await api.submitContact({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || null,
        subject: form.subject.trim(),
        message: form.message.trim(),
      });
      setSuccessMsg("Your inquiry has been received by our hospital desk. We will respond promptly.");
      setForm({ name: "", phone: "", email: "", subject: "", message: "" });
      setErrors({});
    } catch (err) {
      setServerError(
        err?.message ||
          "Unable to send message online right now. Please call 090999 14400 directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-cyanmed-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cyanmed-700 ring-1 ring-cyanmed-200">
            Contact &amp; Directions
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-medical-900 sm:text-4xl">
            Visit Gujarat ICU &amp; Multi-speciality Hospital
          </h2>
          <p className="text-base text-slate-600">
            Conveniently located on Chandlodiya Road, Opposite Vishvakarma Temple in Gota,
            Ahmedabad.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-medical-600 text-white">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-medical-800">
                    Hospital Address
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-800 leading-relaxed">
                    {hospitalInfo.address}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white">
                  <PhoneCall className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    24/7 Helpline
                  </p>
                  <a
                    href={telHref}
                    className="mt-1 block text-base font-extrabold text-medical-900 hover:text-medical-600"
                  >
                    {hospitalInfo.phone}
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Hospital Hours
                  </p>
                  <p className="mt-1 text-base font-extrabold text-emerald-700">
                    {hospitalInfo.hours_label}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-medical-600 to-cyanmed-600 px-5 py-3 text-sm font-bold text-white hover:from-medical-700 hover:to-cyanmed-700 transition-all"
              >
                <MapPin className="h-4 w-4" />
                Get Directions
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-white px-5 py-3 text-sm font-bold text-emerald-700 shadow-sm hover:bg-emerald-50 transition-colors"
              >
                <img
                  src="/images/whatsapp-icon.png"
                  alt="WhatsApp"
                  className="h-5 w-5 rounded object-cover"
                />
                WhatsApp Hospital Desk
              </a>
            </div>

            <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-soft bg-slate-100">
              <iframe
                title="Gujarat ICU & Multi-speciality Hospital Location Map"
                src={embedMapUrl}
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-slate-200 bg-slate-50/60 p-6 sm:p-8 shadow-soft">
              <h3 className="font-display text-xl font-extrabold text-medical-900">
                Send an Inquiry
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Have a question regarding admissions, visiting hours, or specialist consultations?
                Send us a message below.
              </p>

              {successMsg && (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
                  <span>{successMsg}</span>
                </div>
              )}

              {serverError && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900"
                >
                  <AlertCircle className="h-5 w-5 shrink-0 text-rose-600 mt-0.5" />
                  <span>{serverError}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="c-name">
                      Your Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full name"
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-medical-500 focus:outline-none focus:ring-2 focus:ring-medical-200"
                    />
                    {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="c-phone">
                      Phone Number *
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-medical-500 focus:outline-none focus:ring-2 focus:ring-medical-200"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="c-email">
                      Email (Optional)
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-medical-500 focus:outline-none focus:ring-2 focus:ring-medical-200"
                    />
                    {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="c-subject">
                      Subject *
                    </label>
                    <input
                      id="c-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="e.g. ICU Bed Inquiry / OPD Timings"
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-medical-500 focus:outline-none focus:ring-2 focus:ring-medical-200"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs text-rose-600">{errors.subject}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5" htmlFor="c-msg">
                    Message *
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Write your inquiry..."
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-medical-500 focus:outline-none focus:ring-2 focus:ring-medical-200"
                  />
                  {errors.message && <p className="mt-1 text-xs text-rose-600">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-medical-600 to-cyanmed-600 px-6 py-3.5 text-sm font-bold text-white shadow-glow hover:from-medical-700 hover:to-cyanmed-700 disabled:opacity-60 transition-all"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
