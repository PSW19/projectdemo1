import { useState } from "react";
import "@/App.css";
import Navbar from "@/sections/Navbar";
import HeroSection from "@/sections/HeroSection";
import TrustBadges from "@/sections/TrustBadges";
import ServicesSection from "@/sections/ServicesSection";
import WhyChooseUs from "@/sections/WhyChooseUs";
import AboutSection from "@/sections/AboutSection";
import IndustriesSection from "@/sections/IndustriesSection";
import TestimonialsSection from "@/sections/TestimonialsSection";
import CTASection from "@/sections/CTASection";
import Footer from "@/sections/Footer";
import WhatsAppButton from "@/sections/WhatsAppButton";
import ConsultationForm from "@/sections/ConsultationForm";

function App() {
  const [formOpen, setFormOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white" data-testid="app-root">
      <Navbar onBookConsultation={() => setFormOpen(true)} />
      <HeroSection onBookConsultation={() => setFormOpen(true)} />
      <TrustBadges />
      <ServicesSection />
      <WhyChooseUs />
      <AboutSection />
      <IndustriesSection />
      <TestimonialsSection />
      <CTASection onBookConsultation={() => setFormOpen(true)} />
      <Footer />
      <WhatsAppButton />
      <ConsultationForm open={formOpen} onClose={() => setFormOpen(false)} />
    </div>
  );
}

export default App;
