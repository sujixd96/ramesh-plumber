import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { Phone, MessageCircle, ChevronDown, ArrowRight, Star, Quote, Clock } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RippleCanvas from "@/components/RippleCanvas";
import ScrollReveal from "@/components/ScrollReveal";
import { PHONE_NUMBER, WHATSAPP_NUMBER, SERVICES, REVIEWS } from "@/const";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: "15+", label: "Years Experience" },
  { value: "5000+", label: "Jobs Completed" },
  { value: "30 min", label: "Avg. Response" },
  { value: "100%", label: "Satisfaction" },
];

const PROCESS_STEPS = [
  { num: "01", title: "Book a Visit", desc: "Call or WhatsApp us to schedule" },
  { num: "02", title: "Inspection", desc: "We diagnose the issue on-site" },
  { num: "03", title: "Repair", desc: "Fast, professional fix" },
  { num: "04", title: "Guarantee", desc: "Work backed by warranty" },
];

export default function Home() {
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Stats counter animation
    if (!statsRef.current) return;
    const statEls = statsRef.current.querySelectorAll(".stat-number");

    const st = ScrollTrigger.create({
      trigger: statsRef.current,
      start: "top 80%",
      once: true,
      onEnter: () => {
        statEls.forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 1.5,
              ease: "power2.out",
            }
          );
        });
      },
    });

    return () => st.kill();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-[#EFEBE3]">
        <RippleCanvas className="absolute inset-0 w-full h-full opacity-40 pointer-events-none" />
        <div className="relative z-10 text-center px-5 max-w-[800px] mx-auto pointer-events-none">
          

          <h1
            className="font-display text-[clamp(36px,5vw,72px)] text-[#1C2B21] leading-[1.1] tracking-[-0.02em] mb-6 font-bold"
            style={{ textShadow: "0 2px 10px rgba(0,0,0,0.02)" }}
          >
            Expert Plumbing, Done Right the First Time
          </h1>

          <p className="text-[#333333]/80 text-lg font-body font-light max-w-[560px] mx-auto mb-10 leading-relaxed">
            Professional plumbing services across India. Fast, reliable, and guaranteed workmanship for every home and business.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pointer-events-auto">
            <a
              href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
              className="flex items-center gap-2 bg-[#1C2B21] text-[#EFEBE3] px-8 py-4 rounded-full text-xs font-body font-semibold uppercase tracking-wider hover:bg-[#1C2B21]/90 hover:-translate-y-0.5 transition-all duration-300 shadow-[0_8px_24px_rgba(28,43,33,0.15)]"
            >
              <Phone size={14} />
              Call: {PHONE_NUMBER}
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-transparent border border-[#1C2B21]/30 text-[#1C2B21] px-8 py-4 rounded-full text-xs font-body font-semibold uppercase tracking-wider hover:bg-[#1C2B21]/5 hover:border-[#1C2B21]/50 transition-all duration-300"
            >
              <MessageCircle size={14} />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

       
      

      {/* Emergency Banner */}
      <section className="bg-[#D4B896] py-5">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 flex flex-col sm:flex-row items-center justify-center gap-3 text-[#1A2744]">
          <div className="flex items-center gap-2">
            <Clock size={18} />
            <span className="font-body font-medium text-base">
              Plumbing Emergency? We Respond Within 30 Minutes!
            </span>
          </div>
          <a
            href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
            className="font-body font-semibold underline hover:no-underline"
          >
            Call Now
          </a>
        </div>
      </section>

      {/* Services Overview */}
      <section className="bg-[#EFEBE3] py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Left Column - Sticky */}
            <div className="lg:col-span-2 lg:sticky lg:top-32 lg:self-start">
              <ScrollReveal>
                <span className="text-[#333333]/60 text-xs font-body uppercase tracking-[0.15em] mb-4 block">
                  Our Services
                </span>
                <h2 className="font-display text-[clamp(30px,3.5vw,48px)] text-[#1C2B21] leading-[1.2] tracking-[-0.01em] mb-6">
                  Comprehensive Plumbing Solutions
                </h2>
                <p className="text-[#333333]/80 text-base font-body leading-relaxed max-w-[360px] mb-8">
                  From leaky taps to complete bathroom renovations, our expert team handles every plumbing challenge with precision and care.
                </p>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-[#1C2B21] text-sm font-body font-medium hover:underline transition-all"
                >
                  View All Services
                  <ArrowRight size={16} />
                </Link>
              </ScrollReveal>
            </div>

            {/* Right Column - Service Cards */}
            <div className="lg:col-span-3 space-y-6">
              {SERVICES.slice(0, 3).map((service, i) => (
                <ScrollReveal key={service.id} delay={i * 0.1}>
                  <div className="bg-white rounded-xl overflow-hidden group hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] transition-all duration-400 border border-black/5">
                    <div className="aspect-[16/9] overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                    <div className="p-8">
                      <h3 className="font-display text-2xl text-[#1C2B21] mb-2">
                        {service.title}
                      </h3>
                      <p className="text-[#333333]/70 text-sm font-body mb-4">
                        {service.description}
                      </p>
                      <Link
                        to="/services"
                        className="inline-flex items-center gap-1 text-[#1C2B21] text-sm font-body font-medium hover:underline"
                      >
                        Learn More
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      

      {/* Process Section */}
      <section className="bg-background  py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <ScrollReveal>
            <h2 className="font-display text-[clamp(28px,3vw,44px)] text-[#1C2B21] text-center mb-20">
              How It Works
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Connecting line - desktop only */}
            <div className="hidden lg:block absolute top-6 left-[12.5%] right-[12.5%] h-px bg-[#1C2B21]/10" />

            {PROCESS_STEPS.map((step, i) => (
              <ScrollReveal key={step.num} delay={i * 0.2}>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full border border-[#1C2B21]/20 flex items-center justify-center mx-auto mb-6 bg-white relative z-10 shadow-sm">
                    <span className="text-[#1C2B21] text-sm font-body font-semibold">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="font-display text-xl text-[#1C2B21] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[#333333]/60 text-sm font-body">
                    {step.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="bg-[#EFEBE3] py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <ScrollReveal>
            <h2 className="font-display text-[clamp(28px,3vw,44px)] text-[#1C2B21] text-center mb-16">
              What Our Customers Say
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.slice(0, 3).map((review, i) => (
              <ScrollReveal key={review.id} delay={i * 0.1}>
                <div className="bg-white rounded-xl p-8 h-full shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-black/5">
                  <Quote size={32} className="text-[#1C2B21]/10 mb-4" />
                  <p className="text-[#333333]/80 text-base font-body italic leading-relaxed mb-6">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: review.rating }).map((_, j) => (
                      <Star key={j} size={16} className="text-[#D4B896]" fill="#D4B896" />
                    ))}
                  </div>
                  <p className="text-[#1C2B21] font-body font-semibold text-sm">
                    {review.name}
                  </p>
                  <p className="text-[#333333]/50 text-xs font-body">
                    {review.location}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#D4B896] py-24 md:py-28">
        <div className="max-w-[800px] mx-auto px-5 md:px-10 text-center">
          <ScrollReveal>
            <h2 className="font-display text-[clamp(32px,3.5vw,52px)] text-[#1A2744] leading-tight mb-4">
              Ready to Fix Your Plumbing?
            </h2>
            <p className="text-[#1A2744]/70 text-base font-body mb-10">
              Call now or send us a WhatsApp message. We're available 9 AM to 7 PM, every day.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
                className="flex items-center gap-2 bg-[#1A2744] text-[#D4B896] px-10 py-4 rounded-lg text-sm font-body font-semibold uppercase tracking-wider hover:bg-[#243352] transition-all duration-300"
              >
                <Phone size={16} />
                Call: {PHONE_NUMBER}
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-transparent border border-[#1A2744] text-[#1A2744] px-10 py-4 rounded-lg text-sm font-body font-semibold uppercase tracking-wider hover:bg-[#1A2744]/10 transition-all duration-300"
              >
                <MessageCircle size={16} />
                WhatsApp Us
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
