import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api } from "../services/api";
import {
  CONFIRMED_SERVICES,
  PLACEHOLDER_DOCTORS,
  REAL_HOSPITAL_GALLERY,
  VERIFIED_GOOGLE_REVIEWS,
  VERIFIED_HOSPITAL_INFO,
} from "../data/hospitalDefaults";

const HospitalContext = createContext(null);

export function HospitalProvider({ children }) {
  const [hospitalInfo, setHospitalInfo] = useState(VERIFIED_HOSPITAL_INFO);
  const [services, setServices] = useState(CONFIRMED_SERVICES);
  const [doctors, setDoctors] = useState(PLACEHOLDER_DOCTORS);
  const [gallery, setGallery] = useState(REAL_HOSPITAL_GALLERY);
  const [testimonials, setTestimonials] = useState(VERIFIED_GOOGLE_REVIEWS);
  const [backendOnline, setBackendOnline] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedDepartment, setSelectedDepartment] = useState("General Medicine");

  const refreshPublicData = useCallback(async () => {
    try {
      const [infoRes, svcRes, docRes, galRes, revRes] = await Promise.all([
        api.getHospitalInfo(),
        api.getServices(),
        api.getDoctors(),
        api.getGallery(),
        api.getTestimonials(),
      ]);
      if (infoRes) setHospitalInfo(infoRes);
      if (Array.isArray(svcRes) && svcRes.length > 0) setServices(svcRes);
      if (Array.isArray(docRes)) setDoctors(docRes);
      if (Array.isArray(galRes)) setGallery(galRes);
      if (Array.isArray(revRes)) setTestimonials(revRes);
      setBackendOnline(true);
    } catch {
      setBackendOnline(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshPublicData();
  }, [refreshPublicData]);

  return (
    <HospitalContext.Provider
      value={{
        hospitalInfo,
        services,
        doctors,
        gallery,
        testimonials,
        backendOnline,
        loading,
        selectedDepartment,
        setSelectedDepartment,
        refreshPublicData,
      }}
    >
      {children}
    </HospitalContext.Provider>
  );
}

export function useHospital() {
  const ctx = useContext(HospitalContext);
  if (!ctx) {
    throw new Error("useHospital must be used inside HospitalProvider");
  }
  return ctx;
}
