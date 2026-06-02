import { motion } from "framer-motion";
import { Users, BarChart, Zap, Heart } from "lucide-react";

const reasons = [
  {
    icon: Users,
    title: "Expert Team",
    desc: "Seasoned CAs and financial consultants with deep domain expertise across industries.",
    span: "md:col-span-1 md:row-span-1",
    dark: true,
  },
  {
    icon: BarChart,
    title: "Data-Driven Decisions",
    desc: "We leverage analytics and real-time financial data to inform every recommendation.",
    span: "md:col-span-1 md:row-span-1",
    dark: false,
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    desc: "Efficient processes and dedicated teams ensure timely delivery on every engagement.",
    span: "md:col-span-1 md:row-span-1",
    dark: false,
  },
  {
    icon: Heart,
    title: "Personalized Service",
    desc: "Every business is unique. We tailor our approach to your specific goals and challenges.",
    span: "md:col-span-1 md:row-span-1",
    dark: true,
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
    <section id="why" data-testid="why-choose-us-section" className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-sm uppercase tracking-[0.2em] font-bold text-[#D4AF37] font-['Outfit']">
            Why Us
          </span>
          <h2 className="font-['Outfit'] text-3xl lg:text-5xl font-medium text-[#0A1128] tracking-tight mt-3">
            Why Choose Jugal Solanki
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {reasons.map((r) => (
            <motion.div
              key={r.title}
              variants={item}
              className={`group p-8 md:p-10 rounded-md border transition-all duration-300 hover:-translate-y-1 ${
                r.dark
                  ? "bg-[#0A1128] border-[#0A1128] hover:shadow-xl hover:shadow-[#0A1128]/20"
                  : "bg-white border-slate-200 hover:border-[#D4AF37] hover:shadow-xl hover:shadow-slate-200/60"
              }`}
              data-testid={`why-card-${r.title.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <r.icon className={`w-8 h-8 mb-5 ${r.dark ? "text-[#D4AF37]" : "text-[#D4AF37]"}`} />
              <h3 className={`font-['Outfit'] text-xl font-semibold mb-3 ${
                r.dark ? "text-white" : "text-[#0A1128]"
              }`}>
                {r.title}
              </h3>
              <p className={`text-sm leading-relaxed ${r.dark ? "text-slate-400" : "text-slate-500"}`}>
                {r.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
