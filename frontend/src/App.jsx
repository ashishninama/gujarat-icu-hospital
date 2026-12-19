import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { HospitalProvider } from "./context/HospitalContext";
import HomePage from "./pages/HomePage";
import AdminDashboardPage from "./pages/AdminDashboardPage";

export default function App() {
  return (
    <HospitalProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </HospitalProvider>
  );
}
