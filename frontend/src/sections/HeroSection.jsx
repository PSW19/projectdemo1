import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "../components/ui/button";

export default function HeroSection({ onBookConsultation }) {
  return (
    <section
      id="hero"
      data-testid="hero-section"
      className="relative min-h-screen flex flex-col justify-center items-center bg-white overflow-hidden pt-24"
    >
      {/* Polygon (Honeycomb) grid pattern for a brighter, textured background */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='69' viewBox='0 0 40 69' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0L40 11.547V34.641L20 46.188L0 34.641V11.547L20 0ZM20 23.094L0 34.641V57.735L20 69.282L40 57.735V34.641L20 23.094Z' fill='none' stroke='%230A1128' stroke-opacity='1' stroke-width='1' /%3E%3C/svg%3E")`,
        backgroundSize: "60px 104px"
      }} />

      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Left concentric circles */}
        <div className="absolute top-1/2 -translate-y-1/2 -left-48 w-[500px] h-[500px] opacity-20 pointer-events-none">
          <svg viewBox="0 0 400 400" className="w-full h-full stroke-[#D4AF37] fill-none" strokeWidth="1">
            <circle cx="0" cy="200" r="100" />
            <circle cx="0" cy="200" r="140" />
            <circle cx="0" cy="200" r="180" />
            <circle cx="0" cy="200" r="220" />
            <line x1="0" y1="200" x2="250" y2="200" strokeDasharray="4 4" />
            <circle cx="250" cy="200" r="4" fill="#D4AF37" className="stroke-none" />
          </svg>
        </div>

        {/* Right diagonal lines and dots */}
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] opacity-20 pointer-events-none">
          <svg viewBox="0 0 400 400" className="w-full h-full">
            <g stroke="#D4AF37" strokeWidth="1" fill="none">
              <line x1="200" y1="400" x2="400" y2="200" />
              <line x1="160" y1="400" x2="400" y2="160" />
              <line x1="120" y1="400" x2="400" y2="120" />
              <line x1="80" y1="400" x2="400" y2="80" />
            </g>
            <g fill="#D4AF37">
              {/* Grid of dots */}
              {[120, 150, 180, 210].map(x => 
                [260, 290, 320, 350].map(y => 
                  <circle key={`${x}-${y}`} cx={x} cy={y} r="2" />
                )
              )}
            </g>
          </svg>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center text-center mt-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="space-y-8 flex flex-col items-center"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
            <div className="w-2 h-2 rounded-full bg-[#D4AF37]" />
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500 font-['Outfit']">
              Chartered Accountants
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-['Outfit'] text-5xl sm:text-6xl lg:text-7xl font-semibold text-[#0A1128] tracking-tight leading-[1.15] max-w-4xl mx-auto">
            Where Expertise <br className="hidden sm:block" />
            Meets <span className="text-[#D4AF37]">Commitment</span>
          </h1>

          {/* Divider */}
          <div className="flex items-center justify-center gap-3 py-2 text-[#D4AF37] opacity-60">
            <div className="w-10 h-[2px] bg-[#D4AF37]"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></div>
            <div className="w-10 h-[2px] bg-[#D4AF37]"></div>
          </div>

          {/* Subheading */}
          <p className="text-slate-600 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Your trusted partner in financial advisory, compliance, and growth for
            startups, SMEs, and mid-size enterprises across manufacturing, services,
            and retail & wholesale trade.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button
              data-testid="hero-book-consultation-btn"
              onClick={onBookConsultation}
              className="bg-[#D4AF37] hover:bg-[#B38728] text-[#0A1128] font-semibold rounded-full h-14 px-8 text-sm shadow-lg shadow-[#D4AF37]/20 transition-all hover:shadow-xl hover:shadow-[#D4AF37]/30"
            >
              Book Consultation
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              data-testid="hero-explore-services-btn"
              variant="outline"
              onClick={() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })}
              className="border-slate-300 text-[#0A1128] hover:bg-slate-50 rounded-full h-14 px-8 text-sm font-medium"
            >
              Explore Services
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Stats and Scroll */}
      <div className="w-full max-w-5xl mx-auto px-6 mt-20 mb-8 z-10">
        <motion.div 
          className="border-t border-slate-200 pt-12 pb-8 flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
        >
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-24 relative">
            {[
              { num: "2024", label: "Firm Established" },
              { num: "2015", label: "CA Since" },
              { num: "10+", label: "Years Expertise" },
            ].map((stat, i) => (
              <div key={stat.label} className="text-center relative">
                <p className="font-['Outfit'] text-3xl md:text-4xl font-bold text-[#0A1128]">{stat.num}</p>
                <p className="text-sm text-slate-500 mt-2 font-medium">{stat.label}</p>
                {i !== 2 && (
                  <div className="hidden md:block absolute -right-12 top-1/2 -translate-y-1/2 w-[1px] h-10 bg-slate-200"></div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <button
            onClick={() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })}
            className="flex flex-col items-center gap-2 text-slate-400 hover:text-[#0A1128] transition-colors"
          >
            <span className="text-[10px] tracking-widest uppercase font-semibold">SCROLL</span>
            <ChevronDown className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
