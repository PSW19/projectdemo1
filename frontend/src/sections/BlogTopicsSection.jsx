import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { blogCategories } from "@/data/siteContent";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const card = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function BlogTopicsSection() {
  return (
    <section id="insights" data-testid="blog-topics-section" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-sm uppercase tracking-[0.2em] font-bold text-[#4FA83D] font-['Outfit']">
            Insights
          </span>
          <h2 className="font-['Outfit'] text-3xl lg:text-5xl font-medium text-[#063B72] tracking-tight mt-3">
            Blog Strategy & Content Topics
          </h2>
          <p className="text-slate-500 mt-4 max-w-2xl text-base leading-relaxed">
            Curated topic categories for SME owners, startup founders, manufacturing companies, and fellow CA firms.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {blogCategories.map((category) => {
            const visibleTopics = category.topics.filter((topic) => topic.status !== "blocked");

            return (
              <motion.div
                key={category.title}
                variants={card}
                className="group relative bg-white p-8 md:p-10 border border-slate-200 rounded-md hover:border-[#4FA83D] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60"
                data-testid={`blog-category-${category.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              >
                <category.icon className="w-8 h-8 text-[#4FA83D] mb-5 group-hover:scale-110 transition-transform" />
                <h3 className="font-['Outfit'] text-xl font-semibold text-[#063B72] mb-4">
                  {category.title}
                </h3>
                <ul className="space-y-2">
                  {visibleTopics.map((topic) => (
                    <li key={topic.title} className="flex items-start gap-2 text-sm text-slate-500 leading-relaxed">
                      <div className="w-1 h-1 rounded-full bg-[#4FA83D] mt-2 shrink-0" />
                      {topic.title}
                    </li>
                  )).slice(0, 3)}
                </ul>
                <Link
                  to={`/insights?category=${category.slug}`}
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#063B72] transition-colors hover:text-[#4FA83D]"
                >
                  View {visibleTopics.length} topics
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
