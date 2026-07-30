import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "../components/ui/button";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Industries", href: "#industries" },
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
            <span className="truncate font-['Outfit'] text-base font-bold leading-tight text-[#063B72] sm:text-lg">
              Jugal Solanki
            </span>
            <span className="truncate font-['Outfit'] text-[8px] font-bold uppercase tracking-[0.2em] text-slate-500 sm:text-[10px] sm:tracking-[0.28em]">
              Chartered Accountant
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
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
