import {
  TrendingUp,
  BarChart3,
  DollarSign,
  FileCheck,
  Rocket,
  Lightbulb,
  MapPin,
  Phone,
  Mail,
  Linkedin,
  Twitter,
  Instagram,
} from "lucide-react";

const serviceLinks = [
  "Financial Planning",
  "MIS Reporting",
  "Cash Flow Management",
  "Compliance & Tax",
  "Fundraising Support",
  "Business Advisory",
];

const quickLinks = [
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const handleClick = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer data-testid="footer" className="bg-[#0A1128] pt-20 md:pt-28 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-[#D4AF37] rounded flex items-center justify-center">
                <span className="text-[#0A1128] font-bold text-sm font-['Outfit']">JS</span>
              </div>
              <span className="font-['Outfit'] font-semibold text-lg text-white tracking-tight">
                Jugal Solanki
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Your trusted partner for financial growth. Chartered Accountancy & Virtual CFO services that
              drive measurable business results.
            </p>
            <div className="flex gap-3">
              {[Linkedin, Twitter, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 flex items-center justify-center border border-slate-700 rounded-full text-slate-500 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors"
                  data-testid={`social-icon-${i}`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-['Outfit'] text-sm font-semibold text-white mb-5 uppercase tracking-wider">Services</h4>
            <ul className="space-y-3">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => handleClick("#services")}
                    className="text-sm text-slate-500 hover:text-[#D4AF37] transition-colors"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-['Outfit'] text-sm font-semibold text-white mb-5 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <button
                    onClick={() => handleClick(l.href)}
                    className="text-sm text-slate-500 hover:text-[#D4AF37] transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-['Outfit'] text-sm font-semibold text-white mb-5 uppercase tracking-wider">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" />
                <a href="tel:+918108080123" className="text-sm text-slate-500 hover:text-[#D4AF37] transition-colors">
                  +91 81080 80123
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" />
                <a href="mailto:contact@jugalsolanki.com" className="text-sm text-slate-500 hover:text-[#D4AF37] transition-colors">
                  contact@jugalsolanki.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" />
                <span className="text-sm text-slate-500">
                  Mumbai, Maharashtra, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Large brand text */}
        <div className="border-t border-slate-800 pt-8 overflow-hidden">
          <p className="font-['Outfit'] text-6xl md:text-8xl lg:text-9xl font-bold text-white/[0.03] tracking-tighter leading-none text-center select-none">
            JUGAL SOLANKI
          </p>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-8 text-xs text-slate-600">
          <p>&copy; {new Date().getFullYear()} Jugal Solanki. All rights reserved.</p>
          <p>Chartered Accountant & Virtual CFO</p>
        </div>
      </div>
    </footer>
  );
}
