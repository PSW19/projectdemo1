import { motion } from "framer-motion";
import {
  TrendingUp,
  BarChart3,
  DollarSign,
  FileCheck,
  Rocket,
  Lightbulb,
} from "lucide-react";

const services = [
  {
    icon: TrendingUp,
    title: "Financial Planning",
    points: ["Strategic budgeting & forecasting", "Cash flow optimization", "Revenue growth strategies"],
  },
  {
    icon: BarChart3,
    title: "MIS Reporting",
    points: ["Real-time financial dashboards", "KPI tracking & analysis", "Custom report generation"],
  },
  {
    icon: DollarSign,
    title: "Cash Flow Management",
    points: ["Working capital optimization", "Receivables & payables management", "Liquidity planning"],
  },
  {
    icon: FileCheck,
    title: "Compliance & Tax",
    points: ["GST & income tax filing", "Regulatory compliance", "Tax saving strategies"],
  },
  {
    icon: Rocket,
    title: "Fundraising Support",
    points: ["Investor pitch preparation", "Financial modeling", "Due diligence support"],
  },
  {
    icon: Lightbulb,
    title: "Business Advisory",
    points: ["Growth strategy consulting", "Risk management", "Operational efficiency"],
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ServicesSection() {
  return (
    <section id="services" data-testid="services-section" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-sm uppercase tracking-[0.2em] font-bold text-[#D4AF37] font-['Outfit']">
            What We Do
          </span>
          <h2 className="font-['Outfit'] text-3xl lg:text-5xl font-medium text-[#0A1128] tracking-tight mt-3">
            Our Services
          </h2>
          <p className="text-slate-500 mt-4 max-w-xl text-base leading-relaxed">
            Comprehensive financial solutions designed to streamline your operations and accelerate business growth.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {services.map((s) => (
            <motion.div
              key={s.title}
              variants={item}
              className="group bg-white p-8 md:p-10 hover:bg-slate-50 transition-all duration-300 relative"
              data-testid={`service-card-${s.title.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {/* Gold top border on hover */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#D4AF37] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              <s.icon className="w-8 h-8 text-[#D4AF37] mb-5" />
              <h3 className="font-['Outfit'] text-xl font-semibold text-[#0A1128] mb-4">{s.title}</h3>
              <ul className="space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-slate-500 leading-relaxed">
                    <div className="w-1 h-1 rounded-full bg-[#D4AF37] mt-2 shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
