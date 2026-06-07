import { useState } from "react";
import { Phone, Clock, MessageCircle, MapPin, Send, CheckCircle2 } from "lucide-react";
import RippleCanvas from "@/components/RippleCanvas";
import ScrollReveal from "@/components/ScrollReveal";
import { PHONE_NUMBER, WHATSAPP_NUMBER, WORKING_HOURS, SERVICES } from "@/const";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    serviceRequired: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    
    if (!formData.name || !formData.phone || !formData.serviceRequired || !formData.message) {
      setError("Please fill in all fields.");
      return;
    }

    setIsPending(true);

    // Pure Frontend Simulation Mode 🚀
    // Hono server dependencies completely bypassed to prevent crashes
    setTimeout(() => {
      setSubmitted(true);
      setIsPending(false);
      setFormData({ name: "", phone: "", serviceRequired: "", message: "" });
    }, 800); // 0.8 seconds ka smooth clean transition loading delay
  }

  return (
    <div className="min-h-screen bg-[#EFEBE3]">
      {/* Contact Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden bg-[#EFEBE3]">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <RippleCanvas style={{ height: "100%", width: "100%" }} />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 md:px-10 py-32">
          <ScrollReveal>
            <span className="text-[#333333]/60 text-xs font-body uppercase tracking-[0.15em] mb-4 block">
              Reach Out
            </span>
            <h1 className="font-display text-[clamp(36px,5vw,72px)] text-[#1C2B21] leading-[1.1] tracking-[-0.02em] font-bold">
              Get In Touch
            </h1>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Content */}
      <section className="bg-[#EFEBE3] py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left Column - Info + Form */}
            <div>
              {/* Contact Info */}
              <ScrollReveal>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
                  <div className="flex items-center gap-4 bg-white/60 p-4 rounded-xl border border-black/5">
                    <div className="w-10 h-10 rounded-lg bg-[#1C2B21]/5 flex items-center justify-center shrink-0">
                      <Phone size={18} className="text-[#1C2B21]" />
                    </div>
                    <div>
                      <p className="text-[#333333]/50 text-xs font-body uppercase tracking-wider">Phone</p>
                      <a
                        href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
                        className="text-[#1C2B21] font-body hover:opacity-70 transition-opacity font-medium"
                      >
                        {PHONE_NUMBER}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-white/60 p-4 rounded-xl border border-black/5">
                    <div className="w-10 h-10 rounded-lg bg-[#1C2B21]/5 flex items-center justify-center shrink-0">
                      <Clock size={18} className="text-[#1C2B21]" />
                    </div>
                    <div>
                      <p className="text-[#333333]/50 text-xs font-body uppercase tracking-wider">Hours</p>
                      <p className="text-[#1C2B21] font-body font-medium">{WORKING_HOURS}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-white/60 p-4 rounded-xl border border-black/5">
                    <div className="w-10 h-10 rounded-lg bg-[#1C2B21]/5 flex items-center justify-center shrink-0">
                      <MessageCircle size={18} className="text-[#1C2B21]" />
                    </div>
                    <div>
                      <p className="text-[#333333]/50 text-xs font-body uppercase tracking-wider">WhatsApp</p>
                      <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1C2B21] font-body hover:opacity-70 transition-opacity font-medium"
                      >
                        {PHONE_NUMBER}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-white/60 p-4 rounded-xl border border-black/5">
                    <div className="w-10 h-10 rounded-lg bg-[#1C2B21]/5 flex items-center justify-center shrink-0">
                      <MapPin size={18} className="text-[#1C2B21]" />
                    </div>
                    <div>
                      <p className="text-[#333333]/50 text-xs font-body uppercase tracking-wider">Service Area</p>
                      <p className="text-[#1C2B21] font-body font-medium">All major cities in India</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Form */}
              <ScrollReveal delay={0.2}>
                {submitted ? (
                  <div className="bg-white rounded-xl p-8 text-center shadow-[0_12px_40px_rgba(0,0,0,0.04)] border border-black/5">
                    <CheckCircle2 size={48} className="text-[#1C2B21] mx-auto mb-4" />
                    <h3 className="font-display text-2xl text-[#1C2B21] mb-2 font-semibold">Message Sent!</h3>
                    <p className="text-[#333333]/70 font-body">
                      Thank you for reaching out. We'll get back to you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 bg-white p-8 rounded-xl shadow-[0_12px_40px_rgba(0,0,0,0.04)] border border-black/5">
                    <div>
                      <input
                        type="text"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-[#EFEBE3]/30 border border-black/10 rounded-lg px-4 py-3.5 text-[#1C2B21] text-sm font-body placeholder:text-[#333333]/40 focus:outline-none focus:border-[#1C2B21] transition-colors"
                      />
                    </div>
                    <div>
                      <input
                        type="tel"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-[#EFEBE3]/30 border border-black/10 rounded-lg px-4 py-3.5 text-[#1C2B21] text-sm font-body placeholder:text-[#333333]/40 focus:outline-none focus:border-[#1C2B21] transition-colors"
                      />
                    </div>
                    <div>
                      <div className="relative">
                        <select
                          value={formData.serviceRequired}
                          onChange={(e) => setFormData({ ...formData, serviceRequired: e.target.value })}
                          className="w-full bg-[#EFEBE3]/30 border border-black/10 rounded-lg px-4 py-3.5 text-[#1C2B21] text-sm font-body focus:outline-none focus:border-[#1C2B21] transition-colors appearance-none cursor-pointer"
                        >
                          <option value="" className="bg-white text-[#333333]/40">Select Service Required</option>
                          {SERVICES.map((s) => (
                            <option key={s.id} value={s.title} className="bg-white text-[#1C2B21]">
                              {s.title}
                            </option>
                          ))}
                          <option value="Other" className="bg-white text-[#1C2B21]">Other</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#1C2B21]/50 text-xs">▼</div>
                      </div>
                    </div>
                    <div>
                      <textarea
                        placeholder="Your Message"
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-[#EFEBE3]/30 border border-black/10 rounded-lg px-4 py-3.5 text-[#1C2B21] text-sm font-body placeholder:text-[#333333]/40 focus:outline-none focus:border-[#1C2B21] transition-colors resize-none"
                      />
                    </div>

                    {error && (
                      <p className="text-red-600 text-sm font-body">{error}</p>
                    )}

                    <button
                      type="submit"
                      disabled={isPending}
                      className="w-full flex items-center justify-center gap-2 bg-[#1C2B21] text-[#EFEBE3] py-4 rounded-full text-xs font-body font-semibold uppercase tracking-wider hover:bg-[#1C2B21]/90 transition-all disabled:opacity-50 shadow-sm"
                    >
                      <Send size={14} />
                      {isPending ? "Sending..." : "Send Message"}
                    </button>
                  </form>
                )}
              </ScrollReveal>
            </div>

            {/* Right Column - Map Placeholder + Service Area */}
            <div>
              <ScrollReveal delay={0.3}>
                <div className="bg-white rounded-xl h-[400px] lg:h-full min-h-[400px] flex flex-col items-center justify-center p-8 text-center shadow-[0_12px_40px_rgba(0,0,0,0.04)] border border-black/5">
                  <div className="w-16 h-16 rounded-full bg-[#1C2B21]/5 flex items-center justify-center mb-4">
                    <MapPin size={32} className="text-[#1C2B21]" />
                  </div>
                  <p className="text-[#333333]/50 font-body text-sm mb-1 uppercase tracking-wider">Service Coverage</p>
                  <p className="text-[#1C2B21] font-display text-2xl mb-8 font-semibold">
                    All Major Cities in India
                  </p>
                  <div className="grid grid-cols-2 gap-x-12 gap-y-4 text-left max-w-[320px] mx-auto bg-[#EFEBE3]/30 p-6 rounded-xl border border-black/5">
                    {["Mumbai", "Delhi", "Bangalore", "Pune", "Hyderabad", "Chennai"].map((city) => (
                      <div key={city} className="flex items-center gap-2.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#1C2B21]" />
                        <span className="text-[#333333]/80 text-sm font-body font-medium">{city}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}