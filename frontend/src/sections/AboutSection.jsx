import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" data-testid="about-section" className="py-24 md:py-32 bg-[#0A1128] relative overflow-hidden">
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
        backgroundSize: "40px 40px"
      }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1770662368952-b624117e3775?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MTJ8MHwxfHNlYXJjaHwyfHxwcmVtaXVtJTIwYnVzaW5lc3MlMjBwb3J0cmFpdCUyMG1hbiUyMHN1aXR8ZW58MHx8fHwxNzc2MDYzMjczfDA&ixlib=rb-4.1.0&q=85"
                alt="Jugal Solanki - Chartered Accountant"
                className="w-full h-[400px] lg:h-[520px] object-cover rounded-lg"
                loading="lazy"
              />
              {/* Gold accent line */}
              <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-1 h-24 bg-[#D4AF37] rounded-full hidden lg:block" />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <span className="text-sm uppercase tracking-[0.2em] font-bold text-[#D4AF37] font-['Outfit']">
              About Us
            </span>
            <h2 className="font-['Outfit'] text-3xl lg:text-5xl font-medium text-white tracking-tight">
              Building Trust Through{" "}
              <span className="text-[#D4AF37]">Financial Excellence</span>
            </h2>
            <div className="space-y-4">
              <p className="text-slate-400 text-base leading-relaxed">
                Jugal Solanki is a premier Chartered Accountancy and Virtual CFO firm dedicated to empowering
                businesses with strategic financial leadership. With over 15 years of experience, we've helped
                500+ businesses across diverse industries achieve sustainable growth.
              </p>
              <p className="text-slate-400 text-base leading-relaxed">
                Our approach combines deep financial expertise with modern analytical tools,
                delivering actionable insights that drive measurable results. We don't just manage
                numbers - we build financial strategies that propel your business forward.
              </p>
            </div>

            {/* Key points */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                { label: "Proven Track Record", sub: "15+ years in the industry" },
                { label: "Client-First Approach", sub: "98% retention rate" },
                { label: "Industry Expertise", sub: "Across 10+ sectors" },
                { label: "Results Driven", sub: "Measurable impact" },
              ].map((kp) => (
                <div key={kp.label} className="border-l-2 border-[#D4AF37] pl-4">
                  <p className="font-['Outfit'] text-sm font-semibold text-white">{kp.label}</p>
                  <p className="text-xs text-slate-500 mt-1">{kp.sub}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
