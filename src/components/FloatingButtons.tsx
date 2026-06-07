import { Phone, MessageCircle } from "lucide-react";
import { PHONE_NUMBER, WHATSAPP_NUMBER } from "@/const";

export default function FloatingButtons() {
  return (
    <>
      {/* Floating WhatsApp Button - Desktop & Mobile */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 animate-float"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={24} className="text-white" fill="white" />
      </a>

      {/* Mobile Sticky Call Button - Only on small screens */}
      <a
        href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
        className="fixed bottom-0 left-0 right-0 z-50 bg-[#D4B896] text-[#1A2744] py-4 flex items-center justify-center gap-2 font-body font-semibold uppercase tracking-wider text-sm lg:hidden"
      >
        <Phone size={18} />
        Call Now: {PHONE_NUMBER}
      </a>
    </>
  );
}
