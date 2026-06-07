import { Link } from "react-router";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import RippleCanvas from "@/components/RippleCanvas";
import ScrollReveal from "@/components/ScrollReveal";
import { PHONE_NUMBER, WHATSAPP_NUMBER, SERVICES } from "@/const";

export default function Services() {
  return (
    <>
    <div className="min-h-screen bg-[#EFEBE3]">
      {/* Services Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden bg-[#EFEBE3]">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <RippleCanvas style={{ height: "100%", width: "100%" }} />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 md:px-10 py-32">
          <ScrollReveal>
            <span className="text-[#333333]/60 text-xs font-body uppercase tracking-[0.15em] mb-4 block">
              What We Offer
            </span>
            <h1 className="font-display text-[clamp(36px,5vw,72px)] text-[#1C2B21] leading-[1.1] tracking-[-0.02em] mb-6 font-bold">
              Our Services
            </h1>
            <p className="text-[#333333]/80 text-lg font-body max-w-[500px] leading-relaxed">
              Comprehensive plumbing solutions for homes and businesses across India.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-[#EFEBE3] py-20 md:py-24">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {SERVICES.map((service, i) => (
              <ScrollReveal key={service.id} delay={i * 0.08}>
                <div className="bg-white rounded-xl overflow-hidden group hover:-translate-y-1.5 hover:shadow-[0_16px_48px_rgba(0,0,0,0.06)] transition-all duration-400 h-full flex flex-col border border-black/5">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-display text-xl text-[#1C2B21] mb-2 font-semibold">
                      {service.title}
                    </h3>
                    <p className="text-[#333333]/70 text-sm font-body mb-5 flex-1 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="flex gap-2 mt-auto">
                      <a
                        href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
                        className="flex-1 flex items-center justify-center gap-1.5 bg-[#1C2B21] text-[#EFEBE3] px-3 py-2.5 rounded-full text-xs font-body font-semibold uppercase hover:bg-[#1C2B21]/90 transition-all shadow-sm"
                      >
                        <Phone size={12} />
                        Call
                      </a>
                      <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-1.5 bg-transparent border border-[#1C2B21]/20 text-[#1C2B21] px-3 py-2.5 rounded-full text-xs font-body font-semibold uppercase hover:bg-[#1C2B21]/5 transition-colors"
                      >
                        <MessageCircle size={12} />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>

      {/* CTA Banner */}
      <section className="bg-[#D4B896] py-16">
        <div className="max-w-[800px] mx-auto px-5 md:px-10 text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl text-[#1A2744] mb-4">
              Need a Custom Solution?
            </h2>
            <p className="text-[#1A2744]/70 font-body mb-8">
              Every plumbing job is unique. Contact us for a free assessment and quote.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
                className="flex items-center gap-2 bg-[#1A2744] text-[#D4B896] px-8 py-3.5 rounded-lg text-sm font-body font-semibold uppercase tracking-wider hover:bg-[#243352] transition-all"
              >
                <Phone size={16} />
                {PHONE_NUMBER}
              </a>
              <Link
                to="/contact"
                className="flex items-center gap-2 bg-transparent border border-[#1A2744] text-[#1A2744] px-8 py-3.5 rounded-lg text-sm font-body font-semibold uppercase tracking-wider hover:bg-[#1A2744]/10 transition-all"
              >
                Get a Quote
                <ArrowRight size={16} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    
    </>
  );
}
