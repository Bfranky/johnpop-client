"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { href: "#about",    label: "About" },
  { href: "#services", label: "Services" },
  { href: "#gallery",  label: "Gallery" },
  { href: "#reviews",  label: "Reviews" },
  { href: "#contact",  label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [active,   setActive]     = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setActive(href);
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass shadow-lg shadow-black/40 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="#hero" onClick={() => handleNav("")} className="flex flex-col group">
          <span className="font-serif text-xl font-bold text-gold-shimmer leading-tight">
            JOHNPOP
          </span>
          <span className="text-[10px] tracking-[0.3em] text-[var(--gold)] uppercase opacity-70 group-hover:opacity-100 transition-opacity">
            Event Center
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => handleNav(link.href)}
                className={`text-sm font-medium tracking-wide transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:bg-[var(--gold)] after:transition-all after:duration-300 ${
                  active === link.href
                    ? "text-[var(--gold)] after:w-full"
                    : "text-[var(--foreground)]/70 hover:text-[var(--gold)] after:w-0 hover:after:w-full"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="tel:08022211072"
          className="hidden md:flex items-center gap-2 bg-[var(--gold)] hover:bg-[var(--gold-light)] text-[var(--background)] text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[var(--gold)]/30"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
          </svg>
          Call Us
        </a>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          className="md:hidden flex flex-col gap-1.5 p-2 group"
        >
          <span className={`block w-6 h-0.5 bg-[var(--gold)] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-[var(--gold)] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-[var(--gold)] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden glass border-t border-[var(--surface-border)] overflow-hidden transition-all duration-400 ${
          menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col px-6 py-4 gap-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => handleNav(link.href)}
                className="block text-base font-medium text-[var(--foreground)]/80 hover:text-[var(--gold)] transition-colors py-1"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="tel:08022211072"
              className="inline-flex items-center gap-2 bg-[var(--gold)] text-[var(--background)] text-sm font-semibold px-5 py-2.5 rounded-full mt-2"
            >
              📞 Call Us Now
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
