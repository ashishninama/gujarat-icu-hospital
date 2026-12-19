import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Images, X, ZoomIn } from "lucide-react";
import { useHospital } from "../context/HospitalContext";

export default function GallerySection() {
  const { gallery } = useHospital();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(gallery.map((item) => item.category).filter(Boolean)));
    return ["All", ...unique];
  }, [gallery]);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return gallery;
    return gallery.filter((item) => item.category === selectedCategory);
  }, [gallery, selectedCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const handleKey = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") setLightboxIndex((idx) => (idx + 1) % filtered.length);
      if (e.key === "ArrowLeft")
        setLightboxIndex((idx) => (idx - 1 + filtered.length) % filtered.length);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, filtered.length]);

  const activePhoto = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <section id="gallery" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-medical-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-medical-800">
              <Images className="h-3.5 w-3.5" />
              Hospital Gallery
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-medical-900 sm:text-4xl">
              Inside Gujarat ICU &amp; Multi-speciality Hospital
            </h2>
            <p className="text-base text-slate-600">
              Explore our reception, ICU facilities, modular operation theatre, consultation rooms,
              patient rooms, and clinical team in Gota, Ahmedabad.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                setLightboxIndex(null);
              }}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-medical-600 to-cyanmed-600 text-white shadow-sm"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-medical-300 hover:text-medical-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <button
              key={item.id || `${item.image_url}-${idx}`}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white text-left shadow-soft transition-all hover:-translate-y-1.5 hover:shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-medical-500"
            >
              <div className="relative h-60 overflow-hidden bg-slate-100">
                <img
                  src={item.image_url}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <span className="absolute top-3 left-3 rounded-lg bg-white/90 px-2.5 py-1 text-[11px] font-bold text-medical-900 backdrop-blur">
                  {item.category}
                </span>
                <span className="absolute top-3 right-3 rounded-full bg-white/90 p-2 text-medical-900 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="h-4 w-4" />
                </span>
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <h3 className="font-display text-sm font-bold leading-snug">{item.title}</h3>
                  {item.caption && (
                    <p className="mt-0.5 text-xs text-slate-200 line-clamp-1">{item.caption}</p>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute right-5 top-5 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20"
            aria-label="Close image preview"
          >
            <X className="h-6 w-6" />
          </button>

          {filtered.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((idx) => (idx - 1 + filtered.length) % filtered.length)
                }
                className="absolute left-3 sm:left-6 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIndex((idx) => (idx + 1) % filtered.length)}
                className="absolute right-3 sm:right-6 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
                aria-label="Next image"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div className="max-w-4xl w-full space-y-3 text-center">
            <img
              src={activePhoto.image_url}
              alt={activePhoto.title}
              className="mx-auto max-h-[78vh] rounded-2xl object-contain shadow-2xl"
            />
            <div className="text-white">
              <p className="font-display text-base font-bold">{activePhoto.title}</p>
              {activePhoto.caption && (
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">{activePhoto.caption}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
