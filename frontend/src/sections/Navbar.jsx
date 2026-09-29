import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { Button } from "../components/ui/button";
import { services } from "@/data/siteContent";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onBookConsultation }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setMobileOpen(false);

    if (location.pathname !== "/") {
      navigate(`/${href}`);
      return;
    }

    const targetElement = document.querySelector(href);
    if (targetElement) targetElement.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-white/85 border-b border-slate-200 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex h-[72px] items-center justify-between md:h-24">
        {/* Logo */}
        <Link
          to="/"
          className="group flex min-w-0 items-center gap-2.5 sm:gap-3"
          data-testid="navbar-logo"
        >
          <img
            src="/ca-india-logo.png"
            alt="CA India logo"
            width="134"
            height="100"
            fetchPriority="high"
            className="h-12 w-auto shrink-0 object-contain transition-transform duration-500 group-hover:scale-105 md:h-16"
          />
          <span className="flex min-w-0 flex-col border-l border-[#0B5FA5]/15 pl-2.5 sm:pl-3">
            <span className="max-w-[190px] font-['Outfit'] text-sm font-bold leading-tight text-[#063B72] sm:max-w-none sm:text-lg">
              J M Solanki &amp; Associates
            </span>
            <span className="truncate font-['Outfit'] text-[8px] font-bold uppercase tracking-[0.2em] text-slate-500 sm:text-[10px] sm:tracking-[0.28em]">
              Chartered Accountants
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          <div className="group relative">
            <button
              onClick={() => handleNavClick("#services")}
              className="nav-link relative flex items-center gap-1 py-2 text-sm font-semibold text-[#0B5FA5] transition-colors hover:text-[#063B72] tracking-wide"
              data-testid="nav-link-services"
              aria-haspopup="menu"
            >
              Services
              <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180" />
            </button>
            <div className="invisible absolute left-1/2 top-full w-[360px] -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="rounded-lg border border-slate-200 bg-white p-2 shadow-2xl shadow-[#063B72]/12">
                {services.map((service) => {
                  const ServiceIcon = service.icon;

                  return (
                    <Link
                      key={service.slug}
                      to={`/services/${service.slug}`}
                      className="group/item flex items-start gap-3 rounded-md px-3 py-3 text-left transition-colors hover:bg-slate-50 focus:bg-slate-50 focus:outline-none"
                      data-testid={`nav-service-link-${service.slug}`}
                    >
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-[#0B5FA5] transition-colors group-hover/item:border-[#4FA83D]/50 group-hover/item:text-[#063B72]">
                        <ServiceIcon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-['Outfit'] text-sm font-semibold leading-5 text-[#063B72]">
                          {service.title}
                        </span>
                        <span className="mt-1 line-clamp-2 block text-xs leading-5 text-slate-500">
                          {service.summary}
                        </span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="nav-link relative py-2 text-sm font-semibold text-[#0B5FA5] transition-colors hover:text-[#063B72] tracking-wide"
              data-testid={`nav-link-${link.label.toLowerCase()}`}
            >
              {link.label}
            </button>
          ))}
          <Button
            data-testid="nav-book-consultation-btn"
            onClick={onBookConsultation}
            className="button-shine bg-[#0B5FA5] hover:bg-[#063B72] text-white rounded-full px-6 h-12 text-sm font-semibold shadow-lg shadow-[#0B5FA5]/15 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#0B5FA5]/25"
          >
            <Phone className="w-4 h-4 mr-2" />
            Book Consultation
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          data-testid="mobile-menu-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-[#063B72]"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-200 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-3">
              <button
                onClick={() => handleNavClick("#services")}
                className="text-left text-sm font-semibold text-[#0B5FA5] hover:text-[#063B72] py-2"
              >
                Services
              </button>
              <div className="-mt-2 grid gap-1 border-l border-slate-200 pl-4">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="py-1.5 text-sm font-medium text-slate-600 hover:text-[#063B72]"
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left text-sm font-semibold text-[#0B5FA5] hover:text-[#063B72] py-2"
                >
                  {link.label}
                </button>
              ))}
              <Button
                data-testid="mobile-book-consultation-btn"
                onClick={() => { setMobileOpen(false); onBookConsultation(); }}
                className="bg-[#0B5FA5] text-white rounded-full h-11 text-sm font-semibold mt-2"
              >
                Book Consultation
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
