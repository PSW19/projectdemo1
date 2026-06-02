import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, Search } from "lucide-react";
import { blogCategories } from "@/data/siteContent";

const allTopics = blogCategories.flatMap((categoryGroup) =>
  categoryGroup.topics.map((topic, topicIndex) => ({
    ...topic,
    groupSlug: categoryGroup.slug,
    groupTitle: categoryGroup.title,
    number: topicIndex + 1,
  }))
);

export default function InsightsPage() {
  const location = useLocation();
  const initialCategory = new URLSearchParams(location.search).get("category") || "all";
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [query, setQuery] = useState("");

  const filteredTopics = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return allTopics.filter((topic) => {
      const matchesCategory = activeCategory === "all" || topic.groupSlug === activeCategory;
      const searchable = `${topic.title} ${topic.category} ${topic.audience} ${topic.groupTitle}`.toLowerCase();
      const matchesQuery = !normalizedQuery || searchable.includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <main className="bg-white pt-24">
      <section className="relative overflow-hidden bg-[#0A1128] py-20 md:py-28">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.18)_1px,transparent_0)] [background-size:32px_32px] opacity-20" />
        <div className="relative mx-auto max-w-7xl px-6 md:px-12">
          <Link to="/#insights" className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-[#D4AF37]">
            <ArrowLeft className="h-4 w-4" />
            Back to insights
          </Link>
          <motion.div
            className="mt-10 max-w-4xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#D4AF37]">
              Content Calendar
            </span>
            <h1 className="mt-4 font-['Outfit'] text-4xl font-semibold tracking-tight text-white md:text-6xl">
              40 curated blog topics for trust, traffic, and authority.
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">
              A practical publishing map for SME owners, startup founders, manufacturing companies, finance teams, and fellow CA firms.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="rounded-3xl border border-slate-200 bg-[#FAF9F6] p-5 md:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full lg:max-w-sm">
                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search topics, category, audience..."
                  className="h-12 w-full rounded-full border border-slate-200 bg-white pl-11 pr-4 text-sm outline-none transition-colors focus:border-[#D4AF37]"
                />
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1">
                <FilterButton active={activeCategory === "all"} onClick={() => setActiveCategory("all")}>
                  All
                </FilterButton>
                {blogCategories.map((categoryGroup) => (
                  <FilterButton
                    key={categoryGroup.slug}
                    active={activeCategory === categoryGroup.slug}
                    onClick={() => setActiveCategory(categoryGroup.slug)}
                  >
                    {categoryGroup.title.replace(" Blogs", "")}
                  </FilterButton>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {filteredTopics.map((topic, topicIndex) => (
              <motion.article
                key={`${topic.groupSlug}-${topic.title}`}
                className="group rounded-3xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#D4AF37] hover:shadow-xl hover:shadow-slate-200/60"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.35, delay: Math.min(topicIndex * 0.02, 0.12) }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#D4AF37]/10 text-sm font-bold text-[#C79D32]">
                    {topicIndex + 1}
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-2">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                        {topic.category}
                      </span>
                      <span className="rounded-full bg-[#D4AF37]/10 px-3 py-1 text-xs font-semibold text-[#9A7622]">
                        {topic.audience}
                      </span>
                    </div>
                    <h2 className="mt-4 font-['Outfit'] text-xl font-semibold leading-snug text-[#0A1128]">
                      {topic.title}
                    </h2>
                    <p className="mt-3 flex items-center gap-2 text-sm text-slate-400">
                      <BookOpen className="h-4 w-4" />
                      {topic.groupTitle}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredTopics.length === 0 && (
            <div className="mt-12 rounded-3xl border border-dashed border-slate-300 p-10 text-center">
              <p className="font-['Outfit'] text-xl font-semibold text-[#0A1128]">No matching topics found.</p>
              <p className="mt-2 text-sm text-slate-500">Try a different category or search term.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

function FilterButton({ active, children, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
        active
          ? "bg-[#0A1128] text-white"
          : "bg-white text-slate-500 hover:bg-[#D4AF37]/10 hover:text-[#0A1128]"
      }`}
    >
      {children}
    </button>
  );
}
