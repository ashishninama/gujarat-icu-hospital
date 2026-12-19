import { Award, Calendar, Clock, GraduationCap, Stethoscope } from "lucide-react";
import { useHospital } from "../context/HospitalContext";

function formatDoctorDisplay(doctor) {
  if (!doctor.is_placeholder) {
    return doctor;
  }
  return {
    ...doctor,
    name: doctor.name.replace(/\s*\(Profile Pending\)/i, "").trim(),
    qualification: doctor.qualification.includes("Admin")
      ? "Qualified Medical & Critical Care Team"
      : doctor.qualification,
    experience: doctor.experience.includes("Admin")
      ? "24/7 Hospital Support"
      : doctor.experience,
  };
}

export default function DoctorsSection() {
  const { doctors, setSelectedDepartment } = useHospital();

  const handleBookWithDoctor = (department) => {
    setSelectedDepartment(department || "General Medicine");
    document.getElementById("appointment")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="doctors" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-cyanmed-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cyanmed-700 ring-1 ring-cyanmed-200">
            Doctors &amp; Medical Team
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-medical-900 sm:text-4xl">
            Dedicated Clinical &amp; Critical Care Specialists
          </h2>
          <p className="text-base text-slate-600">
            Our medical and critical care teams coordinate 24-hour intensive monitoring, emergency
            response, and inpatient recovery in Gota, Ahmedabad.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((rawDoctor) => {
            const doctor = formatDoctorDisplay(rawDoctor);
            return (
              <article
                key={doctor.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft transition-all hover:-translate-y-1.5 hover:shadow-card"
              >
                <div className="relative h-56 overflow-hidden bg-medical-50">
                  <img
                    src={doctor.photo_url || "/images/hospital/medical-consultation.jpg"}
                    alt={doctor.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-lg bg-medical-900/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
                    <Stethoscope className="h-3.5 w-3.5 text-cyanmed-300" />
                    {doctor.department}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 space-y-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-medical-900 leading-snug">
                      {doctor.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-cyanmed-700">
                      {doctor.specialization}
                    </p>
                  </div>

                  <div className="space-y-2 text-xs text-slate-600 border-t border-slate-100 pt-3 flex-1">
                    <p className="flex items-start gap-2">
                      <GraduationCap className="h-4 w-4 shrink-0 text-medical-600 mt-0.5" />
                      <span>{doctor.qualification}</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <Award className="h-4 w-4 shrink-0 text-medical-600 mt-0.5" />
                      <span>{doctor.experience}</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <Clock className="h-4 w-4 shrink-0 text-cyanmed-600 mt-0.5" />
                      <span>{doctor.availability}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleBookWithDoctor(doctor.department)}
                    className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-medical-600 to-cyanmed-600 px-4 py-2.5 text-xs font-bold text-white hover:from-medical-700 hover:to-cyanmed-700 transition-all"
                  >
                    <Calendar className="h-4 w-4" />
                    Book Appointment
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
