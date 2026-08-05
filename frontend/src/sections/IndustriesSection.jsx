import Marquee from "react-fast-marquee";
import { industries } from "@/data/siteContent";

export default function IndustriesSection() {
  return (
    <section id="industries" data-testid="industries-section" className="py-20 md:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12">
        <span className="text-sm uppercase tracking-[0.2em] font-bold text-[#4FA83D] font-['Outfit']">
          Industries
        </span>
        <h2 className="font-['Outfit'] text-3xl lg:text-5xl font-medium text-[#063B72] tracking-tight mt-3">
          Industries We Serve
        </h2>
      </div>

      <div className="border-y border-[#0B5FA5]/10 bg-[#F8FBFF] py-6">
        <Marquee speed={44} gradient={false} pauseOnHover>
          {[...industries, ...industries, ...industries].map((industry, i) => (
            <div
              key={`${industry}-${i}`}
              className="mx-8 flex items-center gap-8 md:mx-12"
              data-testid={i < industries.length ? `industry-${industry.toLowerCase().replace(/\s+/g, "-")}` : undefined}
            >
              <span className="h-2 w-2 rounded-full bg-[#4FA83D]" aria-hidden="true" />
              <span className="whitespace-nowrap font-['Outfit'] text-2xl font-semibold tracking-normal text-[#063B72] md:text-4xl">
                {industry}
              </span>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
