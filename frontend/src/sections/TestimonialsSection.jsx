import { motion } from "framer-motion";

const testimonials = [
  // Column 1
  {
    name: "Startups",
    role: "Early-stage compliance",
    review: "Support from early-stage compliance to strategic financial planning, reporting discipline, and growth readiness.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    column: 1,
    logo: (
      <div className="flex items-center gap-2 mb-4 font-bold text-slate-800">
        <div className="w-7 h-7 bg-indigo-50 rounded-md flex items-center justify-center border border-indigo-100 flex-shrink-0">
          <svg className="w-4 h-4 text-indigo-600" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 14h9v8l10-12h-9z" />
          </svg>
        </div>
        <span className="font-['Outfit'] font-bold text-base text-[#063B72] tracking-tight">Startups</span>
      </div>
    )
  },
  {
    name: "SMEs",
    role: "Virtual CFO and advisory",
    review: "CFO consulting for budgeting, forecasting, cash flow visibility, KPI tracking, and practical business guidance.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80",
    column: 1,
    logo: (
      <div className="flex items-center gap-2 mb-4 font-bold text-slate-800">
        <div className="w-7 h-7 bg-red-50 rounded-md flex items-center justify-center border border-red-100 flex-shrink-0">
          <svg className="w-4 h-4 text-red-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 6h16" />
            <path d="M4 12h16" />
            <path d="M4 18h16" />
          </svg>
        </div>
        <span className="font-['Outfit'] font-bold text-base text-[#063B72] tracking-tight">SMEs</span>
      </div>
    )
  },
  {
    name: "Manufacturing Units",
    role: "GST, audit, and controls",
    review: "Focused support for manufacturing businesses across GST compliance, audit readiness, internal controls, and working capital visibility.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80",
    column: 1,
    logo: (
      <div className="flex items-center gap-2 mb-4 font-bold text-slate-800">
        <div className="w-7 h-7 bg-blue-50 rounded-md flex items-center justify-center border border-blue-100 flex-shrink-0">
          <svg className="w-4 h-4 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
        <span className="font-['Outfit'] font-bold text-base text-[#063B72] tracking-tight">Manufacturing</span>
      </div>
    )
  },
  // Column 2
  {
    name: "Mid-Size Enterprises",
    role: "Expansion and capital readiness",
    review: "Integrated advisory for taxation, audit, secretarial compliance, project finance, and capital market readiness.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    column: 2,
    logo: (
      <div className="flex items-center gap-2 mb-4 font-bold text-slate-800">
        <div className="w-7 h-7 bg-emerald-50 rounded-md flex items-center justify-center border border-emerald-100 flex-shrink-0">
          <svg className="w-4 h-4 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 14.7255 3.09032 17.1962 4.85857 19" />
            <path d="M12 12H21" />
          </svg>
        </div>
        <span className="font-['Outfit'] font-bold text-base text-[#063B72] tracking-tight">Mid-Size Enterprise</span>
      </div>
    )
  },
  {
    name: "Service Sector",
    role: "Tax and compliance clarity",
    review: "Financial, legal, and business advisory for service businesses that need reliable compliance and decision-ready financial insight.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80",
    column: 2,
    logo: (
      <div className="flex items-center gap-2 mb-4 font-bold text-slate-800">
        <div className="w-7 h-7 bg-purple-50 rounded-md flex items-center justify-center border border-purple-100 flex-shrink-0">
          <svg className="w-4 h-4 text-purple-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="4" />
          </svg>
        </div>
        <span className="font-['Outfit'] font-bold text-base text-[#063B72] tracking-tight">Service Sector</span>
      </div>
    )
  },
  {
    name: "Accounts Departments",
    role: "SOP and MIS discipline",
    review: "Structured SOPs, process mapping, checklists, MIS routines, and closing discipline for stronger finance operations.",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&h=150&q=80",
    column: 2,
    logo: (
      <div className="flex items-center gap-2 mb-4 font-bold text-slate-800">
        <div className="w-7 h-7 bg-amber-50 rounded-md flex items-center justify-center border border-amber-100 flex-shrink-0">
          <svg className="w-4 h-4 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        </div>
        <span className="font-['Outfit'] font-bold text-base text-[#063B72] tracking-tight">Accounts SOP</span>
      </div>
    )
  },
  // Column 3
  {
    name: "Retail & Wholesale Trade",
    role: "GST and business advisory",
    review: "Compliance and advisory support for retail and wholesale trade businesses managing tax, GST, reporting, and growth decisions.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    column: 3,
    logo: (
      <div className="flex items-center gap-2 mb-4 font-bold text-slate-800">
        <div className="w-7 h-7 bg-slate-50 rounded-md flex items-center justify-center border border-slate-200 flex-shrink-0">
          <svg className="w-4 h-4 text-slate-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m12 3-10 5 10 5 10-5-10-5Z" />
            <path d="m2 17 10 5 10-5" />
            <path d="m2 12 10 5 10-5" />
          </svg>
        </div>
        <span className="font-['Outfit'] font-bold text-base text-[#063B72] tracking-tight">Trade</span>
      </div>
    )
  },
  {
    name: "Project Finance",
    role: "Funding and diligence",
    review: "Project reports, lender-ready projections, due diligence, and documentation support for businesses preparing for funding.",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80",
    column: 3,
    logo: (
      <div className="flex items-center gap-2 mb-4 font-bold text-slate-800">
        <div className="w-7 h-7 bg-pink-50 rounded-md flex items-center justify-center border border-pink-100 flex-shrink-0">
          <svg className="w-4 h-4 text-pink-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
            <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
          </svg>
        </div>
        <span className="font-['Outfit'] font-bold text-base text-[#063B72] tracking-tight">Project Finance</span>
      </div>
    )
  },
  {
    name: "Website Visitors",
    role: "Resources and guides",
    review: "Practical calculators, compliance calendars, templates, guides, and e-books for founders, SME owners, and finance teams.",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&h=150&q=80",
    column: 3,
    logo: (
      <div className="flex items-center gap-2 mb-4 font-bold text-slate-800">
        <div className="w-7 h-7 bg-teal-50 rounded-md flex items-center justify-center border border-teal-100 flex-shrink-0">
          <svg className="w-4 h-4 text-teal-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2a10 10 0 1 0 10 10" />
            <path d="M12 6a6 6 0 1 0 6 6" />
            <path d="M12 10a2 2 0 1 0 2 2" />
          </svg>
        </div>
        <span className="font-['Outfit'] font-bold text-base text-[#063B72] tracking-tight">Resources</span>
      </div>
    )
  }
];

