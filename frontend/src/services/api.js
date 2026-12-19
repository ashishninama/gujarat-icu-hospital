const API_BASE = import.meta.env.VITE_API_URL || "";

async function request(path, options = {}) {
  const token = localStorage.getItem("gimh_admin_token");
  const headers = { ...(options.headers || {}) };

  if (!(options.body instanceof FormData) && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }
  if (token && !headers.Authorization) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await response.json().catch(() => null)
    : await response.text().catch(() => null);

  if (!response.ok) {
    const detail =
      data?.detail && Array.isArray(data.detail)
        ? data.detail.map((err) => err.msg || String(err)).join(" ")
        : data?.detail || `Request failed (${response.status})`;
    const error = new Error(detail);
    error.status = response.status;
    throw error;
  }
  return data;
}

export const api = {
  // Public endpoints
  getHealth: () => request("/api/health"),
  getHospitalInfo: () => request("/api/hospital-info"),
  getServices: () => request("/api/services"),
  getDoctors: () => request("/api/doctors"),
  getGallery: (category) =>
    request(`/api/gallery${category && category !== "All" ? `?category=${encodeURIComponent(category)}` : ""}`),
  getTestimonials: () => request("/api/testimonials"),
  submitPublicReview: (payload) =>
    request("/api/testimonials", { method: "POST", body: JSON.stringify(payload) }),
  createAppointment: (payload) =>
    request("/api/appointments", { method: "POST", body: JSON.stringify(payload) }),
  submitContact: (payload) =>
    request("/api/contact", { method: "POST", body: JSON.stringify(payload) }),

  // Auth
  login: (username, password) =>
    request("/api/auth/login", { method: "POST", body: JSON.stringify({ username, password }) }),
  getMe: () => request("/api/auth/me"),

  // Admin
  getAdminStats: () => request("/api/admin/stats"),
  getAdminAppointments: (statusFilter = "all") =>
    request(`/api/admin/appointments?status_filter=${encodeURIComponent(statusFilter)}`),
  updateAppointment: (id, payload) =>
    request(`/api/admin/appointments/${id}`, { method: "PATCH", body: JSON.stringify(payload) }),
  deleteAppointment: (id) =>
    request(`/api/admin/appointments/${id}`, { method: "DELETE" }),

  getAdminContacts: () => request("/api/admin/contacts"),
  updateContactStatus: (id, status) =>
    request(`/api/admin/contacts/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }),

  getAdminDoctors: () => request("/api/admin/doctors"),
  createDoctor: (payload) =>
    request("/api/admin/doctors", { method: "POST", body: JSON.stringify(payload) }),
  updateDoctor: (id, payload) =>
    request(`/api/admin/doctors/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteDoctor: (id) =>
    request(`/api/admin/doctors/${id}`, { method: "DELETE" }),

  getAdminServices: () => request("/api/admin/services"),
  createService: (payload) =>
    request("/api/admin/services", { method: "POST", body: JSON.stringify(payload) }),
  updateService: (id, payload) =>
    request(`/api/admin/services/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteService: (id) =>
    request(`/api/admin/services/${id}`, { method: "DELETE" }),

  getAdminGallery: () => request("/api/admin/gallery"),
  uploadImageFile: (file) => {
    const formData = new FormData();
    formData.append("file", file);
    return request("/api/admin/upload", { method: "POST", body: formData });
  },
  uploadGalleryPhoto: ({ title, category, caption, file }) => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("category", category);
    formData.append("caption", caption || "");
    formData.append("file", file);
    return request("/api/admin/gallery/upload", { method: "POST", body: formData });
  },
  createGalleryItem: (payload) =>
    request("/api/admin/gallery", { method: "POST", body: JSON.stringify(payload) }),
  updateGalleryItem: (id, payload) =>
    request(`/api/admin/gallery/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteGalleryItem: (id) =>
    request(`/api/admin/gallery/${id}`, { method: "DELETE" }),

  getAdminTestimonials: () => request("/api/admin/testimonials"),
  createTestimonial: (payload) =>
    request("/api/admin/testimonials", { method: "POST", body: JSON.stringify(payload) }),
  updateTestimonial: (id, payload) =>
    request(`/api/admin/testimonials/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteTestimonial: (id) =>
    request(`/api/admin/testimonials/${id}`, { method: "DELETE" }),

  updateHospitalInfo: (payload) =>
    request("/api/admin/hospital-info", { method: "PUT", body: JSON.stringify(payload) }),
};
