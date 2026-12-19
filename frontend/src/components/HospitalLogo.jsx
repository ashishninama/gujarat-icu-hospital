export default function HospitalLogo({ compact = false, light = false }) {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-medical-50 via-white to-cyanmed-50 p-1.5 shadow-sm ring-1 ring-medical-200/80">
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <path
            d="M24 8h16a4 4 0 0 1 4 4v12h12a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H44v12a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4V48H8a4 4 0 0 1-4-4V28a4 4 0 0 1 4-4h12V12a4 4 0 0 1 4-4Z"
            fill="#EFF8FF"
            stroke="#1D4ED8"
            strokeWidth="3"
          />
          <path
            d="M20 46c4-4 8-5 12-5s8 1 12 5v8a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4v-8Z"
            fill="#10B981"
            opacity="0.9"
          />
          <path
            d="M11 33h11l4-9 6 17 5-12 3 4h13"
            fill="none"
            stroke="#1E3A8A"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="leading-tight">
        <div
          className={`font-display text-sm sm:text-base font-extrabold tracking-tight ${
            light ? "text-white" : "text-medical-900"
          }`}
        >
          GUJARAT{" "}
          <span className={light ? "text-cyanmed-200" : "text-medical-600"}>
            ICU &amp; Multi-speciality
          </span>
        </div>
        {!compact && (
          <div className="flex items-center gap-2 mt-0.5">
            <span
              className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${
                light ? "text-cyanmed-100" : "text-cure-600"
              }`}
            >
              Hospital · Trust · Care · Cure
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
