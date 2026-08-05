import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "../components/ui/button";

const heroContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.11,
      delayChildren: 0.12,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HeroSection({ onBookConsultation }) {
  return (
    <section
      id="hero"
      data-testid="hero-section"
      className="relative min-h-screen flex flex-col justify-center items-center bg-white overflow-hidden pt-24"
    >
      <div
        className="hero-honeycomb absolute inset-0 opacity-[0.13]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='69' viewBox='0 0 40 69' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0L40 11.547V34.641L20 46.188L0 34.641V11.547L20 0ZM20 23.094L0 34.641V57.735L20 69.282L40 57.735V34.641L20 23.094Z' fill='none' stroke='%230B5FA5' stroke-opacity='1' stroke-width='1' /%3E%3C/svg%3E")`,
          backgroundSize: "60px 104px",
        }}
      />

      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute left-8 top-[24%] hidden h-28 w-24 bg-[radial-gradient(circle_at_3px_3px,#0B5FA5_3px,transparent_3.5px)] [background-size:28px_28px] md:block"
          animate={{ y: [0, -12, 0], opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-16 top-[17%] hidden h-48 w-48 rounded-full border-2 border-[#0B5FA5]/20 md:block"
          animate={{ rotate: 360 }}
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
        >
          <span className="absolute left-2 top-1/2 h-3 w-3 rounded-full bg-[#0B5FA5]/50" />
        </motion.div>
        <motion.div
          className="absolute right-[5.5rem] top-[28%] hidden h-9 w-9 rounded-full bg-[#4FA83D] shadow-lg shadow-[#4FA83D]/25 md:block"
          animate={{ scale: [1, 1.16, 1], y: [0, -8, 0] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -left-14 bottom-14 hidden h-44 w-44 rounded-full border-2 border-[#0B5FA5]/30 md:block"
          animate={{ rotate: -360 }}
          transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
        >
          <span className="absolute right-5 top-2 h-2.5 w-2.5 rounded-full bg-[#4FA83D]" />
        </motion.div>
        <motion.div
          className="absolute left-20 bottom-20 hidden h-16 w-16 rounded-full bg-[#4FA83D]/25 md:block"
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-16 right-24 hidden h-24 w-32 rotate-12 rounded-2xl border-2 border-[#4FA83D]/45 lg:block"
          animate={{ y: [0, -14, 0], rotate: [12, 17, 12] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 right-56 hidden h-20 w-24 bg-[radial-gradient(circle_at_3px_3px,#0B5FA5_2.5px,transparent_3px)] [background-size:24px_24px] lg:block"
          animate={{ x: [0, 10, 0], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute left-0 right-0 top-24 h-px bg-[#0B5FA5]/5" />
        <div className="absolute left-0 right-0 bottom-28 h-px bg-[#0B5FA5]/5" />
        <div className="hero-light-sweep absolute inset-y-0 -left-1/2 w-1/3 rotate-12 bg-white/70 blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10 flex flex-col items-center text-center mt-auto">
        <motion.div
          variants={heroContainer}
          initial="hidden"
          animate="visible"
          className="space-y-7 flex flex-col items-center"
        >
          <motion.div
            variants={heroItem}
            className="hero-badge relative inline-flex max-w-[calc(100vw-3rem)] items-center justify-center gap-3 overflow-hidden rounded-full border border-[#0B5FA5]/15 bg-white/90 px-4 py-2 shadow-sm backdrop-blur-sm sm:px-6"
          >
            <div className="status-dot h-2.5 w-2.5 shrink-0 rounded-full bg-[#4FA83D]" />
            <span className="min-w-0 font-['Outfit'] text-center text-[9px] font-bold uppercase leading-relaxed tracking-[0.12em] text-[#0B5FA5] sm:text-xs sm:tracking-[0.28em]">
              Chartered Accountant & Virtual CFO
            </span>
          </motion.div>

          <motion.h1
            variants={heroItem}
            className="mx-auto max-w-[calc(100vw-2rem)] font-['Outfit'] text-[2rem] font-bold leading-[1.12] tracking-normal text-[#063B72] sm:max-w-5xl sm:text-6xl lg:text-7xl"
          >
            <span className="block sm:inline">Helping Businesses</span>
            <span className="hidden sm:inline"> </span>
            <span className="block sm:inline">Grow with <span className="animated-accent-text">Expert</span></span>
            <br className="hidden sm:block" />
            <span className="animated-accent-text relative block">
              Financial Strategy
              <motion.span
                aria-hidden="true"
                className="absolute -bottom-2 left-[12%] h-1 w-[76%] origin-left rounded-full bg-[#4FA83D]/35"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
          </motion.h1>

          <motion.p variants={heroItem} className="max-w-[min(42rem,calc(100vw-3rem))] text-base leading-relaxed text-[#0B5FA5] md:text-xl">
            Virtual CFO services, tax planning, compliance management, and
            business advisory tailored to accelerate your growth and maximize
            profitability.
          </motion.p>

          <motion.div variants={heroItem} className="flex flex-col sm:flex-row gap-4 pt-3">
            <motion.div whileHover={{ y: -3, scale: 1.025 }} whileTap={{ scale: 0.98 }}>
              <Button
                data-testid="hero-book-consultation-btn"
                onClick={onBookConsultation}
                className="button-shine bg-[#0B5FA5] hover:bg-[#063B72] text-white font-semibold rounded-full h-14 px-9 text-sm shadow-lg shadow-[#0B5FA5]/20 transition-all hover:shadow-xl hover:shadow-[#0B5FA5]/30"
              >
                Book Consultation
                <ArrowRight className="button-arrow w-4 h-4 ml-2" />
              </Button>
            </motion.div>
            <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
              <Button
                data-testid="hero-explore-services-btn"
                variant="outline"
                onClick={() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })}
                className="border-[#0B5FA5]/40 bg-white/65 text-[#0B5FA5] hover:bg-[#F8FBFF] rounded-full h-14 px-9 text-sm font-semibold backdrop-blur-sm hover:shadow-lg hover:shadow-[#0B5FA5]/10"
              >
                Explore Services
              </Button>
            </motion.div>
          </motion.div>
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
          <div className="grid w-full grid-cols-3 items-center gap-3 md:flex md:w-auto md:flex-wrap md:justify-center md:gap-24 relative">
            {[
              { num: "10+", label: "Years Expertise" },
              { num: "2015", label: "CA Since" },
              { num: "200+", label: "Businesses Served" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="group relative text-center"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.75 + i * 0.12, duration: 0.55 }}
                whileHover={{ y: -4 }}
              >
                <p className="font-['Outfit'] text-2xl font-bold text-[#063B72] md:text-4xl">{stat.num}</p>
                <p className="mt-2 text-xs font-medium text-slate-500 transition-colors group-hover:text-[#0B5FA5] md:text-sm">{stat.label}</p>
                {i !== 2 && (
                  <div className="hidden md:block absolute -right-12 top-1/2 -translate-y-1/2 w-[1px] h-10 bg-slate-200"></div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="flex justify-center"
          animate={{ opacity: 1, y: [0, 5, 0] }}
          initial={{ opacity: 0 }}
          transition={{ opacity: { delay: 1.2 }, y: { duration: 1.8, repeat: Infinity, ease: "easeInOut" } }}
        >
          <button
            onClick={() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })}
            className="flex flex-col items-center gap-2 text-slate-400 hover:text-[#063B72] transition-colors"
          >
            <span className="text-[10px] tracking-widest uppercase font-semibold">SCROLL</span>
            <ChevronDown className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
