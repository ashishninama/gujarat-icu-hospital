import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Images,
  Loader2,
  Lock,
  LogOut,
  MessageSquare,
  Plus,
  RefreshCw,
  Shield,
  Star,
  Stethoscope,
  Trash2,
  Upload,
  UserCheck,
  Users,
} from "lucide-react";
import HospitalLogo from "../components/HospitalLogo";
import { useHospital } from "../context/HospitalContext";
import { api } from "../services/api";

const TABS = [
  { id: "appointments", label: "Appointments", icon: CalendarCheck },
  { id: "contacts", label: "Inquiries", icon: MessageSquare },
  { id: "doctors", label: "Doctors", icon: Users },
  { id: "services", label: "Services", icon: Stethoscope },
  { id: "gallery", label: "Gallery", icon: Images },
  { id: "testimonials", label: "Testimonials", icon: Star },
  { id: "hospital", label: "Hospital Info", icon: Building2 },
];

export default function AdminDashboardPage() {
  const { refreshPublicData } = useHospital();
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState("appointments");
  const [stats, setStats] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [contacts, setContacts] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [services, setServices] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [hospitalForm, setHospitalForm] = useState(null);
  const [feedback, setFeedback] = useState({ type: "", text: "" });
  const [loadingTab, setLoadingTab] = useState(false);

  const [doctorForm, setDoctorForm] = useState({
    id: null,
    name: "",
    qualification: "",
    specialization: "",
    department: "General Medicine",
    experience: "",
    photo_url: "/images/hospital/medical-consultation.jpg",
    availability: "By Appointment",
    bio: "",
    is_placeholder: false,
    is_active: true,
    display_order: 0,
  });

  const [serviceForm, setServiceForm] = useState({
    id: null,
    title: "",
    slug: "",
    short_description: "",
    detailed_description: "",
    icon_name: "HeartPulse",
    image_url: "/images/hospital/icu-ward-1.jpg",
    featuresText: "",
    is_active: true,
    display_order: 0,
  });

  const [galleryUpload, setGalleryUpload] = useState({
    title: "",
    category: "ICU",
    caption: "",
    file: null,
  });

  const [reviewForm, setReviewForm] = useState({
    id: null,
    patient_name: "",
    rating: 5,
    review_text: "",
    source: "Google Review",
    visit_department: "General Medicine",
    is_verified: true,
    is_active: true,
  });

  const isSuperAdmin = user?.role === "super_admin";

  const notify = (type, text) => {
    setFeedback({ type, text });
    setTimeout(() => setFeedback({ type: "", text: "" }), 5000);
  };

  const loadDashboardData = useCallback(async () => {
    setLoadingTab(true);
    try {
      const [st, appts, msgs, docs, svcs, gal, revs, info] = await Promise.all([
        api.getAdminStats(),
        api.getAdminAppointments(statusFilter),
        api.getAdminContacts(),
        api.getAdminDoctors(),
        api.getAdminServices(),
        api.getAdminGallery(),
        api.getAdminTestimonials(),
        api.getHospitalInfo(),
      ]);
      setStats(st);
      setAppointments(appts);
      setContacts(msgs);
      setDoctors(docs);
      setServices(svcs);
      setGallery(gal);
      setTestimonials(revs);
      setHospitalForm(info);
    } catch (err) {
      notify("error", err.message || "Failed to load admin data.");
    } finally {
      setLoadingTab(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    const token = localStorage.getItem("gimh_admin_token");
    if (!token) {
      setCheckingAuth(false);
      return;
    }
    api
      .getMe()
      .then((me) => {
        setUser(me);
      })
      .catch(() => {
        localStorage.removeItem("gimh_admin_token");
      })
      .finally(() => setCheckingAuth(false));
  }, []);

  useEffect(() => {
    if (user) {
      loadDashboardData();
    }
  }, [user, loadDashboardData]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      const res = await api.login(loginForm.username.trim(), loginForm.password);
      localStorage.setItem("gimh_admin_token", res.access_token);
      setUser(res.user);
    } catch (err) {
      setLoginError(err.message || "Invalid credentials.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("gimh_admin_token");
    setUser(null);
  };

  const handleAppointmentStatus = async (id, status) => {
    try {
      await api.updateAppointment(id, { status });
      notify("success", `Appointment updated to ${status}.`);
      await loadDashboardData();
    } catch (err) {
      notify("error", err.message);
    }
  };

  const handleDeleteAppointment = async (id) => {
    try {
      await api.deleteAppointment(id);
      notify("success", "Appointment removed.");
      await loadDashboardData();
    } catch (err) {
      notify("error", err.message);
    }
  };

  const handleContactStatus = async (id, status) => {
    try {
      await api.updateContactStatus(id, status);
      notify("success", `Inquiry marked as ${status}.`);
      await loadDashboardData();
    } catch (err) {
      notify("error", err.message);
    }
  };

  const handleImageFileUpload = async (file, onUrl) => {
    if (!file) return;
    try {
      const res = await api.uploadImageFile(file);
      onUrl(res.url);
      notify("success", "Image uploaded successfully.");
    } catch (err) {
      notify("error", err.message);
    }
  };

  const handleSaveDoctor = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: doctorForm.name,
        qualification: doctorForm.qualification,
        specialization: doctorForm.specialization,
        department: doctorForm.department,
        experience: doctorForm.experience,
        photo_url: doctorForm.photo_url,
        availability: doctorForm.availability,
        bio: doctorForm.bio,
        is_placeholder: doctorForm.is_placeholder,
        is_active: doctorForm.is_active,
        display_order: Number(doctorForm.display_order) || 0,
      };
      if (doctorForm.id) {
        await api.updateDoctor(doctorForm.id, payload);
        notify("success", "Doctor profile updated.");
      } else {
        await api.createDoctor(payload);
        notify("success", "Doctor profile created.");
      }
      setDoctorForm({
        id: null,
        name: "",
        qualification: "",
        specialization: "",
        department: "General Medicine",
        experience: "",
        photo_url: "/images/hospital/medical-consultation.jpg",
        availability: "By Appointment",
        bio: "",
        is_placeholder: false,
        is_active: true,
        display_order: 0,
      });
      await Promise.all([loadDashboardData(), refreshPublicData()]);
    } catch (err) {
      notify("error", err.message);
    }
  };

  const handleDeleteDoctor = async (id) => {
    try {
      await api.deleteDoctor(id);
      notify("success", "Doctor profile deleted.");
      await Promise.all([loadDashboardData(), refreshPublicData()]);
    } catch (err) {
      notify("error", err.message);
    }
  };

  const handleSaveService = async (e) => {
    e.preventDefault();
    try {
      const slug =
        serviceForm.slug.trim() ||
        serviceForm.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");
      const payload = {
        title: serviceForm.title,
        slug,
        short_description: serviceForm.short_description,
        detailed_description: serviceForm.detailed_description,
        icon_name: serviceForm.icon_name,
        image_url: serviceForm.image_url,
        features: serviceForm.featuresText
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean),
        is_active: serviceForm.is_active,
        display_order: Number(serviceForm.display_order) || 0,
      };
      if (serviceForm.id) {
        await api.updateService(serviceForm.id, payload);
        notify("success", "Service updated.");
      } else {
        await api.createService(payload);
        notify("success", "Service created.");
      }
      setServiceForm({
        id: null,
        title: "",
        slug: "",
        short_description: "",
        detailed_description: "",
        icon_name: "HeartPulse",
        image_url: "/images/hospital/icu-ward-1.jpg",
        featuresText: "",
        is_active: true,
        display_order: 0,
      });
      await Promise.all([loadDashboardData(), refreshPublicData()]);
    } catch (err) {
      notify("error", err.message);
    }
  };

  const handleDeleteService = async (id) => {
    try {
      await api.deleteService(id);
      notify("success", "Service deleted.");
      await Promise.all([loadDashboardData(), refreshPublicData()]);
    } catch (err) {
      notify("error", err.message);
    }
  };

  const handleUploadGallery = async (e) => {
    e.preventDefault();
    if (!galleryUpload.file) {
      notify("error", "Please select an image file to upload.");
      return;
    }
    try {
      await api.uploadGalleryPhoto(galleryUpload);
      setGalleryUpload({ title: "", category: "ICU", caption: "", file: null });
      notify("success", "Photo uploaded to Hospital Gallery.");
      await Promise.all([loadDashboardData(), refreshPublicData()]);
    } catch (err) {
      notify("error", err.message);
    }
  };

  const handleToggleGalleryActive = async (item) => {
    try {
      await api.updateGalleryItem(item.id, {
        title: item.title,
        category: item.category,
        caption: item.caption || "",
        image_url: item.image_url,
        is_active: !item.is_active,
        display_order: item.display_order,
      });
      notify("success", "Gallery visibility updated.");
      await Promise.all([loadDashboardData(), refreshPublicData()]);
    } catch (err) {
      notify("error", err.message);
    }
  };

  const handleDeleteGallery = async (id) => {
    try {
      await api.deleteGalleryItem(id);
      notify("success", "Gallery photo removed.");
      await Promise.all([loadDashboardData(), refreshPublicData()]);
    } catch (err) {
      notify("error", err.message);
    }
  };

  const handleSaveReview = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        patient_name: reviewForm.patient_name,
        rating: Number(reviewForm.rating),
        review_text: reviewForm.review_text,
        source: reviewForm.source,
        visit_department: reviewForm.visit_department,
        is_verified: reviewForm.is_verified,
        is_active: reviewForm.is_active,
      };
      if (reviewForm.id) {
        await api.updateTestimonial(reviewForm.id, payload);
        notify("success", "Testimonial updated.");
      } else {
        await api.createTestimonial(payload);
        notify("success", "Verified testimonial published.");
      }
      setReviewForm({
        id: null,
        patient_name: "",
        rating: 5,
        review_text: "",
        source: "Google Review",
        visit_department: "General Medicine",
        is_verified: true,
        is_active: true,
      });
      await Promise.all([loadDashboardData(), refreshPublicData()]);
    } catch (err) {
      notify("error", err.message);
    }
  };

  const handleDeleteReview = async (id) => {
    try {
      await api.deleteTestimonial(id);
      notify("success", "Testimonial deleted.");
      await Promise.all([loadDashboardData(), refreshPublicData()]);
    } catch (err) {
      notify("error", err.message);
    }
  };

  const handleSaveHospitalInfo = async (e) => {
    e.preventDefault();
    try {
      await api.updateHospitalInfo({
        name: hospitalForm.name,
        tagline: hospitalForm.tagline,
        address: hospitalForm.address,
        city: hospitalForm.city,
        state: hospitalForm.state,
        pincode: hospitalForm.pincode,
        phone: hospitalForm.phone,
        emergency_phone: hospitalForm.emergency_phone,
        whatsapp_number: hospitalForm.whatsapp_number,
        email: hospitalForm.email || null,
        hours_label: hospitalForm.hours_label,
        google_rating: Number(hospitalForm.google_rating),
        google_review_count: Number(hospitalForm.google_review_count),
        map_query: hospitalForm.map_query,
        about_intro: hospitalForm.about_intro,
        mission: hospitalForm.mission,
        vision: hospitalForm.vision,
      });
      notify("success", "Hospital contact & overview details updated.");
      await Promise.all([loadDashboardData(), refreshPublicData()]);
    } catch (err) {
      notify("error", err.message);
    }
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F6F8FA]">
        <Loader2 className="h-8 w-8 animate-spin text-[#176B87]" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F6F8FA] flex flex-col justify-center px-4 py-12">
        <div className="mx-auto w-full max-w-md space-y-6">
          <div className="flex items-center justify-between">
            <HospitalLogo compact />
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#176B87] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Website
            </Link>
          </div>

          <div className="rounded-lg border border-[#DCE5EC] bg-white p-8">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#12304A] text-white">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <h1 className="font-display text-xl font-semibold text-[#12304A]">
                  Admin Dashboard Login
                </h1>
                <p className="text-xs text-[#253746]/70">
                  Role-based access for authorized hospital staff
                </p>
              </div>
            </div>

            {loginError && (
              <div className="mb-4 flex items-center gap-2 rounded-md border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {loginError}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#12304A] mb-1.5" htmlFor="adm-user">
                  Username
                </label>
                <input
                  id="adm-user"
                  type="text"
                  required
                  value={loginForm.username}
                  onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                  placeholder="Enter username"
                  className="w-full rounded-md border border-[#DCE5EC] px-3.5 py-2.5 text-sm focus:border-[#176B87] focus:outline-none focus:ring-1 focus:ring-[#176B87]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#12304A] mb-1.5" htmlFor="adm-pass">
                  Password
                </label>
                <input
                  id="adm-pass"
                  type="password"
                  required
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  placeholder="Enter password"
                  className="w-full rounded-md border border-[#DCE5EC] px-3.5 py-2.5 text-sm focus:border-[#176B87] focus:outline-none focus:ring-1 focus:ring-[#176B87]"
                />
              </div>

              <button
                type="submit"
                disabled={loggingIn}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#12304A] px-4 py-3 text-sm font-medium text-white hover:bg-[#176B87] disabled:opacity-60 transition-colors"
              >
                {loggingIn ? <Loader2 className="h-4 w-4 animate-spin" /> : <Shield className="h-4 w-4" />}
                Sign In to Dashboard
              </button>
            </form>

            <div className="mt-6 rounded-md bg-[#F6F8FA] p-4 text-xs text-[#253746]/80 space-y-1.5 border border-[#DCE5EC]">
              <p className="font-semibold text-[#12304A]">Default Development Accounts:</p>
              <p>
                <strong>Super Admin:</strong> <code>admin</code> / <code>GujaratICU@2026</code>
              </p>
              <p>
                <strong>Front Desk Staff:</strong> <code>desk</code> / <code>FrontDesk@2026</code>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F8FA]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#DCE5EC] bg-white px-4 py-3 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <HospitalLogo compact />
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-[#EAF5F7] px-3 py-1 text-xs font-medium text-[#12304A] border border-[#DCE5EC]">
              <UserCheck className="h-3.5 w-3.5 text-[#176B87]" />
              {user.full_name} ({user.role})
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={loadDashboardData}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE5EC] px-3 py-2 text-xs font-medium text-[#253746] hover:bg-[#F6F8FA]"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loadingTab ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE5EC] px-3 py-2 text-xs font-medium text-[#176B87] hover:bg-[#EAF5F7]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Public Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-md bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 hover:bg-rose-100"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        {feedback.text && (
          <div
            className={`flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-semibold ${
              feedback.type === "error"
                ? "border-rose-200 bg-rose-50 text-rose-900"
                : "border-emerald-200 bg-emerald-50 text-emerald-900"
            }`}
          >
            {feedback.type === "error" ? (
              <AlertCircle className="h-4 w-4 shrink-0" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        {/* KPI Cards */}
        {stats && (
          <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold text-slate-500 uppercase">Appointments</p>
              <p className="mt-1 text-2xl font-extrabold text-[#12304A]">
                {stats.total_appointments}
              </p>
              <p className="text-xs text-amber-600 font-semibold mt-1">
                {stats.pending_appointments} pending review
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold text-slate-500 uppercase">Unread Inquiries</p>
              <p className="mt-1 text-2xl font-extrabold text-[#12304A]">
                {stats.unread_messages}
              </p>
              <p className="text-xs text-slate-500 mt-1">From Contact Us form</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold text-slate-500 uppercase">Doctor Profiles</p>
              <p className="mt-1 text-2xl font-extrabold text-[#12304A]">{stats.active_doctors}</p>
              <p className="text-xs text-slate-500 mt-1">{stats.active_services} active services</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold text-slate-500 uppercase">Gallery Photos</p>
              <p className="mt-1 text-2xl font-extrabold text-[#12304A]">{stats.gallery_photos}</p>
              <p className="text-xs text-slate-500 mt-1">
                {stats.testimonials_count} published reviews
              </p>
            </div>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-colors ${
                activeTab === id
                  ? "bg-[#12304A] text-white shadow-sm"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>

        {/* APPOINTMENTS TAB */}
        {activeTab === "appointments" && (
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-lg font-bold text-[#12304A]">
                Patient Appointment Requests
              </h2>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            {appointments.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">
                No appointment requests found for this filter.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-3 pr-4">Ref</th>
                      <th className="py-3 pr-4">Patient</th>
                      <th className="py-3 pr-4">Department</th>
                      <th className="py-3 pr-4">Preferred Slot</th>
                      <th className="py-3 pr-4">Status</th>
                      <th className="py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {appointments.map((appt) => (
                      <tr key={appt.id} className="align-top">
                        <td className="py-3 pr-4 font-mono text-xs font-bold text-[#12304A]">
                          {appt.reference_code}
                        </td>
                        <td className="py-3 pr-4">
                          <p className="font-bold text-slate-900">{appt.patient_name}</p>
                          <p className="text-xs text-slate-500">{appt.mobile_number}</p>
                          {appt.email && <p className="text-xs text-slate-400">{appt.email}</p>}
                          {appt.message && (
                            <p className="mt-1 text-xs text-slate-600 max-w-xs">{appt.message}</p>
                          )}
                        </td>
                        <td className="py-3 pr-4 font-medium">{appt.department}</td>
                        <td className="py-3 pr-4">
                          <p className="font-semibold">{appt.preferred_date}</p>
                          <p className="text-xs text-slate-500">{appt.preferred_time}</p>
                        </td>
                        <td className="py-3 pr-4">
                          <select
                            value={appt.status}
                            onChange={(e) => handleAppointmentStatus(appt.id, e.target.value)}
                            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold"
                          >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td className="py-3 text-right">
                          {isSuperAdmin && (
                            <button
                              type="button"
                              onClick={() => handleDeleteAppointment(appt.id)}
                              className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* INQUIRIES TAB */}
        {activeTab === "contacts" && (
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <h2 className="font-display text-lg font-bold text-[#12304A]">Contact Inquiries</h2>
            {contacts.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">No inquiries submitted yet.</p>
            ) : (
              <div className="space-y-3">
                {contacts.map((msg) => (
                  <div
                    key={msg.id}
                    className="rounded-2xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">{msg.name}</span>
                        <span className="text-xs text-slate-500">({msg.phone})</span>
                      </div>
                      <p className="text-xs font-bold text-[#176B87]">{msg.subject}</p>
                      <p className="text-sm text-slate-600">{msg.message}</p>
                    </div>
                    <select
                      value={msg.status}
                      onChange={(e) => handleContactStatus(msg.id, e.target.value)}
                      className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold self-start"
                    >
                      <option value="unread">Unread</option>
                      <option value="read">Read</option>
                      <option value="resolved">Resolved</option>
                    </select>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* DOCTORS TAB */}
        {activeTab === "doctors" && (
          <div className="grid gap-6 lg:grid-cols-12">
            {isSuperAdmin && (
              <form
                onSubmit={handleSaveDoctor}
                className="lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-3.5"
              >
                <h2 className="font-display text-lg font-bold text-[#12304A]">
                  {doctorForm.id ? "Edit Doctor Profile" : "Add Doctor Profile"}
                </h2>
                <input
                  required
                  placeholder="Doctor Full Name (e.g. Dr. ...)"
                  value={doctorForm.name}
                  onChange={(e) => setDoctorForm({ ...doctorForm, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
                <input
                  required
                  placeholder="Qualifications (e.g. MBBS, MD Medicine)"
                  value={doctorForm.qualification}
                  onChange={(e) => setDoctorForm({ ...doctorForm, qualification: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
                <input
                  required
                  placeholder="Specialization"
                  value={doctorForm.specialization}
                  onChange={(e) => setDoctorForm({ ...doctorForm, specialization: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    required
                    placeholder="Department"
                    value={doctorForm.department}
                    onChange={(e) => setDoctorForm({ ...doctorForm, department: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  />
                  <input
                    required
                    placeholder="Experience (e.g. 10+ Years)"
                    value={doctorForm.experience}
                    onChange={(e) => setDoctorForm({ ...doctorForm, experience: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  />
                </div>
                <input
                  placeholder="Availability (e.g. Mon–Sat 10 AM – 6 PM)"
                  value={doctorForm.availability}
                  onChange={(e) => setDoctorForm({ ...doctorForm, availability: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-600">
                    Doctor Photo URL or Upload
                  </label>
                  <input
                    placeholder="/images/hospital/..."
                    value={doctorForm.photo_url || ""}
                    onChange={(e) => setDoctorForm({ ...doctorForm, photo_url: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      handleImageFileUpload(e.target.files?.[0], (url) =>
                        setDoctorForm((prev) => ({ ...prev, photo_url: url }))
                      )
                    }
                    className="text-xs text-slate-500"
                  />
                </div>
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={doctorForm.is_placeholder}
                    onChange={(e) =>
                      setDoctorForm({ ...doctorForm, is_placeholder: e.target.checked })
                    }
                  />
                  Mark as placeholder profile
                </label>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#12304A] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#176B87]"
                  >
                    <Plus className="h-4 w-4" />
                    {doctorForm.id ? "Update Doctor" : "Add Doctor"}
                  </button>
                  {doctorForm.id && (
                    <button
                      type="button"
                      onClick={() =>
                        setDoctorForm({
                          id: null,
                          name: "",
                          qualification: "",
                          specialization: "",
                          department: "General Medicine",
                          experience: "",
                          photo_url: "/images/hospital/medical-consultation.jpg",
                          availability: "By Appointment",
                          bio: "",
                          is_placeholder: false,
                          is_active: true,
                          display_order: 0,
                        })
                      }
                      className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            )}

            <div className={`${isSuperAdmin ? "lg:col-span-7" : "lg:col-span-12"} space-y-3`}>
              {!isSuperAdmin && (
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800 font-semibold">
                  Staff accounts can view doctors. Super Admin role is required to create/edit/delete
                  doctor records.
                </div>
              )}
              {doctors.map((doc) => (
                <div
                  key={doc.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={doc.photo_url || "/images/hospital/medical-consultation.jpg"}
                      alt={doc.name}
                      className="h-16 w-16 rounded-xl object-cover bg-slate-100"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-slate-900 text-sm">{doc.name}</h3>
                        {doc.is_placeholder && (
                          <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                            Placeholder
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#176B87] font-semibold">{doc.department}</p>
                      <p className="text-xs text-slate-500">{doc.qualification}</p>
                    </div>
                  </div>
                  {isSuperAdmin && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setDoctorForm({ ...doc, bio: doc.bio || "" })}
                        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-[#176B87] hover:bg-[#EAF5F7]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteDoctor(doc.id)}
                        className="rounded-lg bg-rose-50 p-1.5 text-rose-700 hover:bg-rose-100"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SERVICES TAB */}
        {activeTab === "services" && (
          <div className="grid gap-6 lg:grid-cols-12">
            {isSuperAdmin && (
              <form
                onSubmit={handleSaveService}
                className="lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-3.5"
              >
                <h2 className="font-display text-lg font-bold text-[#12304A]">
                  {serviceForm.id ? "Edit Service" : "Add Hospital Service"}
                </h2>
                <input
                  required
                  placeholder="Service Title"
                  value={serviceForm.title}
                  onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
                <textarea
                  required
                  rows={2}
                  placeholder="Short Description"
                  value={serviceForm.short_description}
                  onChange={(e) =>
                    setServiceForm({ ...serviceForm, short_description: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="Detailed Description"
                  value={serviceForm.detailed_description}
                  onChange={(e) =>
                    setServiceForm({ ...serviceForm, detailed_description: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
                <textarea
                  rows={3}
                  placeholder="Key Features (one per line)"
                  value={serviceForm.featuresText}
                  onChange={(e) => setServiceForm({ ...serviceForm, featuresText: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
                <input
                  placeholder="Image URL"
                  value={serviceForm.image_url || ""}
                  onChange={(e) => setServiceForm({ ...serviceForm, image_url: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#12304A] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#176B87]"
                >
                  {serviceForm.id ? "Update Service" : "Save Service"}
                </button>
              </form>
            )}

            <div className={`${isSuperAdmin ? "lg:col-span-7" : "lg:col-span-12"} space-y-3`}>
              {services.map((svc) => (
                <div
                  key={svc.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div>
                    <h3 className="font-bold text-slate-900">{svc.title}</h3>
                    <p className="text-xs text-slate-500 mt-1">{svc.short_description}</p>
                  </div>
                  {isSuperAdmin && (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setServiceForm({
                            ...svc,
                            featuresText: (svc.features || []).join("\n"),
                          })
                        }
                        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-[#176B87] hover:bg-[#EAF5F7]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteService(svc.id)}
                        className="rounded-lg bg-rose-50 p-1.5 text-rose-700 hover:bg-rose-100"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* GALLERY TAB */}
        {activeTab === "gallery" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleUploadGallery}
              className="lg:col-span-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-4 self-start"
            >
              <h2 className="font-display text-lg font-bold text-[#12304A]">
                Upload Hospital Photo
              </h2>
              <input
                required
                placeholder="Photo Title"
                value={galleryUpload.title}
                onChange={(e) => setGalleryUpload({ ...galleryUpload, title: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
              <select
                value={galleryUpload.category}
                onChange={(e) => setGalleryUpload({ ...galleryUpload, category: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              >
                <option value="Hospital Exterior">Hospital Exterior</option>
                <option value="Reception">Reception</option>
                <option value="Patient Rooms">Patient Rooms</option>
                <option value="ICU">ICU</option>
                <option value="Medical Facilities">Medical Facilities</option>
                <option value="Hospital Environment">Hospital Environment</option>
              </select>
              <input
                placeholder="Caption (optional)"
                value={galleryUpload.caption}
                onChange={(e) => setGalleryUpload({ ...galleryUpload, caption: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(e) =>
                  setGalleryUpload({ ...galleryUpload, file: e.target.files?.[0] || null })
                }
                className="w-full text-xs text-slate-600"
              />
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#12304A] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#176B87]"
              >
                <Upload className="h-4 w-4" />
                Upload to Gallery
              </button>
            </form>

            <div className="lg:col-span-8 grid gap-4 sm:grid-cols-2">
              {gallery.map((item) => (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="h-40 w-full object-cover bg-slate-100"
                  />
                  <div className="p-4 flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold text-[#176B87]">{item.category}</span>
                      <h3 className="font-bold text-sm text-slate-900">{item.title}</h3>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleToggleGalleryActive(item)}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                          item.is_active
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {item.is_active ? "Visible" : "Hidden"}
                      </button>
                      {isSuperAdmin && (
                        <button
                          type="button"
                          onClick={() => handleDeleteGallery(item.id)}
                          className="rounded-lg bg-rose-50 p-1.5 text-rose-700 hover:bg-rose-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TESTIMONIALS TAB */}
        {activeTab === "testimonials" && (
          <div className="grid gap-6 lg:grid-cols-12">
            {isSuperAdmin && (
              <form
                onSubmit={handleSaveReview}
                className="lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-3.5 self-start"
              >
                <h2 className="font-display text-lg font-bold text-[#12304A]">
                  Add Verified Patient Review
                </h2>
                <input
                  required
                  placeholder="Patient / Reviewer Name"
                  value={reviewForm.patient_name}
                  onChange={(e) => setReviewForm({ ...reviewForm, patient_name: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={reviewForm.rating}
                    onChange={(e) => setReviewForm({ ...reviewForm, rating: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Stars
                      </option>
                    ))}
                  </select>
                  <input
                    placeholder="Source (e.g. Google Review)"
                    value={reviewForm.source}
                    onChange={(e) => setReviewForm({ ...reviewForm, source: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  />
                </div>
                <input
                  placeholder="Department Visited"
                  value={reviewForm.visit_department}
                  onChange={(e) =>
                    setReviewForm({ ...reviewForm, visit_department: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
                <textarea
                  required
                  rows={4}
                  placeholder="Verified review text..."
                  value={reviewForm.review_text}
                  onChange={(e) => setReviewForm({ ...reviewForm, review_text: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#12304A] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#176B87]"
                >
                  Publish Verified Review
                </button>
              </form>
            )}

            <div className={`${isSuperAdmin ? "lg:col-span-7" : "lg:col-span-12"} space-y-3`}>
              {testimonials.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
                  No written testimonials published yet. Only the verified 5.0/5 Google rating (15
                  reviews) is displayed publicly until real testimonials are added here.
                </div>
              ) : (
                testimonials.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="font-bold text-slate-900">
                        {rev.patient_name} · {rev.rating}/5 ★
                      </p>
                      <p className="text-xs text-[#176B87] font-semibold">{rev.source}</p>
                      <p className="text-sm text-slate-600 mt-1">{rev.review_text}</p>
                    </div>
                    {isSuperAdmin && (
                      <button
                        type="button"
                        onClick={() => handleDeleteReview(rev.id)}
                        className="rounded-lg bg-rose-50 p-1.5 text-rose-700 hover:bg-rose-100"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* HOSPITAL INFO TAB */}
        {activeTab === "hospital" && hospitalForm && (
          <form
            onSubmit={handleSaveHospitalInfo}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm grid gap-4 sm:grid-cols-2"
          >
            <div className="sm:col-span-2">
              <h2 className="font-display text-lg font-bold text-[#12304A]">
                Hospital Profile &amp; Contact Information
              </h2>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Hospital Name</label>
              <input
                disabled={!isSuperAdmin}
                value={hospitalForm.name}
                onChange={(e) => setHospitalForm({ ...hospitalForm, name: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm disabled:bg-slate-50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Tagline</label>
              <input
                disabled={!isSuperAdmin}
                value={hospitalForm.tagline}
                onChange={(e) => setHospitalForm({ ...hospitalForm, tagline: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm disabled:bg-slate-50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Contact Number</label>
              <input
                disabled={!isSuperAdmin}
                value={hospitalForm.phone}
                onChange={(e) => setHospitalForm({ ...hospitalForm, phone: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm disabled:bg-slate-50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                WhatsApp Number (with country code)
              </label>
              <input
                disabled={!isSuperAdmin}
                value={hospitalForm.whatsapp_number}
                onChange={(e) =>
                  setHospitalForm({ ...hospitalForm, whatsapp_number: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm disabled:bg-slate-50"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Full Address</label>
              <textarea
                rows={2}
                disabled={!isSuperAdmin}
                value={hospitalForm.address}
                onChange={(e) => setHospitalForm({ ...hospitalForm, address: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm disabled:bg-slate-50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Google Rating (1.0 - 5.0)
              </label>
              <input
                type="number"
                step="0.1"
                min="1"
                max="5"
                disabled={!isSuperAdmin}
                value={hospitalForm.google_rating}
                onChange={(e) =>
                  setHospitalForm({ ...hospitalForm, google_rating: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm disabled:bg-slate-50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Google Review Count
              </label>
              <input
                type="number"
                min="0"
                disabled={!isSuperAdmin}
                value={hospitalForm.google_review_count}
                onChange={(e) =>
                  setHospitalForm({ ...hospitalForm, google_review_count: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm disabled:bg-slate-50"
              />
            </div>

            {isSuperAdmin && (
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="rounded-xl bg-[#12304A] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#176B87]"
                >
                  Save Hospital Information
                </button>
              </div>
            )}
          </form>
        )}
      </main>
    </div>
  );
}
