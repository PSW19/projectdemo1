import { motion } from "framer-motion";
import { Users, BarChart, Zap, Heart, CheckCircle2 } from "lucide-react";
import { valuePropositions } from "@/data/siteContent";

// Accent grid of dots for background highlights
const DotGrid = ({ className, rows = 4, cols = 6 }) => {
  return (
    <svg
      className={className}
      width={cols * 16}
      height={rows * 16}
      viewBox={`0 0 ${cols * 16} ${rows * 16}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((_, c) => (
          <circle
            key={`${r}-${c}`}
            cx={c * 16 + 8}
            cy={r * 16 + 8}
            r="1.75"
            fill="#4FA83D"
            className="opacity-40"
          />
        ))
      )}
    </svg>
  );
};

// Abstract SVG patterns for each card - Darkened lines
const WavesCard1 = () => (
  <svg
    className="absolute bottom-0 right-0 pointer-events-none opacity-30"
    width="160"
    height="160"
    viewBox="0 0 160 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="160" cy="160" r="140" stroke="#4FA83D" strokeWidth="1.5" />
    <circle cx="160" cy="160" r="120" stroke="#4FA83D" strokeWidth="1.5" />
    <circle cx="160" cy="160" r="100" stroke="#4FA83D" strokeWidth="1.5" />
    <circle cx="160" cy="160" r="80" stroke="#4FA83D" strokeWidth="1.5" />
    <circle cx="160" cy="160" r="60" stroke="#4FA83D" strokeWidth="1.5" />
    <circle cx="160" cy="160" r="40" stroke="#4FA83D" strokeWidth="1.5" />
  </svg>
);

const WavesCard2 = () => (
  <svg
    className="absolute bottom-0 right-0 pointer-events-none opacity-35"
    width="160"
    height="160"
    viewBox="0 0 160 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M 160,30 C 140,50 120,80 120,110 C 120,140 140,160 160,160" stroke="#4FA83D" strokeWidth="1.5" />
    <path d="M 160,15 C 130,35 110,75 110,110 C 110,150 130,160 160,160" stroke="#4FA83D" strokeWidth="1.5" />
    <path d="M 160,0 C 120,20 100,65 100,110 C 100,155 120,160 160,160" stroke="#4FA83D" strokeWidth="1.5" />
    <path d="M 160,-15 C 110,5 90,55 90,110 C 90,165 110,160 160,160" stroke="#4FA83D" strokeWidth="1.5" />
  </svg>
);

const DotsCard3 = () => (
  <div className="absolute bottom-0 left-0 p-4 pointer-events-none opacity-40">
    <DotGrid rows={4} cols={4} />
  </div>
);

const WavesCard4 = () => (
  <svg
    className="absolute bottom-0 right-0 pointer-events-none opacity-30"
    width="160"
    height="160"
    viewBox="0 0 160 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="160" cy="160" r="130" stroke="#4FA83D" strokeWidth="1.5" />
    <circle cx="160" cy="160" r="110" stroke="#4FA83D" strokeWidth="1.5" />
    <circle cx="160" cy="160" r="90" stroke="#4FA83D" strokeWidth="1.5" />
    <circle cx="160" cy="160" r="70" stroke="#4FA83D" strokeWidth="1.5" />
    <circle cx="160" cy="160" r="50" stroke="#4FA83D" strokeWidth="1.5" />
  </svg>
);

const reasons = [
  {
    num: "01",
    icon: Users,
    title: "Decade-Deep Expertise",
    desc: "Led by CA Jugal Solanki, a Fellow Member of ICAI qualified in 2015 with over 10 years of hands-on advisory experience.",
    dark: true,
    cardBg: "bg-[#063B72] border-[#063B72] hover:shadow-2xl hover:shadow-[#063B72]/35 text-white",
  },
  {
    num: "02",
    icon: BarChart,
    title: "Client-First Advisory",
    desc: "We work as strategic advisors, walking with clients from early-stage compliance to growth and expansion.",
    dark: false,
    cardBg: "bg-white border-[#4FA83D]/45 hover:shadow-2xl hover:shadow-slate-200/50 text-[#063B72]",
  },
  {
    num: "03",
    icon: Zap,
    title: "Multi-Sector Insight",
    desc: "Focused experience across manufacturing, services, retail and wholesale trade, startups, SMEs, and mid-size enterprises.",
    dark: false,
    cardBg: "bg-white border-slate-200 hover:shadow-2xl hover:shadow-slate-200/50 text-[#063B72]",
  },
  {
    num: "04",
    icon: Heart,
    title: "Milestone Partnership",
    desc: "Support that connects taxation, audit, secretarial compliance, project finance, and capital market readiness.",
    dark: true,
    cardBg: "bg-[#063B72] border-[#063B72] hover:shadow-2xl hover:shadow-[#063B72]/35 text-white",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function WhyChooseUs() {
  return (
    <section 
      id="why" 
      data-testid="why-choose-us-section" 
      className="relative py-20 md:py-28 bg-[#F8FBFF] overflow-hidden"
    >
      {/* Background Dot Grid Accents */}
      <DotGrid className="absolute top-12 right-12 hidden lg:block opacity-60" rows={4} cols={6} />
      <DotGrid className="absolute bottom-12 left-12 hidden lg:block opacity-60" rows={4} cols={4} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          className="mb-14 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* Section Sub-heading with line */}
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#4FA83D] font-['Outfit']">
              Why Us
            </span>
            <div className="w-12 h-[1px] bg-[#4FA83D]" />
          </div>

          {/* Main Title in Serif Font (Outfit) */}
          <h2 className="font-['Outfit'] text-3xl md:text-5xl font-medium tracking-tight mt-3 text-[#063B72]">
            Why Choose <span className="text-[#4FA83D]">J M Solanki</span>
          </h2>

          {/* Heading Bottom Line */}
          <div className="w-12 h-[2px] bg-[#4FA83D] mt-4" />

          {/* Subheader Intro text */}
          <p className="text-slate-500 font-['Manrope'] text-sm sm:text-base max-w-lg mt-6 leading-relaxed">
            We are not just number-crunchers. We bring clarity, compliance confidence, and strategic guidance for every business milestone.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {reasons.map((r) => (
            <motion.div
              key={r.title}
              variants={item}
              className={`relative overflow-hidden group p-6 md:p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-1.5 ${r.cardBg}`}
              data-testid={`why-card-${r.title.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {/* Absolutes/SVG backgrounds for visual decoration */}
              {r.title === "Decade-Deep Expertise" && <WavesCard1 />}
              {r.title === "Client-First Advisory" && <WavesCard2 />}
              {r.title === "Multi-Sector Insight" && <DotsCard3 />}
              {r.title === "Milestone Partnership" && <WavesCard4 />}

              {/* Flex Content Layout - Vertically Centered */}
              <div className="relative z-10 flex flex-col sm:flex-row gap-5 items-center">
                
                {/* Left Side: Icon Container & Separator */}
                <div className="flex items-center gap-5">
                  {/* Circle Border Container - Slightly Smaller */}
                  <div className={`flex-shrink-0 w-14 h-14 rounded-full border flex items-center justify-center transition-all duration-300 ${
                    r.dark
                      ? "border-[#4FA83D]/40 bg-[#063B72] group-hover:border-[#4FA83D] group-hover:shadow-[0_0_15px_rgba(79,168,61,0.25)]"
                      : "border-[#4FA83D]/35 bg-white group-hover:border-[#4FA83D] group-hover:shadow-[0_0_15px_rgba(79,168,61,0.2)]"
                  }`}>
                    <r.icon className="w-6 h-6 text-[#4FA83D]" />
                  </div>

                  {/* Vertical Separator Line */}
                  <div className={`w-[1px] h-14 ${
                    r.dark ? "bg-slate-800" : "bg-slate-200"
                  }`} />
                </div>

                {/* Right Side: Text & Info */}
                <div className="flex-1 flex flex-col">
                  {/* Ghost/Transparent Card Number in Serif (Outfit) */}
                  <div className={`font-['Outfit'] text-3xl sm:text-4xl font-medium leading-none tracking-tight mb-1 select-none transition-colors duration-300 ${
                    r.dark 
                      ? "text-[#4FA83D]/15 group-hover:text-[#4FA83D]/25"
                      : "text-slate-200 group-hover:text-[#4FA83D]/25"
                  }`}>
                    {r.num}
                  </div>

                  {/* Card Title - Slightly Smaller */}
                  <h3 className={`font-['Outfit'] text-lg sm:text-xl font-bold tracking-tight mb-2 ${
                    r.dark ? "text-white" : "text-[#063B72]"
                  }`}>
                    {r.title}
                  </h3>

                  {/* Short Accent Line below Title */}
                  <div className="w-8 h-[2px] bg-[#4FA83D] mb-3" />

                  {/* Card Description - Slightly Smaller */}
                  <p className={`text-xs sm:text-[0.875rem] leading-relaxed transition-colors duration-300 ${
                    r.dark ? "text-slate-400 group-hover:text-slate-300" : "text-slate-600 group-hover:text-slate-800"
                  }`}>
                    {r.desc}
                  </p>
                </div>

              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <ValuePropositionRows items={valuePropositions} />
        </motion.div>
      </div>
    </section>
  );
}

function ValuePropositionRows({ items }) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      <div className="hidden grid-cols-2 bg-[#063B72] px-5 py-4 text-white sm:grid md:px-8">
        <h3 className="font-['Outfit'] text-base font-bold md:text-lg">Our Strengths</h3>
        <h3 className="font-['Outfit'] text-base font-bold md:text-lg">What We Deliver</h3>
      </div>
      <div>
        {items.map((item, index) => (
          <div
            key={item.id}
            className={`grid grid-cols-1 gap-3 px-5 py-5 sm:grid-cols-2 md:px-8 ${
              index > 0 ? "border-t border-slate-200" : ""
            }`}
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#4FA83D]" />
              <div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 sm:hidden">Our Strength</p>
                <p className="text-sm leading-6 text-[#063B72]">{item.strength}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#4FA83D]" />
              <div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 sm:hidden">What We Deliver</p>
                <p className="text-sm leading-6 text-slate-600">{item.deliverable}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
