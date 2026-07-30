import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "../components/ui/button";

export default function CTASection({ onBookConsultation }) {
  return (
    <section id="contact" data-testid="cta-section" className="py-24 md:py-32 bg-[#063B72] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.16)_1px,transparent_0)] [background-size:36px_36px] opacity-20" />
      <motion.div
        className="absolute -right-16 top-16 h-56 w-56 rounded-full border border-white/15"
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute left-7 top-4 h-3 w-3 rounded-full bg-white/35" />
      </motion.div>
      <motion.div
        className="absolute right-28 top-40 h-10 w-10 rounded-full bg-[#4FA83D]"
        animate={{ scale: [1, 1.18, 1], y: [0, -8, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute bottom-12 left-12 hidden h-24 w-24 bg-[radial-gradient(circle_at_3px_3px,#4FA83D_2.5px,transparent_3px)] [background-size:24px_24px] md:block" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <span className="text-sm uppercase tracking-[0.2em] font-bold text-[#4FA83D] font-['Outfit']">
            Get Started
          </span>
          <h2 className="font-['Outfit'] text-4xl md:text-5xl lg:text-6xl font-semibold text-white tracking-tight max-w-3xl mx-auto">
            Ready for Clearer Compliance and Growth?
          </h2>
          <p className="text-blue-100/75 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Discuss your taxation, audit, CFO consulting, project finance, or compliance needs with J M Solanki & Associates.
          </p>
          <Button
            data-testid="cta-book-consultation-btn"
            onClick={onBookConsultation}
            className="button-shine bg-white text-[#0B5FA5] hover:bg-[#F8FBFF] font-semibold rounded-full h-14 px-10 text-base hover:scale-105 transition-transform shadow-lg shadow-black/15 hover:shadow-2xl"
          >
            Book Consultation
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
