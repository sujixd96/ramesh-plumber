import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import RippleCanvas from "@/components/RippleCanvas";
import ScrollReveal from "@/components/ScrollReveal";
import { FAQS } from "@/const";

function AccordionItem({ question, answer, isOpen, onClick }: {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <div className="border-b border-black/10">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between py-6 text-left group"
        aria-expanded={isOpen}
      >
        <span className="text-[#1C2B21] font-body font-medium text-lg pr-8 group-hover:text-[#1C2B21]/70 transition-colors">
          {question}
        </span>
        <span className="text-[#1C2B21] shrink-0">
          {isOpen ? <Minus size={20} /> : <Plus size={20} />}
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 pb-6" : "max-h-0"
        }`}
      >
        <p className="text-[#333333]/80 text-base font-body leading-[1.7]">
          {answer}
        </p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#EFEBE3]">
      {/* FAQ Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden bg-[#EFEBE3]">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <RippleCanvas style={{ height: "100%", width: "100%" }} />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 md:px-10 py-32">
          <ScrollReveal>
            <span className="text-[#333333]/60 text-xs font-body uppercase tracking-[0.15em] mb-4 block">
              Got Questions?
            </span>
            <h1 className="font-display text-[clamp(36px,5vw,72px)] text-[#1C2B21] leading-[1.1] tracking-[-0.02em] font-bold">
              Frequently Asked Questions
            </h1>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="bg-[#EFEBE3] py-20 md:py-24">
        <div className="max-w-[800px] mx-auto px-5 md:px-10">
          <ScrollReveal>
            <div className="border-t border-black/10">
              {FAQS.map((faq, i) => (
                <AccordionItem
                  key={i}
                  question={faq.q}
                  answer={faq.a}
                  isOpen={openIndex === i}
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                />
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="mt-16 text-center bg-white rounded-xl p-8 shadow-[0_12px_40px_rgba(0,0,0,0.04)] border border-black/5">
              <h3 className="font-display text-2xl text-[#1C2B21] mb-3 font-semibold">
                Still Have Questions?
              </h3>
              <p className="text-[#333333]/70 font-body mb-6 text-sm">
                Our team is happy to help. Reach out anytime.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#1C2B21] text-[#EFEBE3] px-8 py-3 rounded-full text-xs font-body font-semibold uppercase tracking-wider hover:bg-[#1C2B21]/90 transition-all shadow-sm"
              >
                Contact Us
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