function TestimonialCard({ name, role, review, logo }) {
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="testimonial-card group bg-white p-6 rounded-lg border border-slate-200 shadow-sm hover:border-[#4FA83D] hover:shadow-xl transition-all duration-500 flex flex-col justify-between">
      <div>
        {/* Company Logo Header */}
        {logo}

        {/* Review Text */}
        <p className="text-slate-600 text-[13px] md:text-sm leading-relaxed mb-6 font-['Manrope']">
          {review}
        </p>
      </div>

      {/* User Info with Verified Badge */}
      <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
        <div className="w-10 h-10 rounded-full bg-[#063B72] text-[#4FA83D] border border-slate-100 flex items-center justify-center flex-shrink-0 font-['Outfit'] text-xs font-bold">
          {initials}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="font-['Outfit'] font-semibold text-sm text-[#063B72] truncate">
              {name}
            </span>
          </div>
          <span className="text-xs text-slate-400 font-['Manrope'] block truncate">
            {role}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const col1Testimonials = testimonials.filter((t) => t.column === 1);
  const col2Testimonials = testimonials.filter((t) => t.column === 2);
  const col3Testimonials = testimonials.filter((t) => t.column === 3);

  return (
    <section id="testimonials" data-testid="testimonials-section" className="py-24 md:py-32 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          className="mb-16 text-center flex flex-col items-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-sm uppercase tracking-[0.2em] font-bold text-[#4FA83D] font-['Outfit']">
            Client Focus
          </span>
          <h2 className="font-['Outfit'] text-3xl lg:text-5xl font-semibold text-[#063B72] tracking-tight mt-3">
            Built for Growing Businesses
          </h2>
          <p className="text-slate-500 text-sm md:text-base max-w-xl mx-auto mt-4 font-['Manrope']">
            Advisory support tailored for startups, SMEs, mid-size enterprises, manufacturing, services, and retail or wholesale trade.
          </p>
        </motion.div>
      </div>

      {/* Marquee Container */}
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 mt-16 h-[720px] overflow-hidden">
        {/* Fading Mask Overlays */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-slate-50 to-transparent pointer-events-none z-10" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-50 to-transparent pointer-events-none z-10" />

        {/* Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 h-full">
          {/* Column 1 - Normal speed */}
          <div className="relative h-full overflow-hidden">
            <div className="flex flex-col gap-6 animate-marquee-up-normal hover:[animation-play-state:paused] py-4">
              {col1Testimonials.map((t, idx) => (
                <TestimonialCard key={`col1-1-${idx}`} {...t} />
              ))}
              {col1Testimonials.map((t, idx) => (
                <TestimonialCard key={`col1-2-${idx}`} {...t} />
              ))}
            </div>
          </div>

          {/* Column 2 - Slow speed (hidden on mobile, visible on tablet & desktop) */}
          <div className="relative h-full overflow-hidden hidden md:block">
            <div className="flex flex-col gap-6 animate-marquee-up-slow hover:[animation-play-state:paused] py-4">
              {col2Testimonials.map((t, idx) => (
                <TestimonialCard key={`col2-1-${idx}`} {...t} />
              ))}
              {col2Testimonials.map((t, idx) => (
                <TestimonialCard key={`col2-2-${idx}`} {...t} />
              ))}
            </div>
          </div>

          {/* Column 3 - Fast speed (hidden on mobile & tablet, visible on desktop) */}
          <div className="relative h-full overflow-hidden hidden lg:block">
            <div className="flex flex-col gap-6 animate-marquee-up-fast hover:[animation-play-state:paused] py-4">
              {col3Testimonials.map((t, idx) => (
                <TestimonialCard key={`col3-1-${idx}`} {...t} />
              ))}
              {col3Testimonials.map((t, idx) => (
                <TestimonialCard key={`col3-2-${idx}`} {...t} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
