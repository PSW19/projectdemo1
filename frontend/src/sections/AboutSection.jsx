import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import founderPortrait from "@/components/Founder.png";
import { aboutContent, expertiseAreas, valuePropositions } from "@/data/siteContent";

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
                Supporting Finance, Compliance &amp; Business Decisions.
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
            </div>

            <div className="relative z-10 mt-6 w-full">
              <p className="font-['Outfit'] text-sm font-bold uppercase tracking-[0.2em] text-[#4FA83D]">
                Areas of Professional Experience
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
          className="mt-10 grid overflow-hidden rounded-lg border border-[#0B5FA5]/10 bg-white shadow-2xl shadow-[#063B72]/10 lg:mt-12 lg:grid-cols-[0.42fr_1fr]"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
        >
          <div className="relative min-h-[460px] bg-[#063B72] sm:min-h-[540px] lg:min-h-full">
            <img
              src={founderPortrait}
              alt="CA Jugal Solanki"
              className="absolute inset-0 h-full w-full object-cover object-top"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#063B72]/95 via-[#063B72]/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <p className="font-['Outfit'] text-xs font-bold uppercase tracking-[0.28em] text-[#9BE084]">
                About the Founder
              </p>
              <h3 className="mt-3 font-['Outfit'] text-3xl font-bold leading-tight text-white sm:text-4xl">
                {aboutContent.founder.name}
              </h3>
              <p className="mt-3 max-w-sm text-sm font-semibold leading-6 text-white/90 drop-shadow-sm">
                Fellow Member of ICAI with 10+ years of finance, taxation,
                compliance and advisory experience.
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden p-6 sm:p-8 lg:p-10 xl:p-12">
            <div className="absolute right-0 top-0 h-28 w-28 border-b border-l border-[#4FA83D]/20" />
            <div className="absolute right-8 top-8 h-20 w-20 bg-[radial-gradient(circle_at_2px_2px,rgba(79,168,61,0.35)_1.5px,transparent_0)] [background-size:14px_14px]" />

            <p className="font-['Outfit'] text-sm font-bold uppercase tracking-[0.22em] text-[#4FA83D]">
              Founder Profile
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                { num: "10+", label: "Years" },
                { num: "100+", label: "Businesses" },
                { num: "10+", label: "Industries" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-[#0B5FA5]/10 bg-[#F8FBFF] px-4 py-4"
                >
                  <p className="font-['Outfit'] text-2xl font-bold text-[#063B72]">{stat.num}</p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 border-l-2 border-[#4FA83D]/45 pl-5">
              <div className="max-w-4xl space-y-4 text-sm leading-7 text-[#526073] sm:text-base sm:leading-8">
                {aboutContent.founder.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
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
