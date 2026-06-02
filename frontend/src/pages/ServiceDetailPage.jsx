import { Link, Navigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { services } from "@/data/siteContent";
import { Button } from "@/components/ui/button";

export default function ServiceDetailPage({ onBookConsultation }) {
  const { slug } = useParams();
  const service = services.find((serviceItem) => serviceItem.slug === slug);

  if (!service) {
    return <Navigate to="/" replace />;
  }

  const Icon = service.icon;
  const relatedServices = services
    .filter((serviceItem) => serviceItem.slug !== service.slug)
    .slice(0, 3);

  return (
    <main className="bg-white pt-24">
      <section className="relative overflow-hidden bg-[#0A1128] py-20 md:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(212,175,55,0.28)_1px,transparent_0)] [background-size:30px_30px] opacity-30" />
        <div className="absolute -right-24 top-12 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-6 md:px-12">
          <Link
            to="/#services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition-colors hover:text-[#D4AF37]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to services
          </Link>

          <motion.div
            className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.45fr] lg:items-end"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                <Icon className="h-5 w-5 text-[#D4AF37]" />
                <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#D4AF37]">
                  {service.eyebrow}
                </span>
              </div>
              <h1 className="font-['Outfit'] text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
                {service.title}
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">
                {service.description}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                Outcomes
              </p>
              <div className="mt-5 space-y-3">
                {service.outcomes.map((outcome) => (
                  <div key={outcome} className="flex items-center gap-3 text-sm font-medium text-white">
                    <CheckCircle2 className="h-4 w-4 text-[#D4AF37]" />
                    {outcome}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:px-12 lg:grid-cols-[0.34fr_1fr]">
          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="rounded-3xl border border-slate-200 bg-[#FAF9F6] p-7">
              <Sparkles className="h-7 w-7 text-[#D4AF37]" />
              <h2 className="mt-5 font-['Outfit'] text-2xl font-semibold text-[#0A1128]">
                Where this helps
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                {service.idealFor || "Growing businesses that need technical precision, regulatory discipline, and practical advisory support."}
              </p>
              <Button
                onClick={onBookConsultation}
                className="mt-6 w-full rounded-full bg-[#0A1128] text-white hover:bg-[#0A1128]/90"
              >
                Discuss this service
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </aside>

          <div>
            {service.sections ? (
              <div className="space-y-8">
                {service.sections.map((section) => (
                  <ServiceSectionBlock key={section.title} section={section} />
                ))}
              </div>
            ) : (
              <ServiceList title="Services Include" items={service.services} />
            )}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                Explore More
              </span>
              <h2 className="mt-3 font-['Outfit'] text-3xl font-semibold text-[#0A1128] md:text-4xl">
                Related advisory areas
              </h2>
            </div>
            <Link to="/#services" className="text-sm font-semibold text-[#0A1128] hover:text-[#D4AF37]">
              View all services
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {relatedServices.map((relatedService) => {
              const RelatedIcon = relatedService.icon;

              return (
                <Link
                  key={relatedService.slug}
                  to={`/services/${relatedService.slug}`}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#D4AF37] hover:shadow-xl hover:shadow-slate-200/70"
                >
                  <RelatedIcon className="h-7 w-7 text-[#D4AF37]" />
                  <h3 className="mt-5 font-['Outfit'] text-lg font-semibold text-[#0A1128]">
                    {relatedService.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {relatedService.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#0A1128] group-hover:text-[#D4AF37]">
                    Open page <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

function ServiceSectionBlock({ section }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm md:p-9">
      <h2 className="font-['Outfit'] text-2xl font-semibold text-[#0A1128]">
        {section.title}
      </h2>
      <p className="mt-3 text-sm leading-7 text-slate-500">
        {section.description}
      </p>
      <ServiceList title="Services Include" items={section.items} compact />
    </div>
  );
}

function ServiceList({ title, items, compact = false }) {
  return (
    <div className={compact ? "mt-7" : ""}>
      <h2 className="font-['Outfit'] text-2xl font-semibold text-[#0A1128]">
        {title}
      </h2>
      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {items.map((serviceItem) => (
          <div key={serviceItem} className="group flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-[#D4AF37]">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
            <p className="text-sm leading-6 text-slate-600">{serviceItem}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
