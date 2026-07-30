import Marquee from "react-fast-marquee";
import { motion } from "framer-motion";
import { industries } from "@/data/siteContent";

export default function IndustriesSection() {
  return (
    <section id="industries" data-testid="industries-section" className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12">
        <span className="text-sm uppercase tracking-[0.2em] font-bold text-[#4FA83D] font-['Outfit']">
          Industries
        </span>
        <h2 className="font-['Outfit'] text-3xl lg:text-5xl font-medium text-[#063B72] tracking-tight mt-3">
          Industries We Serve
        </h2>
      </div>

      <div className="marquee-container">
        <Marquee speed={40} gradient={false} pauseOnHover>
          {[...industries, ...industries].map((ind, i) => (
            <div
              key={`${ind.label}-${i}`}
              className="flex items-center gap-4 mx-8 md:mx-12 group"
              data-testid={i < industries.length ? `industry-${ind.label.toLowerCase().replace(/\s+/g, "-")}` : undefined}
            >
              <ind.icon className="w-8 h-8 text-[#4FA83D] group-hover:scale-110 transition-transform" />
              <span className="font-['Outfit'] text-2xl md:text-4xl font-semibold text-[#063B72]/15 group-hover:text-[#063B72] transition-colors whitespace-nowrap">
                {ind.label}
              </span>
            </div>
          ))}
        </Marquee>
      </div>

      {/* Alternate: Icon cards below marquee */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16">
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
        >
          {industries.map((ind, index) => (
            <motion.div
              key={ind.label}
              variants={{
                hidden: { opacity: 0, y: 18, scale: 0.96 },
                show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, delay: index * 0.01 } },
              }}
              whileHover={{ y: -7, rotate: index % 2 === 0 ? -1 : 1 }}
              className="group flex flex-col items-center gap-3 rounded-md border border-slate-200 bg-white p-6 transition-[border-color,box-shadow] hover:border-[#4FA83D] hover:shadow-xl hover:shadow-[#063B72]/10"
            >
              <ind.icon className="w-7 h-7 text-slate-400 transition-all duration-300 group-hover:scale-110 group-hover:text-[#4FA83D]" />
              <span className="font-['Outfit'] text-sm font-medium text-[#063B72]">{ind.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
