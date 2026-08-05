import HeroSection from "@/sections/HeroSection";
import ServicesSection from "@/sections/ServicesSection";
import WhyChooseUs from "@/sections/WhyChooseUs";
import AboutSection from "@/sections/AboutSection";
import NetworkingAccordion from "@/sections/NetworkingAccordion";
import IndustriesSection from "@/sections/IndustriesSection";
import TestimonialsSection from "@/sections/TestimonialsSection";
import CTASection from "@/sections/CTASection";

export default function HomePage({ onBookConsultation }) {
  return (
    <>
      <HeroSection onBookConsultation={onBookConsultation} />
      <ServicesSection />
      <WhyChooseUs />
      <AboutSection />
      <NetworkingAccordion />
      <IndustriesSection />
      <TestimonialsSection />
      <CTASection onBookConsultation={onBookConsultation} />
    </>
  );
}
