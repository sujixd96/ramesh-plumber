import { Star, Quote } from "lucide-react";
import RippleCanvas from "@/components/RippleCanvas";
import ScrollReveal from "@/components/ScrollReveal";
import { REVIEWS } from "@/const";

export default function Reviews() {
  return (
    <div className="min-h-screen">
      {/* Reviews Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden bg-[#1A2744]">
        <div className="absolute inset-0 opacity-40">
          <RippleCanvas style={{ height: "100%", width: "100%" }} />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 md:px-10 py-32">
          <ScrollReveal>
            <span className="text-[#D4B896] text-xs font-body uppercase tracking-[0.15em] mb-4 block">
              Testimonials
            </span>
            <h1 className="font-display text-[clamp(36px,5vw,72px)] text-white leading-[1.1] tracking-[-0.02em]">
              Customer Reviews
            </h1>
          </ScrollReveal>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="bg-[#1A2744] py-20 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {REVIEWS.map((review, i) => (
              <ScrollReveal key={review.id} delay={i * 0.1}>
                <div className="bg-[#243352] rounded-xl p-8 md:p-10 h-full">
                  <Quote size={32} className="text-[#D4B896]/20 mb-5" />
                  <p className="text-white/80 text-lg font-body italic leading-relaxed mb-8">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: review.rating }).map((_, j) => (
                      <Star key={j} size={18} className="text-[#D4B896]" fill="#D4B896" />
                    ))}
                  </div>
                  <p className="text-white font-body font-semibold text-sm">
                    {review.name}
                  </p>
                  <p className="text-white/40 text-xs font-body">
                    {review.location}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Stats */}
      <section className="bg-[#243352] py-16">
        <div className="max-w-[1000px] mx-auto px-5 md:px-10">
          <ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="font-display text-4xl text-[#D4B896] mb-2">4.9</p>
                <p className="text-white/50 text-xs font-body uppercase tracking-wider">Average Rating</p>
              </div>
              <div>
                <p className="font-display text-4xl text-[#D4B896] mb-2">500+</p>
                <p className="text-white/50 text-xs font-body uppercase tracking-wider">Reviews</p>
              </div>
              <div>
                <p className="font-display text-4xl text-[#D4B896] mb-2">98%</p>
                <p className="text-white/50 text-xs font-body uppercase tracking-wider">Would Recommend</p>
              </div>
              <div>
                <p className="font-display text-4xl text-[#D4B896] mb-2">15+</p>
                <p className="text-white/50 text-xs font-body uppercase tracking-wider">Years Serving</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
