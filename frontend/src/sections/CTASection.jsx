import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "../components/ui/button";

export default function CTASection({ onBookConsultation }) {
  return (
    <section id="contact" data-testid="cta-section" className="py-24 md:py-32 bg-[#0A1128] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <span className="text-sm uppercase tracking-[0.2em] font-bold text-[#D4AF37] font-['Outfit']">
            Get Started
          </span>
          <h2 className="font-['Outfit'] text-4xl md:text-5xl lg:text-6xl font-semibold text-white tracking-tight max-w-3xl mx-auto">
            Ready for Clearer Compliance and Growth?
          </h2>
          <p className="text-slate-400 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Discuss your taxation, audit, CFO consulting, project finance, or compliance needs with J M Solanki & Associates.
          </p>
          <Button
            data-testid="cta-book-consultation-btn"
            onClick={onBookConsultation}
            className="gold-shimmer text-[#0A1128] font-semibold rounded-full h-14 px-10 text-base hover:scale-105 transition-transform shadow-lg shadow-[#D4AF37]/30"
          >
            Book Consultation
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
