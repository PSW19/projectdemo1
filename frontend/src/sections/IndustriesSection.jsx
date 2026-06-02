import Marquee from "react-fast-marquee";
import { Building2, ShoppingCart, Factory, Monitor, Landmark, Rocket } from "lucide-react";

const industries = [
  { icon: Rocket, label: "Startups" },
  { icon: Building2, label: "SMEs" },
  { icon: Landmark, label: "Real Estate" },
  { icon: ShoppingCart, label: "E-Commerce" },
  { icon: Factory, label: "Manufacturing" },
  { icon: Monitor, label: "IT & SaaS" },
];

export default function IndustriesSection() {
  return (
    <section id="industries" data-testid="industries-section" className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12">
        <span className="text-sm uppercase tracking-[0.2em] font-bold text-[#D4AF37] font-['Outfit']">
          Industries
        </span>
        <h2 className="font-['Outfit'] text-3xl lg:text-5xl font-medium text-[#0A1128] tracking-tight mt-3">
          Industries We Serve
        </h2>
      </div>

      <div className="marquee-container">
        <Marquee speed={40} gradient={false} pauseOnHover>
          {[...industries, ...industries].map((ind, i) => (
            <div
              key={`${ind.label}-${i}`}
              className="flex items-center gap-4 mx-8 md:mx-12 group"
              data-testid={i < industries.length ? `industry-${ind.label.toLowerCase().replace(/\s+/g, "-")}` : undefined}
            >
              <ind.icon className="w-8 h-8 text-[#D4AF37] group-hover:scale-110 transition-transform" />
              <span className="font-['Outfit'] text-2xl md:text-4xl font-semibold text-[#0A1128]/15 group-hover:text-[#0A1128] transition-colors whitespace-nowrap">
                {ind.label}
              </span>
            </div>
          ))}
        </Marquee>
      </div>

      {/* Alternate: Icon cards below marquee */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {industries.map((ind) => (
            <div
              key={ind.label}
              className="flex flex-col items-center gap-3 p-6 border border-slate-200 rounded-md hover:border-[#D4AF37] transition-colors group"
            >
              <ind.icon className="w-7 h-7 text-slate-400 group-hover:text-[#D4AF37] transition-colors" />
              <span className="font-['Outfit'] text-sm font-medium text-[#0A1128]">{ind.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
