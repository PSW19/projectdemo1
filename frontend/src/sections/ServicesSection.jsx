import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Calculator } from "lucide-react";
import { services } from "@/data/siteContent";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const serviceBySlug = (slug) => services.find((service) => service.slug === slug);

const homeServiceCards = [
  {
    ...serviceBySlug("cfo-consulting"),
    title: "CFO Consulting",
    to: "/services/cfo-consulting",
    cta: "Open service page",
  },
  {
    ...serviceBySlug("audit-services"),
    title: "Audit Services",
    to: "/services/audit-services",
    cta: "Open service page",
  },
  {
    icon: serviceBySlug("direct-tax").icon,
    title: "Taxation Services",
    summary: "Direct tax, GST advisory, compliance, planning, and litigation support.",
    to: "/services/direct-tax",
    cta: "Open service page",
  },
  {
    ...serviceBySlug("due-diligence"),
    title: "Due Diligence Services",
    to: "/services/due-diligence",
    cta: "Open service page",
  },
  {
    ...serviceBySlug("project-finance"),
    title: "Project Finance Services",
    to: "/services/project-finance",
    cta: "Open service page",
  },
  {
    icon: Calculator,
    title: "And many more",
    summary: "Corporate compliance, project finance, GST, SOP design, and other detailed service areas.",
    to: "/services/secretarial-compliance",
    cta: "Click for more detailed services",
  },
];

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
          <span className="text-sm uppercase tracking-[0.2em] font-bold text-[#4FA83D] font-['Outfit']">
            What We Do
          </span>
          <h2 className="font-['Outfit'] text-3xl lg:text-5xl font-medium text-[#063B72] tracking-tight mt-3">
            Our Services
          </h2>
          <p className="text-slate-500 mt-4 max-w-xl text-base leading-relaxed">
            A full spectrum of financial and compliance services delivered with technical precision, regulatory discipline, and a client-first approach.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {homeServiceCards.map((service) => {
            const Icon = service.icon;

            return (
            <motion.article
              key={service.title}
              variants={item}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="service-card group relative flex min-h-[280px] flex-col overflow-hidden rounded-lg border border-slate-200 bg-white p-6 transition-[border-color,box-shadow,background-color] duration-500 hover:border-[#4FA83D]/60 hover:bg-white hover:shadow-2xl hover:shadow-[#063B72]/10"
              data-testid={`service-card-${service.title.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#4FA83D] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              <div className="absolute -right-16 -top-16 h-32 w-32 rounded-full bg-[#4FA83D]/0 blur-2xl transition-colors group-hover:bg-[#4FA83D]/10" />

              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[#F0F9ED] transition-all duration-500 group-hover:rotate-3 group-hover:bg-[#4FA83D] group-hover:shadow-lg group-hover:shadow-[#4FA83D]/25">
                <Icon className="w-6 h-6 text-[#4FA83D] transition-colors duration-500 group-hover:text-white" />
              </div>
              <h3 className="font-['Outfit'] text-xl font-semibold text-[#063B72] mb-3">{service.title}</h3>
              <p className="text-sm leading-relaxed text-slate-500">
                {service.summary}
              </p>
              <Link
                to={service.to}
                className="mt-auto inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-[#063B72] transition-all group-hover:border-[#4FA83D] group-hover:bg-[#4FA83D] group-hover:text-[#063B72]"
              >
                {service.cta}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.article>
          );
          })}
        </motion.div>
      </div>
    </section>
  );
}
