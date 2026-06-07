import { CheckCircle2 } from "lucide-react";
import RippleCanvas from "@/components/RippleCanvas";
import ScrollReveal from "@/components/ScrollReveal";

const VALUES = [
  "Licensed & Insured Professionals",
  "Upfront, Transparent Pricing",
  "24/7 Emergency Response",
  "Workmanship Guarantee",
];

export default function About() {
  return (
    <div className="min-h-screen bg-[#EFEBE3]">
      {/* About Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden bg-[#EFEBE3]">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <RippleCanvas style={{ height: "100%", width: "100%" }} />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 md:px-10 py-32">
          <ScrollReveal>
            <span className="text-[#333333]/60 text-xs font-body uppercase tracking-[0.15em] mb-4 block">
              About Us
            </span>
            <h1 className="font-display text-[clamp(36px,5vw,72px)] text-[#1C2B21] leading-[1.1] tracking-[-0.02em] font-bold">
              About Ramesh Plumber
            </h1>
          </ScrollReveal>
        </div>
      </section>

      {/* About Content */}
      <section className="bg-[#EFEBE3] py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image */}
            <ScrollReveal>
              <div className="rounded-xl overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.06)] border border-black/5">
                <img
                  src="/images/about-plumber.jpg"
                  alt="Professional plumber at work"
                  className="w-full h-auto object-cover"
                />
              </div>
            </ScrollReveal>

            {/* Content */}
            <div>
              <ScrollReveal>
                <span className="text-[#333333]/60 text-xs font-body uppercase tracking-[0.15em] mb-4 block">
                  Our Story
                </span>
                <h2 className="font-display text-[clamp(28px,3vw,40px)] text-[#1C2B21] leading-tight mb-8 font-semibold">
                  15 Years of Fixing India's Plumbing
                </h2>
              </ScrollReveal>

              <div className="space-y-5 mb-10">
                <ScrollReveal delay={0.1}>
                  <p className="text-[#333333]/80 text-base font-body leading-[1.7]">
                    Ramesh Plumber started with a simple mission: provide honest, reliable plumbing services that families and businesses can count on. What began as a one-person operation has grown into a trusted name across India.
                  </p>
                </ScrollReveal>
                <ScrollReveal delay={0.2}>
                  <p className="text-[#333333]/80 text-base font-body leading-[1.7]">
                    Our team of certified professionals brings expertise to every job, whether it's a dripping tap or a complete commercial installation. We invest in ongoing training to stay ahead of the latest plumbing technologies.
                  </p>
                </ScrollReveal>
                <ScrollReveal delay={0.3}>
                  <p className="text-[#333333]/80 text-base font-body leading-[1.7]">
                    We believe in transparent pricing, on-time service, and workmanship that lasts. That's why thousands of customers across India trust us with their homes and businesses.
                  </p>
                </ScrollReveal>
              </div>

              <ScrollReveal delay={0.4}>
                <div className="space-y-4">
                  {VALUES.map((value, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 size={20} className="text-[#1C2B21] shrink-0" />
                      <span className="text-[#333333] font-body text-sm font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="bg-[#EFEBE3] py-20 md:py-28 border-t border-black/5">
        <div className="max-w-[800px] mx-auto px-5 md:px-10 text-center">
          <ScrollReveal>
            <span className="text-[#333333]/60 text-xs font-body uppercase tracking-[0.15em] mb-4 block">
              Our Mission
            </span>
            <h2 className="font-display text-[clamp(24px,3vw,36px)] text-[#1C2B21] leading-tight mb-6 font-semibold">
              Plumbing Excellence, Every Single Time
            </h2>
            <p className="text-[#333333]/80 text-base font-body leading-relaxed">
              We are committed to delivering the highest quality plumbing services with integrity, professionalism, and a customer-first approach. Our goal is to be the most trusted plumbing partner for every household and business in India.
            </p>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
