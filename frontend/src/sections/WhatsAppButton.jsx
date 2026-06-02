import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const phoneNumber = "918108080123";
  const message = encodeURIComponent("Hi, I'd like to book a consultation with J M Solanki & Associates.");

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="whatsapp-float-btn"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#20BD5A] rounded-full flex items-center justify-center shadow-lg whatsapp-pulse transition-colors"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7 text-white fill-white" />
    </a>
  );
}
