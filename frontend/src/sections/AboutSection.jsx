import { motion } from "framer-motion";
import { ArrowRight, BarChart3, CheckCircle2, ShieldCheck, Target, Users } from "lucide-react";
import { aboutContent, expertiseAreas, valuePropositions } from "@/data/siteContent";

const differentiators = [
  {
    icon: ShieldCheck,
    title: "ICAI Fellow Member",
    detail: "CA Jugal Solanki qualified in 2015",
  },
  {
    icon: Users,
    title: "Client-First Approach",
    detail: "Compliance to growth advisory",
  },
  {
    icon: BarChart3,
    title: "Sector Expertise",
    detail: "Manufacturing, services & trade",
  },
  {
    icon: Target,
    title: "Capital Readiness",
    detail: "Guidance for expansion milestones",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative overflow-hidden bg-[#F8FBFF] py-12 md:py-14 lg:py-16"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(10,17,40,0.08)_1px,transparent_0)] [background-size:36px_36px] opacity-40" />
      <div className="absolute left-0 bottom-24 hidden h-52 w-28 rounded-r-full border border-l-0 border-[#4FA83D]/35 md:block" />
      <div className="absolute left-7 bottom-24 hidden h-28 w-28 bg-[radial-gradient(circle_at_2px_2px,rgba(10,17,40,0.12)_1.5px,transparent_0)] [background-size:18px_18px] md:block" />
      <div className="absolute right-12 top-12 hidden h-40 w-28 bg-[radial-gradient(circle_at_2px_2px,rgba(79,168,61,0.7)_1.5px,transparent_0)] [background-size:16px_16px] lg:block" />

      <div className="relative mx-auto max-w-[1420px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 xl:gap-14">
          <motion.div
            className="relative pl-6 sm:pl-12 lg:pl-16"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute left-0 top-0 h-48 w-px bg-[#8D96A6]/60 sm:h-60" />
            <p className="absolute -left-3 top-72 hidden -translate-x-1/2 -rotate-90 text-sm font-semibold tracking-wide text-[#8D96A6] sm:block lg:top-80">
              Clarity today. Growth tomorrow.
            </p>

            <div className="mb-8 flex items-center gap-6">
              <span className="font-['Outfit'] text-sm font-bold uppercase tracking-[0.34em] text-[#4FA83D]">
                About Us
              </span>
              <span className="h-px w-14 bg-[#4FA83D]" />
            </div>

            <h2 className="max-w-[640px] font-['Outfit'] text-[2.45rem] font-bold leading-[1.12] tracking-normal text-[#063B72] sm:text-[3.5rem] lg:text-[3.95rem]">
              Financial, Legal
              <br />
              & Business
              <br />
              <span className="text-[#4FA83D]">Advisory Partner.</span>
            </h2>

            <div className="mt-8 max-w-[610px] space-y-6 text-base font-medium leading-7 text-[#526073] sm:text-[1.02rem]">
              {aboutContent.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 inline-flex min-w-[330px] max-w-full items-center gap-4 border-b border-[#4FA83D]/70 pb-4 pr-6">
              <ArrowRight className="h-6 w-6 shrink-0 text-[#4FA83D]" strokeWidth={2.4} />
              <span className="font-['Outfit'] text-base font-bold text-[#172238]">
                Your financial partner for every milestone.
              </span>
            </div>

          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="relative min-h-[620px] lg:min-h-[680px]">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85"
                alt="Modern office architecture"
                className="about-image absolute right-0 top-0 h-full w-full object-cover grayscale transition-[filter,transform] duration-1000"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#F8FBFF]/10 to-[#063B72]/15 lg:hidden" />

              <div className="relative z-10 w-full bg-[#052F5F]/95 px-7 py-8 shadow-2xl backdrop-blur-sm sm:px-9 sm:py-9 lg:absolute lg:left-0 lg:top-0 lg:w-[64%] lg:px-10 lg:py-10 xl:w-[62%]">
                <div className="absolute left-4 top-4 h-9 w-9 border-l-2 border-t-2 border-[#4FA83D]" />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.09),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.07),transparent_45%)] opacity-70" />

                <div className="relative">
                  <div className="mb-7">
                    <span className="font-['Outfit'] text-xs font-bold uppercase tracking-[0.3em] text-white/85 sm:text-sm">
                      What Sets Us Apart
                    </span>
                    <span className="mt-5 block h-px w-16 bg-[#4FA83D]" />
                  </div>

                  <div>
                    {differentiators.map((item, index) => {
                      const Icon = item.icon;

                      return (
                        <motion.div
                          key={item.title}
                          whileHover={{ x: 6 }}
                          className={`grid grid-cols-[60px_1fr] items-center gap-5 py-4 sm:grid-cols-[68px_1fr] sm:gap-6 ${
                            index === 0 ? "pt-0" : "border-t border-white/15"
                          }`}
                        >
                          <div className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-white/8 sm:h-[68px] sm:w-[68px]">
                            <Icon className="h-7 w-7 text-[#4FA83D]" strokeWidth={1.8} />
                          </div>
                        <div className="min-w-0">
                          <h3 className="font-['Outfit'] text-lg font-bold tracking-normal text-white sm:text-xl">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm font-medium leading-6 text-white/72 sm:text-base">
                            {item.detail}
                          </p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-6 w-full">
              <p className="font-['Outfit'] text-sm font-bold uppercase tracking-[0.2em] text-[#4FA83D]">
                Areas of Core Expertise
              </p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-[1fr_0.9fr]">
                {expertiseAreas.map((expertise) => (
                  <span
                    key={expertise}
                    className="flex min-h-11 items-center rounded-full border border-[#4FA83D]/30 bg-white/70 px-4 py-2 text-xs font-semibold leading-5 text-[#455064]"
                  >
                    {expertise}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="mt-10 grid gap-7 border-y border-[#0B5FA5]/10 bg-white/70 px-6 py-8 backdrop-blur-sm md:grid-cols-[0.34fr_1fr] md:px-10 md:py-10 lg:mt-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <p className="font-['Outfit'] text-sm font-bold uppercase tracking-[0.22em] text-[#4FA83D]">
              About the Founder
            </p>
            <h3 className="mt-3 font-['Outfit'] text-3xl font-bold text-[#063B72]">
              {aboutContent.founder.name}
            </h3>
          </div>
          <div className="space-y-4 text-sm leading-7 text-[#526073] sm:text-base">
            {aboutContent.founder.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="mt-10 lg:mt-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <ValuePropositionRows items={valuePropositions} />
        </motion.div>

      </div>
    </section>
  );
}

function ValuePropositionRows({ items }) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      <div className="hidden grid-cols-2 bg-[#063B72] px-5 py-4 text-white sm:grid md:px-8">
        <h3 className="font-['Outfit'] text-base font-bold md:text-lg">Our Strengths</h3>
        <h3 className="font-['Outfit'] text-base font-bold md:text-lg">What We Deliver</h3>
      </div>
      <div>
        {items.map((item, index) => (
          <div
            key={item.id}
            className={`grid grid-cols-1 gap-3 px-5 py-5 sm:grid-cols-2 md:px-8 ${
              index > 0 ? "border-t border-slate-200" : ""
            }`}
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#4FA83D]" />
              <div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 sm:hidden">Our Strength</p>
                <p className="text-sm leading-6 text-[#063B72]">{item.strength}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#4FA83D]" />
              <div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 sm:hidden">What We Deliver</p>
                <p className="text-sm leading-6 text-slate-600">{item.deliverable}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
