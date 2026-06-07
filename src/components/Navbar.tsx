import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, Phone, Moon, Sun } from "lucide-react";
import { PHONE_NUMBER } from "@/const";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#EFEBE3]/90 backdrop-blur-xl shadow-md border-b border-black/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 h-[72px] flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex flex-col">
            <span className="font-display text-xl text-[#1C2B21] tracking-tight font-bold">
              Ramesh Plumber
            </span>
            <span className="text-[10px] text-[#1C2B21]/60 tracking-[0.15em] uppercase font-body font-medium">
              Premium Plumbing Services
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-xs font-body font-semibold uppercase tracking-[0.05em] transition-colors duration-300 ${
                  location.pathname === link.href
                    ? "text-[#1C2B21]"
                    : "text-[#333333]/70 hover:text-[#1C2B21]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="text-[#333333]/60 hover:text-[#1C2B21] transition-colors p-2"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a
              href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
              className="flex items-center gap-2 bg-[#1C2B21] text-[#EFEBE3] px-6 py-3 rounded-full text-xs font-body font-semibold uppercase tracking-[0.05em] hover:bg-[#1C2B21]/90 hover:-translate-y-0.5 transition-all duration-300 shadow-sm"
            >
              <Phone size={14} />
              Get a Quote
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-[#1C2B21] p-2"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-[60] bg-[#EFEBE3] transition-transform duration-500 lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end p-5">
          <button
            onClick={() => setMobileOpen(false)}
            className="text-[#1C2B21] p-2"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>
        <div className="flex flex-col items-center gap-8 pt-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="font-display text-3xl text-[#1C2B21] hover:opacity-70 transition-opacity"
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center gap-2 text-[#333333]/60 hover:text-[#1C2B21] transition-colors mt-4"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            <span className="text-sm font-body">{darkMode ? "Light Mode" : "Dark Mode"}</span>
          </button>
          <a
            href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
            className="flex items-center gap-2 bg-[#1C2B21] text-[#EFEBE3] px-8 py-4 rounded-full text-base font-body font-semibold uppercase tracking-[0.05em] mt-4 shadow-md"
          >
            <Phone size={18} />
            {PHONE_NUMBER}
          </a>
        </div>
      </div>
    </>
  );
}