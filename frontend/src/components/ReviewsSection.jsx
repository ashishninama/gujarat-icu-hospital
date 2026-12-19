import { useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  MessageSquarePlus,
  Send,
  Star,
} from "lucide-react";
import { useHospital } from "../context/HospitalContext";
import { api } from "../services/api";

const FILTER_TABS = ["All", "Team", "Environment", "Treatment", "Ratings Only"];

export default function ReviewsSection() {
  const { hospitalInfo, testimonials, refreshPublicData } = useHospital();
  const [filter, setFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState({
    patient_name: "",
    rating: 5,
    visit_department: "Overall Experience",
    review_text: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState("");
  const [submitError, setSubmitError] = useState("");

  const googleMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    hospitalInfo.map_query
  )}`;

  const totalCount = Math.max(testimonials.length, hospitalInfo.google_review_count || 15);
  const averageRating = useMemo(() => {
    if (!testimonials.length) return Number(hospitalInfo.google_rating || 5).toFixed(1);
    const sum = testimonials.reduce((acc, r) => acc + Number(r.rating || 5), 0);
    return (sum / testimonials.length).toFixed(1);
  }, [testimonials, hospitalInfo.google_rating]);

  const filteredReviews = useMemo(() => {
    let list = [...testimonials];

    if (filter === "Team") {
      list = list.filter((r) =>
        `${r.visit_department || ""} ${r.review_text || ""}`.toLowerCase().match(/team|staff|nursing|doctor/)
      );
    } else if (filter === "Environment") {
      list = list.filter((r) =>
        `${r.visit_department || ""} ${r.review_text || ""}`
          .toLowerCase()
          .match(/environment|hygiene|cleanliness|rooms|facilities/)
      );
    } else if (filter === "Treatment") {
      list = list.filter((r) =>
        `${r.visit_department || ""} ${r.review_text || ""}`
          .toLowerCase()
          .match(/treatment|doctor|emergency|icu/)
      );
    } else if (filter === "Ratings Only") {
      list = list.filter((r) => !r.review_text || !r.review_text.trim());
    }

    if (sortBy === "highest") {
      list.sort((a, b) => (b.rating || 5) - (a.rating || 5));
    } else if (sortBy === "lowest") {
      list.sort((a, b) => (a.rating || 5) - (b.rating || 5));
    }
    return list;
  }, [testimonials, filter, sortBy]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setSubmitSuccess("");
    setSubmitError("");

    if (!form.patient_name.trim() || form.patient_name.trim().length < 2) {
      setSubmitError("Please enter your name (at least 2 characters).");
      return;
    }
    if (!form.review_text.trim() || form.review_text.trim().length < 5) {
      setSubmitError("Please share a brief review (at least 5 characters).");
      return;
    }

    setSubmitting(true);
    try {
      await api.submitPublicReview({
        patient_name: form.patient_name.trim(),
        rating: Number(form.rating),
        visit_department: form.visit_department,
        review_text: form.review_text.trim(),
      });
      await refreshPublicData();
      setSubmitSuccess("Thank you! Your review is now live on the website.");
      setForm({
        patient_name: "",
        rating: 5,
        visit_department: "Overall Experience",
        review_text: "",
      });
      setFilter("All");
    } catch (err) {
      setSubmitError(
        err?.message || "Unable to save your review right now. Please make sure the server is running."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="bg-gradient-to-b from-cyanmed-50/50 to-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Summary & Write Review Action */}
        <div className="grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-amber-200/80 bg-white p-7 sm:p-8 shadow-card">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 ring-1 ring-amber-200">
                  Google Review Summary
                </span>
                <span className="text-xs font-semibold text-emerald-700">
                  {totalCount} Total Reviews
                </span>
              </div>

              <div className="mt-4 flex items-center gap-5">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-5xl font-extrabold text-medical-900">
                      {averageRating}
                    </span>
                    <span className="text-lg font-bold text-slate-400">/ 5.0</span>
                  </div>
                  <div className="mt-2 flex items-center gap-1" aria-label="5 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>

                {/* 5-1 Star Bars */}
                <div className="flex-1 space-y-1.5 text-[11px] font-semibold text-slate-500">
                  {[5, 4, 3, 2, 1].map((star) => {
                    const count = testimonials.filter((r) => (r.rating || 5) === star).length;
                    const pct = testimonials.length ? Math.round((count / testimonials.length) * 100) : star === 5 ? 100 : 0;
                    return (
                      <div key={star} className="flex items-center gap-2">
                        <span className="w-2.5">{star}</span>
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-amber-400"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <p className="mt-4 text-xs text-slate-600">
                Showing all <strong>{testimonials.length}</strong> reviews directly on the website
                (15 verified Google reviews + patient submissions).
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setFormOpen((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-medical-600 to-cyanmed-600 px-4 py-2.5 text-xs font-bold text-white hover:from-medical-700 hover:to-cyanmed-700 transition-all"
                >
                  <MessageSquarePlus className="h-4 w-4" />
                  {formOpen ? "Hide Review Form" : "Write a Review"}
                </button>
                <a
                  href={googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-medical-800 hover:bg-slate-50 transition-colors"
                >
                  Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Header + Direct Client Review Form */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-medical-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-medical-800">
                Patient Reviews
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-medical-900 sm:text-4xl">
                Patient &amp; Family Experiences
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Read all verified Google feedback below, or share your own hospital experience—new
                reviews appear immediately on this page.
              </p>
            </div>

            {formOpen && (
              <form
                onSubmit={handleReviewSubmit}
                className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-soft space-y-4"
              >
                <h3 className="font-display text-lg font-bold text-medical-900">
                  Share Your Experience
                </h3>

                {submitSuccess && (
                  <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-900">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    {submitSuccess}
                  </div>
                )}

                {submitError && (
                  <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-900">
                    <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
                    {submitError}
                  </div>
                )}

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="rev-name">
                      Your Name *
                    </label>
                    <input
                      id="rev-name"
                      type="text"
                      required
                      value={form.patient_name}
                      onChange={(e) => setForm({ ...form, patient_name: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-medical-500 focus:outline-none focus:ring-2 focus:ring-medical-200"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="rev-dept">
                      Department / Experience
                    </label>
                    <select
                      id="rev-dept"
                      value={form.visit_department}
                      onChange={(e) => setForm({ ...form, visit_department: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:border-medical-500 focus:outline-none focus:ring-2 focus:ring-medical-200"
                    >
                      <option value="Overall Experience">Overall Experience</option>
                      <option value="ICU Care">ICU Care</option>
                      <option value="Emergency Care">Emergency Care</option>
                      <option value="General Medicine">General Medicine</option>
                      <option value="Multispeciality Care">Multispeciality Care</option>
                      <option value="Nursing Care">Nursing Care</option>
                      <option value="Environment & Facilities">Environment &amp; Facilities</option>
                    </select>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-bold text-slate-700 mb-1.5">Your Rating *</span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setForm({ ...form, rating: num })}
                        className="p-1 focus:outline-none"
                        aria-label={`Rate ${num} stars`}
                      >
                        <Star
                          className={`h-6 w-6 transition-colors ${
                            num <= form.rating
                              ? "fill-amber-400 text-amber-400"
                              : "text-slate-300"
                          }`}
                        />
                      </button>
                    ))}
                    <span className="ml-2 text-xs font-bold text-slate-600">{form.rating} / 5</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="rev-text">
                    Your Review *
                  </label>
                  <textarea
                    id="rev-text"
                    rows={3}
                    required
                    value={form.review_text}
                    onChange={(e) => setForm({ ...form, review_text: e.target.value })}
                    placeholder="Write about your treatment, doctor consultation, nursing care, or hospital environment..."
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-medical-500 focus:outline-none focus:ring-2 focus:ring-medical-200"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-medical-600 to-cyanmed-600 px-5 py-2.5 text-sm font-bold text-white hover:from-medical-700 hover:to-cyanmed-700 disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Publishing Review...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Publish Review Now
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Filter & Sort Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-slate-200 py-4">
          <div className="flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                  filter === tab
                    ? "bg-medical-600 text-white"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-medical-300"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-slate-500">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700"
            >
              <option value="newest">Most Recent</option>
              <option value="highest">Highest Rating</option>
              <option value="lowest">Lowest Rating</option>
            </select>
          </div>
        </div>

        {/* ALL Reviews Visible Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredReviews.map((rev) => {
            const hasText = Boolean(rev.review_text && rev.review_text.trim());
            return (
              <article
                key={rev.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-medical-100 font-display text-sm font-extrabold text-medical-800 uppercase">
                        {rev.patient_name?.charAt(0) || "P"}
                      </div>
                      <div className="min-w-0">
                        {rev.profile_url ? (
                          <a
                            href={rev.profile_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block truncate font-display text-sm font-bold text-medical-900 hover:text-medical-600 hover:underline"
                          >
                            {rev.patient_name}
                          </a>
                        ) : (
                          <h3 className="truncate font-display text-sm font-bold text-medical-900">
                            {rev.patient_name}
                          </h3>
                        )}
                        <p className="truncate text-[11px] text-slate-500">
                          {rev.source || "Google Review"}
                          {rev.review_date_label ? ` · ${rev.review_date_label}` : ""}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        rev.is_verified
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-cyanmed-50 text-cyanmed-700"
                      }`}
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      {rev.is_verified ? "Google" : "Website"}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-0.5">
                    {Array.from({ length: rev.rating || 5 }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {hasText && (
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{rev.review_text}</p>
                  )}
                </div>

                {rev.visit_department && (
                  <div className="mt-4 border-t border-slate-100 pt-2.5 text-[11px] font-semibold text-cyanmed-700">
                    {rev.visit_department}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
