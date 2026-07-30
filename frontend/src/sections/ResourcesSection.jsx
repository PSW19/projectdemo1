import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { resourceGroups } from "@/data/siteContent";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const card = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ResourcesSection() {
  return (
    <section id="resources" data-testid="resources-section" className="py-24 md:py-32 bg-[#F8FBFF]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          className="mb-14 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-sm uppercase tracking-[0.2em] font-bold text-[#4FA83D] font-['Outfit']">
            Resources
          </span>
          <h2 className="font-['Outfit'] text-3xl lg:text-5xl font-medium text-[#063B72] tracking-tight mt-3">
            Practical Resources for Website Visitors
          </h2>
          <p className="text-slate-500 mt-4 max-w-xl text-base leading-relaxed">
            A knowledge-driven resource library designed to help founders, SME owners, manufacturing companies, and finance teams stay informed.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-200"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {resourceGroups.map((resource) => (
            <motion.div
              key={resource.title}
              variants={card}
              className="group bg-white p-8 md:p-10 hover:bg-slate-50 transition-all duration-300 relative"
              data-testid={`resource-card-${resource.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#4FA83D] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              <resource.icon className="w-8 h-8 text-[#4FA83D] mb-5" />
              <h3 className="font-['Outfit'] text-xl font-semibold text-[#063B72] mb-4">
                {resource.title}
              </h3>
              <ul className="space-y-2">
                {resource.items.slice(0, 3).map((resourceItem) => (
                  <li key={resourceItem} className="flex items-start gap-2 text-sm text-slate-500 leading-relaxed">
                    <div className="w-1 h-1 rounded-full bg-[#4FA83D] mt-2 shrink-0" />
                    {resourceItem}
                  </li>
                ))}
              </ul>
              <Link
                to={`/resources#${resource.slug}`}
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#063B72] transition-colors hover:text-[#4FA83D]"
              >
                View all {resource.items.length} items
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
