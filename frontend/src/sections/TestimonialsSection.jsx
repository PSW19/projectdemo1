import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Patel",
    role: "CEO, TechVista Solutions",
    review: "Jugal Solanki transformed our financial operations. Their Virtual CFO service gave us the strategic clarity we needed to scale from a 10-person startup to 100+ employees.",
    stars: 5,
  },
  {
    name: "Priya Sharma",
    role: "Founder, Urban Retail Co.",
    review: "The tax planning strategies alone saved us over 30% in our annual tax outgo. Their team is proactive, thorough, and always accessible when we need guidance.",
    stars: 5,
  },
  {
    name: "Amit Desai",
    role: "Director, Skyline Developers",
    review: "Exceptional compliance management and financial advisory. They helped us navigate complex real estate regulations with ease and confidence.",
    stars: 5,
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function TestimonialsSection() {
  return (
    <section id="testimonials" data-testid="testimonials-section" className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-sm uppercase tracking-[0.2em] font-bold text-[#D4AF37] font-['Outfit']">
            Testimonials
          </span>
          <h2 className="font-['Outfit'] text-3xl lg:text-5xl font-medium text-[#0A1128] tracking-tight mt-3">
            What Our Clients Say
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={item}
              className="group relative bg-white p-8 md:p-10 border border-slate-200 rounded-md hover:border-[#D4AF37] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60"
              data-testid={`testimonial-${t.name.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {/* Quote mark */}
              <Quote className="w-10 h-10 text-[#D4AF37]/20 mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>

              <p className="text-slate-600 text-sm leading-relaxed mb-6">"{t.review}"</p>

              <div className="border-t border-slate-100 pt-4">
                <p className="font-['Outfit'] text-sm font-semibold text-[#0A1128]">{t.name}</p>
                <p className="text-xs text-slate-400 mt-1">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
