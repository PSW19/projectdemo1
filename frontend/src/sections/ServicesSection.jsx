import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/siteContent";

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
            A full spectrum of financial and compliance services delivered with technical precision, regulatory discipline, and a client-first approach.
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
          {services.map((service) => {
            const Icon = service.icon;

            return (
            <motion.article
              key={service.title}
              variants={item}
              className="group bg-white p-8 md:p-10 hover:bg-slate-50 transition-all duration-300 relative overflow-hidden"
              data-testid={`service-card-${service.title.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#D4AF37] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              <div className="absolute -right-16 -top-16 h-32 w-32 rounded-full bg-[#D4AF37]/0 blur-2xl transition-colors group-hover:bg-[#D4AF37]/10" />

              <Icon className="w-8 h-8 text-[#D4AF37] mb-5" />
              <h3 className="font-['Outfit'] text-xl font-semibold text-[#0A1128] mb-3">{service.title}</h3>
              <p className="mb-5 text-sm leading-relaxed text-slate-500">
                {service.summary}
              </p>
              <ul className="space-y-2">
                {service.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2 text-sm text-slate-500 leading-relaxed">
                    <div className="w-1 h-1 rounded-full bg-[#D4AF37] mt-2 shrink-0" />
                    {outcome}
                  </li>
                ))}
              </ul>
              <Link
                to={`/services/${service.slug}`}
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-[#0A1128] transition-all group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#0A1128]"
              >
                Open full service page
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.article>
          );
          })}
        </motion.div>
      </div>
    </section>
  );
}
