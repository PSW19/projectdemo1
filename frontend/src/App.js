import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import "@/App.css";
import Navbar from "@/sections/Navbar";
import Footer from "@/sections/Footer";
import WhatsAppButton from "@/sections/WhatsAppButton";
import ConsultationForm from "@/sections/ConsultationForm";
import HomePage from "@/pages/HomePage";
import ServiceDetailPage from "@/pages/ServiceDetailPage";
import ResourcesPage from "@/pages/ResourcesPage";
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

function AppLayout() {
  const [formOpen, setFormOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white" data-testid="app-root">
      <ScrollManager />
      <Navbar onBookConsultation={() => setFormOpen(true)} />
      <Routes>
        <Route path="/" element={<HomePage onBookConsultation={() => setFormOpen(true)} />} />
        <Route
          path="/services/:slug"
          element={<ServiceDetailPage onBookConsultation={() => setFormOpen(true)} />}
        />
        <Route path="/resources" element={<ResourcesPage />} />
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
