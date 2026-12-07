import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import "@/App.css";
import brandLogo from "@/components/logo .png";
import Navbar from "@/sections/Navbar";
import Footer from "@/sections/Footer";
import WhatsAppButton from "@/sections/WhatsAppButton";
import ConsultationForm from "@/sections/ConsultationForm";
import HomePage from "@/pages/HomePage";
import ServiceDetailPage from "@/pages/ServiceDetailPage";
import InsightsPage from "@/pages/InsightsPage";

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (hash) {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    }, 50);

    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}

function FaviconManager() {
  useEffect(() => {
    const favicon = document.querySelector("link[rel~='icon']") || document.createElement("link");
    favicon.rel = "icon";
    favicon.type = "image/png";
    favicon.href = brandLogo;
    document.head.appendChild(favicon);
  }, []);

  return null;
}

function AppLayout() {
  const [formOpen, setFormOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 24,
    mass: 0.2,
  });

  return (
    <div className="site-shell min-h-screen bg-white" data-testid="app-root">
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#4FA83D]"
        style={{ scaleX: progressScale }}
      />
      <FaviconManager />
      <ScrollManager />
      <Navbar onBookConsultation={() => setFormOpen(true)} />
      <Routes>
        <Route path="/" element={<HomePage onBookConsultation={() => setFormOpen(true)} />} />
        <Route
          path="/services/:slug"
          element={<ServiceDetailPage onBookConsultation={() => setFormOpen(true)} />}
        />
        <Route path="/insights" element={<InsightsPage />} />
        <Route path="*" element={<HomePage onBookConsultation={() => setFormOpen(true)} />} />
      </Routes>
      <Footer />
      <WhatsAppButton />
      <ConsultationForm open={formOpen} onClose={() => setFormOpen(false)} />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
