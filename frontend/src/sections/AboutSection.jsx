import { motion } from "framer-motion";
import { ArrowRight, BarChart3, ShieldCheck, Target, Users } from "lucide-react";
import { expertiseAreas } from "@/data/siteContent";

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

const stats = [
  { value: "2024", label: "Firm Established" },
  { value: "2015", label: "CA Qualified" },
  { value: "10+", label: "Years Experience" },
  { value: "3", label: "CA Firms Co-Founded" },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative overflow-hidden bg-[#FDFBF7] py-12 md:py-14 lg:py-16"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(10,17,40,0.08)_1px,transparent_0)] [background-size:36px_36px] opacity-40" />
      <div className="absolute left-0 bottom-24 hidden h-52 w-28 rounded-r-full border border-l-0 border-[#D4AF37]/35 md:block" />
      <div className="absolute left-7 bottom-24 hidden h-28 w-28 bg-[radial-gradient(circle_at_2px_2px,rgba(10,17,40,0.12)_1.5px,transparent_0)] [background-size:18px_18px] md:block" />
      <div className="absolute right-12 top-12 hidden h-40 w-28 bg-[radial-gradient(circle_at_2px_2px,rgba(212,175,55,0.7)_1.5px,transparent_0)] [background-size:16px_16px] lg:block" />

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
              <span className="font-['Outfit'] text-sm font-bold uppercase tracking-[0.34em] text-[#C79D32]">
                About Us
              </span>
              <span className="h-px w-14 bg-[#C79D32]" />
            </div>

            <h2 className="max-w-[640px] font-['Playfair_Display'] text-[2.45rem] font-bold leading-[1.12] tracking-normal text-[#0A1128] sm:text-[3.5rem] lg:text-[3.95rem]">
              Financial, Legal
              <br />
              & Business
              <br />
              <span className="text-[#C79D32]">Advisory Partner.</span>
            </h2>

            <div className="mt-8 max-w-[610px] space-y-6 text-base font-medium leading-7 text-[#526073] sm:text-[1.02rem]">
              <p>
                J M Solanki & Associates is a professionally managed Chartered
                Accountancy firm offering comprehensive financial, legal, and business
                advisory services to startups, SMEs, and mid-size enterprises.
              </p>
              <p>
                Founded in 2024 and led by CA Jugal Solanki, the firm brings over a
                decade of hands-on expertise in financial consulting, taxation, audit,
                secretarial compliance, and business advisory.
              </p>
              <p>
                Prior to founding the firm, Jugal co-founded three CA partnership
                firms, gaining deep insight into client advisory, multi-partner
                engagements, and Indian taxation and regulatory frameworks.
              </p>
            </div>

            <div className="mt-8 inline-flex min-w-[330px] max-w-full items-center gap-4 border-b border-[#D4AF37]/70 pb-4 pr-6">
              <ArrowRight className="h-6 w-6 shrink-0 text-[#C79D32]" strokeWidth={2.4} />
              <span className="font-['Outfit'] text-base font-bold text-[#172238]">
                Your financial partner for every milestone.
              </span>
            </div>

            <div className="mt-8 max-w-[680px]">
              <p className="font-['Outfit'] text-sm font-bold uppercase tracking-[0.2em] text-[#C79D32]">
                Areas of Core Expertise
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {expertiseAreas.map((expertise) => (
                  <span
                    key={expertise}
                    className="rounded-full border border-[#D4AF37]/30 bg-white/70 px-4 py-2 text-xs font-semibold text-[#455064]"
                  >
                    {expertise}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="relative min-h-[500px] lg:min-h-[620px]"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85"
              alt="Modern office architecture"
              className="absolute right-0 top-0 h-full w-full object-cover grayscale"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FDFBF7]/10 to-[#0A1128]/15 lg:hidden" />

            <div className="relative z-10 w-full bg-[#071326]/95 px-7 py-8 shadow-2xl backdrop-blur-sm sm:px-9 sm:py-9 lg:absolute lg:left-0 lg:top-0 lg:h-[88%] lg:w-[64%] lg:px-10 lg:py-10 xl:h-[86%] xl:w-[62%]">
              <div className="absolute left-4 top-4 h-9 w-9 border-l-2 border-t-2 border-[#C79D32]" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.09),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.07),transparent_45%)] opacity-70" />

              <div className="relative">
                <div className="mb-7">
                  <span className="font-['Outfit'] text-xs font-bold uppercase tracking-[0.3em] text-white/85 sm:text-sm">
                    What Sets Us Apart
                  </span>
                  <span className="mt-5 block h-px w-16 bg-[#C79D32]" />
                </div>

                <div>
                  {differentiators.map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className={`grid grid-cols-[60px_1fr] items-center gap-5 py-4 sm:grid-cols-[68px_1fr] sm:gap-6 ${
                          index === 0 ? "pt-0" : "border-t border-white/15"
                        }`}
                      >
                        <div className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-white/8 sm:h-[68px] sm:w-[68px]">
                          <Icon className="h-7 w-7 text-[#D4AF37]" strokeWidth={1.8} />
                        </div>
                        <div>
                          <h3 className="font-['Outfit'] text-lg font-bold tracking-normal text-white sm:text-xl">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm font-medium text-white/72 sm:text-base">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="mt-10 grid gap-8 px-2 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:px-24"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`text-center ${
                index > 0 ? "lg:border-l lg:border-[#AEB6C2]" : ""
              }`}
            >
              <div className="font-['Playfair_Display'] text-4xl font-bold leading-none text-[#C79D32] sm:text-5xl">
                {stat.value}
              </div>
              <div className="mt-3 font-['Outfit'] text-base font-semibold text-[#455064]">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
