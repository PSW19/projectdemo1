import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { firmInfo, services as serviceOptions } from "@/data/siteContent";

const services = [
  ...serviceOptions.map((service) => service.title),
  "Other",
];

export default function ConsultationForm({ open, onClose }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const buildMailtoHref = () => {
    const subject = `Consultation request: ${form.service || "General"}`;
    const lines = [
      "Hi,",
      "",
      "I'd like to book a consultation with J M Solanki & Associates.",
      "",
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service}`,
      `Message: ${form.message || "-"}`,
      "",
      "Thanks!",
    ];

    const params = new URLSearchParams({
      subject,
      body: lines.join("\n"),
    });

    return `mailto:${firmInfo.email}?${params.toString()}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.service) {
      setError("Please fill in all required fields.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      // Frontend-only: open the user's email client with a prefilled message.
      window.location.href = buildMailtoHref();
      setSuccess(true);
      setForm({ name: "", email: "", phone: "", service: "", message: "" });
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setSuccess(false);
    setError("");
    onClose();
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-center justify-center p-4"
        data-testid="consultation-form-overlay"
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose} />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative bg-white rounded-lg w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto"
          data-testid="consultation-form-modal"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-100">
            <div>
              <h3 className="font-['Outfit'] text-xl font-semibold text-[#063B72]">Book a Consultation</h3>
              <p className="text-sm text-slate-500 mt-1">Share your requirements and our advisory team will get back to you shortly.</p>
            </div>
            <button
              onClick={handleClose}
              className="p-2 hover:bg-slate-100 rounded-md transition-colors"
              data-testid="consultation-form-close-btn"
            >
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>

          {success ? (
            <div className="p-10 text-center space-y-4" data-testid="consultation-form-success">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
              <h4 className="font-['Outfit'] text-xl font-semibold text-[#063B72]">Thank You!</h4>
              <p className="text-slate-500 text-sm">Your consultation request has been received. We'll contact you within 24 hours.</p>
              <Button onClick={handleClose} className="bg-[#0B5FA5] text-white rounded-full px-8 hover:bg-[#063B72]" data-testid="consultation-form-done-btn">
                Done
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 space-y-5" data-testid="consultation-form">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-medium text-[#063B72]">Full Name *</Label>
                <Input
                  id="name"
                  data-testid="consultation-name-input"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="h-11 border-slate-200 focus:ring-[#0B5FA5] focus:border-[#0B5FA5]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-[#063B72]">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  data-testid="consultation-email-input"
                  placeholder="john@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="h-11 border-slate-200 focus:ring-[#0B5FA5] focus:border-[#0B5FA5]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-sm font-medium text-[#063B72]">Phone *</Label>
                <Input
                  id="phone"
                  type="tel"
                  data-testid="consultation-phone-input"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="h-11 border-slate-200 focus:ring-[#0B5FA5] focus:border-[#0B5FA5]"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-[#063B72]">Service Required *</Label>
                <Select value={form.service} onValueChange={(val) => setForm({ ...form, service: val })}>
                  <SelectTrigger className="h-11 border-slate-200" data-testid="consultation-service-select">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((s) => (
                      <SelectItem key={s} value={s} data-testid={`service-option-${s.toLowerCase().replace(/\s+/g, "-")}`}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-sm font-medium text-[#063B72]">Message (Optional)</Label>
                <textarea
                  id="message"
                  data-testid="consultation-message-input"
                  placeholder="Tell us about your requirements..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={3}
                  className="flex w-full rounded-md border border-slate-200 bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FA5] focus-visible:border-[#0B5FA5]"
                />
              </div>

              {error && (
                <p className="text-red-500 text-sm" data-testid="consultation-form-error">{error}</p>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-[#0B5FA5] hover:bg-[#063B72] text-white font-semibold rounded-full h-12 text-sm transition-all"
                data-testid="consultation-form-submit-btn"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Submit Request
                  </>
                )}
              </Button>
            </form>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
