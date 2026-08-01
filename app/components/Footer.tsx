import Link from "next/link";

const footerLinks = [
  { label: "About",    href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery",  href: "#gallery" },
  { label: "Reviews",  href: "#reviews" },
  { label: "Contact",  href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--surface-border)]">
      {/* Gold divider */}
      <div className="divider-gold" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <Link href="#hero" className="flex flex-col group">
              <span className="font-serif text-2xl font-bold text-gold-shimmer leading-tight">
                JOHNPOP
              </span>
              <span className="text-xs tracking-[0.3em] text-[var(--gold)] uppercase opacity-70 mt-0.5">
                Event Center
              </span>
            </Link>
            <p className="text-sm text-[var(--foreground)]/50 leading-relaxed mt-4 max-w-xs">
              Ota&apos;s premier event venue — hosting weddings, birthdays,
              corporate events and more with elegance and excellence since day one.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-[var(--foreground)] mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[var(--foreground)]/50 hover:text-[var(--gold)] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-[var(--foreground)] mb-4 text-sm uppercase tracking-wider">
              Reach Us
            </h4>
            <div className="space-y-3 text-sm text-[var(--foreground)]/50">
              <div className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 text-[var(--gold)] shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                <span>80 Love All St, Afobaje Street, Ota, Ogun State</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[var(--gold)] shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
                <a href="tel:08022211072" className="hover:text-[var(--gold)] transition-colors">
                  0802 221 1072
                </a>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[var(--gold)] shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
                </svg>
                <span>Open 24 Hours</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-[var(--surface-border)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--foreground)]/30">
            © {new Date().getFullYear()} Johnpop Event Center. All rights reserved.
          </p>
          <p className="text-xs text-[var(--foreground)]/30">
            80 Love All St, Afobaje Street, Ota, Ogun State · Nigeria
          </p>
        </div>
      </div>
    </footer>
  );
}
