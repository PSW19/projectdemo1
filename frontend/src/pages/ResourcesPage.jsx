import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { AlertTriangle, ArrowLeft, Clock3 } from "lucide-react";
import { resourceGroups } from "@/data/siteContent";

export default function ResourcesPage() {
  return (
    <main className="bg-white pt-24">
      <section className="relative overflow-hidden bg-[#F8FBFF] py-20 md:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(10,17,40,0.08)_1px,transparent_0)] [background-size:36px_36px] opacity-50" />
        <div className="relative mx-auto max-w-7xl px-6 md:px-12">
          <Link to="/#resources" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-[#4FA83D]">
            <ArrowLeft className="h-4 w-4" />
            Back to resources
          </Link>
          <motion.div
            className="mt-10 max-w-3xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-sm font-bold uppercase tracking-[0.24em] text-[#4FA83D]">
              Resource Vault
            </span>
            <h1 className="mt-4 font-['Outfit'] text-4xl font-semibold tracking-tight text-[#063B72] md:text-6xl">
              Practical tools for sharper compliance.
            </h1>
            <p className="mt-6 text-base leading-8 text-slate-600 md:text-lg">
              Templates, calculators, calendars, guides, and e-books that turn recurring compliance work into repeatable systems.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid gap-8">
            {resourceGroups.map((group) => {
              const Icon = group.icon;

              return (
                <motion.div
                  key={group.slug}
                  id={group.slug}
                  className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm md:p-9 lg:grid-cols-[0.32fr_1fr]"
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.45 }}
                >
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#4FA83D]/10">
                      <Icon className="h-6 w-6 text-[#4FA83D]" />
                    </div>
                    <h2 className="mt-5 font-['Outfit'] text-2xl font-semibold text-[#063B72]">
                      {group.title}
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {group.description}
                    </p>
                  </div>

                  <div className="grid gap-3 md:grid-cols-2">
                    {group.items.map((item) => (
                      <div key={item.id} className="flex items-start justify-between gap-4 rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                        <div className="flex gap-3">
                          {item.status === "needs-review" ? (
                            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" aria-hidden="true" />
                          ) : (
                            <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-[#4FA83D]" aria-hidden="true" />
                          )}
                          <div>
                            <p className="text-sm leading-6 text-slate-600">{item.title}</p>
                            <p className="mt-1 text-xs text-slate-400">
                              {item.status === "needs-review" ? "Awaiting date review" : "Planned resource"}
                            </p>
                          </div>
                        </div>
                        <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
                          item.status === "needs-review"
                            ? "bg-amber-50 text-amber-700"
                            : "bg-[#4FA83D]/10 text-[#377B2E]"
                        }`}>
                          {item.status === "needs-review" ? "Review" : "Coming soon"}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
