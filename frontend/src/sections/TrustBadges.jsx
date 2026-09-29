import { motion } from "framer-motion";
import { Award, Briefcase, Factory, Users } from "lucide-react";

const badges = [
  { icon: Users, num: "500+", label: "Clients Served", desc: "Across business stages and sectors" },
  { icon: Factory, num: "10+", label: "Industries Served", desc: "Including manufacturing, services, and trade" },
  { icon: Award, num: "10+", label: "Years Experience", desc: "Financial consulting and advisory" },
  { icon: Briefcase, num: "8+", label: "Service Areas", desc: "Finance, tax, audit, compliance, and advisory" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function TrustBadges() {
  return (
    <section id="trust" data-testid="trust-badges-section" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {badges.map((b) => (
            <motion.div
              key={b.label}
              variants={item}
              className="group p-6 md:p-8 bg-white border border-slate-200 rounded-md hover:border-[#4FA83D] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60"
              data-testid={`trust-badge-${b.label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <b.icon className="w-7 h-7 text-[#4FA83D] mb-4 group-hover:scale-110 transition-transform" />
              <p className="font-['Outfit'] text-3xl md:text-4xl font-bold text-[#063B72]">{b.num}</p>
              <p className="font-['Outfit'] text-sm font-semibold text-[#063B72] mt-2">{b.label}</p>
              <p className="text-xs text-slate-400 mt-1">{b.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
