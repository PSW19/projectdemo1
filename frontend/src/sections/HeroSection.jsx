import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "../components/ui/button";

export default function HeroSection({ onBookConsultation }) {
  return (
    <section
      id="hero"
      data-testid="hero-section"
      className="relative min-h-screen flex items-center bg-white overflow-hidden"
    >
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "linear-gradient(#0A1128 1px, transparent 1px), linear-gradient(90deg, #0A1128 1px, transparent 1px)",
        backgroundSize: "60px 60px"
      }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full pt-24 md:pt-32 pb-16 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8 items-center">
          {/* Left: Content (60%) */}
          <motion.div
            className="lg:col-span-3 space-y-8"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-200">
              <div className="w-2 h-2 rounded-full bg-[#D4AF37]" />
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500 font-['Outfit']">
                Chartered Accountant & Virtual CFO
              </span>
            </div>

            <h1 className="font-['Outfit'] text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold text-[#0A1128] tracking-tight leading-[1.08]">
              Helping Businesses Grow with{" "}
              <span className="text-[#D4AF37]">Expert Financial Strategy</span>
            </h1>

            <p className="text-slate-500 text-base md:text-lg leading-relaxed max-w-xl">
              Virtual CFO services, tax planning, compliance management, and business advisory
              tailored to accelerate your growth and maximize profitability.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                data-testid="hero-book-consultation-btn"
                onClick={onBookConsultation}
                className="bg-[#D4AF37] hover:bg-[#B38728] text-[#0A1128] font-semibold rounded-full h-12 px-8 text-sm shadow-lg shadow-[#D4AF37]/20 transition-all hover:shadow-xl hover:shadow-[#D4AF37]/30"
              >
                Book Consultation
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                data-testid="hero-explore-services-btn"
                variant="outline"
                onClick={() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })}
                className="border-slate-300 text-[#0A1128] hover:bg-slate-50 rounded-full h-12 px-8 text-sm font-medium"
              >
                Explore Services
              </Button>
            </div>

            {/* Mini stats */}
            <div className="flex items-center gap-8 pt-4">
              {[
                { num: "15+", label: "Years Experience" },
                { num: "500+", label: "Clients Served" },
                { num: "98%", label: "Client Retention" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-['Outfit'] text-2xl md:text-3xl font-bold text-[#0A1128]">{stat.num}</p>
                  <p className="text-xs text-slate-400 mt-1 tracking-wide">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Image (40%) */}
          <motion.div
            className="lg:col-span-2 relative"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-[#D4AF37]/10 to-transparent rounded-2xl" />
              <img
                src="https://images.pexels.com/photos/7108269/pexels-photo-7108269.jpeg"
                alt="Business professionals discussing strategy"
                className="relative w-full h-[400px] lg:h-[520px] object-cover rounded-2xl shadow-2xl"
                loading="eager"
              />
              {/* Floating badge */}
              <motion.div
                className="absolute -bottom-4 -left-4 bg-[#0A1128] text-white px-5 py-3 rounded-xl shadow-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <p className="font-['Outfit'] text-sm font-semibold">Trusted by</p>
                <p className="text-[#D4AF37] font-['Outfit'] text-xl font-bold">500+ Businesses</p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="hidden lg:flex justify-center mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <button
            onClick={() => document.querySelector("#trust")?.scrollIntoView({ behavior: "smooth" })}
            className="flex flex-col items-center gap-2 text-slate-400 hover:text-[#0A1128] transition-colors"
          >
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
