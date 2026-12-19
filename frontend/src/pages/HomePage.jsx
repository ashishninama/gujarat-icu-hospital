import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import ServicesSection from "../components/ServicesSection";
import DoctorsSection from "../components/DoctorsSection";
import AppointmentSection from "../components/AppointmentSection";
import WhyChooseSection from "../components/WhyChooseSection";
import ReviewsSection from "../components/ReviewsSection";
import GallerySection from "../components/GallerySection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import FloatingActions from "../components/FloatingActions";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white pb-16 md:pb-0">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <DoctorsSection />
        <AppointmentSection />
        <WhyChooseSection />
        <ReviewsSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
