import { Link } from "react-router";
import { Phone, Clock, Mail } from "lucide-react";
import { PHONE_NUMBER, WORKING_HOURS } from "@/const";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },

  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#111612] pt-20 pb-10 border-t border-black/5">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 mb-16 text-center sm:text-left">
          
          {/* Col 1: Brand */}
          <div className="flex flex-col items-center sm:items-start">
            <Link to="/" className="flex flex-col mb-4 items-center sm:items-start">
              <span className="font-display text-xl text-[#EFEBE3] tracking-tight font-bold">
                Ramesh Plumber
              </span>
              <span className="text-[10px] text-[#EFEBE3]/60 tracking-[0.15em] uppercase font-body font-medium mt-0.5">
                Premium Plumbing Services
              </span>
            </Link>
            <p className="text-[#EFEBE3]/50 text-sm font-body leading-relaxed max-w-[320px]">
              Premium plumbing services you can trust. Fast, reliable, and guaranteed workmanship for every home and business across India.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="text-[#EFEBE3] font-body font-semibold text-sm mb-6 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3 text-center sm:text-left">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-[#EFEBE3]/60 hover:text-[#EFEBE3] transition-colors text-sm font-body font-medium block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div className="flex flex-col items-center sm:items-start sm:col-span-2 lg:col-span-1">
            <h4 className="text-[#EFEBE3] font-body font-semibold text-sm mb-6 uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-4 flex flex-col items-center sm:items-start">
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-[#EFEBE3]/40 shrink-0" />
                <a
                  href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
                  className="text-[#EFEBE3]/70 hover:text-[#EFEBE3] transition-colors text-sm font-body font-medium"
                >
                  {PHONE_NUMBER}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={15} className="text-[#EFEBE3]/40 shrink-0" />
                <span className="text-[#EFEBE3]/70 text-sm font-body font-medium">
                  {WORKING_HOURS}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-[#EFEBE3]/40 shrink-0" />
                <span className="text-[#EFEBE3]/70 text-sm font-body font-medium">
                  info@rameshplumber.in
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-6 text-center">
          <p className="text-[#EFEBE3]/30 text-xs font-body">
            &copy; {new Date().getFullYear()} Ramesh Plumber. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}