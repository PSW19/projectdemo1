import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";

const accordionData = [
  {
    slug: "cfo-consulting",
    title: "CFO CONSULTING SERVICES",
    shortTitle: "VIRTUAL CFO",
    description: "Strategic financial guidance for startups, SMEs, manufacturing units, and retail or wholesale businesses that need sharper planning, reporting, and growth visibility.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop",
  },
  {
    slug: "audit-services",
    title: "AUDIT & ASSURANCE SERVICES",
    shortTitle: "AUDIT",
    description: "Audit support delivered with technical precision, regulatory discipline, and a practical view of internal controls and stakeholder confidence.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2111&auto=format&fit=crop",
  },
  {
    slug: "gst-indirect-tax",
    title: "DIRECT & INDIRECT TAX",
    shortTitle: "TAX & GST",
    description: "Direct tax and GST advisory that helps businesses manage filings, reconciliations, planning, assessments, and compliance with confidence.",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop",
  },
  {
    slug: "secretarial-compliance",
    title: "SECRETARIAL & CORPORATE COMPLIANCE",
    shortTitle: "CORPORATE COMPLIANCE",
    description: "Company law, ROC, and secretarial compliance support for businesses that want disciplined governance without losing operational momentum.",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32b7?q=80&w=1932&auto=format&fit=crop",
  },
  {
    slug: "project-finance",
    title: "PROJECT FINANCE & DUE DILIGENCE",
    shortTitle: "FINANCE & DILIGENCE",
    description: "Project finance, SOP design, and due diligence support for growing businesses preparing for funding, expansion, and capital market readiness.",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2071&auto=format&fit=crop",
  }
];

const NetworkingAccordion = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  return (
    <section className="w-full h-[700px] md:h-[600px] flex flex-col md:flex-row overflow-hidden bg-black font-sans">
      {accordionData.map((item, index) => {
        const isActive = activeIndex === index;
        return (
          <div
            key={index}
            className={`group relative transition-[flex-grow] duration-700 ease-in-out cursor-pointer overflow-hidden border-b md:border-b-0 md:border-r border-gray-800 last:border-b-0 last:border-r-0 basis-[80px] md:basis-[120px] shrink-0 ${
              isActive ? 'grow' : 'grow-0'
            }`}
            onMouseEnter={() => setActiveIndex(index)}
            onClick={() => navigate(`/services/${item.slug}`)}
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-in-out pointer-events-none"
              style={{
                backgroundImage: `url(${item.image})`,
                transform: isActive ? 'scale(1.05)' : 'scale(1)',
              }}
            >
              <div className="absolute inset-0 bg-black/40 transition-opacity duration-700 group-hover:bg-black/20" />
              {/* Gradient overlay for better text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent md:via-black/20" />
            </div>

            {/* Content Container */}
            <div className="absolute inset-0 text-white pointer-events-none">
              {/* Expanded Content */}
              <div
                className={`absolute inset-0 p-6 md:p-10 flex flex-col justify-end transition-all duration-500 delay-200 ${
                  isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
                }`}
              >
                <div className="max-w-3xl">
                  <h2 className="text-xl md:text-4xl font-light mb-2 md:mb-4 tracking-wider uppercase drop-shadow-lg" style={{ fontFamily: 'Times New Roman, serif' }}>
                    {item.title}
                  </h2>
                  <p className="text-xs md:text-base font-light tracking-wide leading-relaxed text-gray-200 drop-shadow-md">
                    {item.description}
                  </p>
                  <p className="mt-4 text-[10px] md:text-xs font-bold tracking-[0.24em] uppercase text-[#D4AF37]">
                    Click to open full service dossier
                  </p>
                </div>
              </div>

              {/* Collapsed Title */}
              <div
                className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
                  isActive ? 'opacity-0' : 'opacity-100'
                }`}
              >
                {/* Mobile: Horizontal Text */}
                <h3 className="md:hidden text-sm font-bold tracking-[0.2em] uppercase text-white/90 drop-shadow-md">
                  + {item.shortTitle}
                </h3>
                {/* Desktop: Vertical Text */}
                <h3 
                  className="hidden md:block text-sm font-bold tracking-[0.2em] whitespace-nowrap uppercase text-white/90 drop-shadow-md"
                  style={{ transform: 'rotate(-90deg)' }}
                >
                  + {item.shortTitle}
                </h3>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default NetworkingAccordion;
