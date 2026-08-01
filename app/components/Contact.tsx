const contactInfo = [
  {
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
      </svg>
    ),
    label: "Address",
    value: "80 Love All St, Afobaje Street, Ota, Ogun State, Nigeria",
    link: "https://www.google.com/maps/place/JOHNPOP+EVENT+CENTER",
    linkLabel: "Get Directions →",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
      </svg>
    ),
    label: "Phone",
    value: "0802 221 1072",
    link: "tel:08022211072",
    linkLabel: "Call Now →",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
      </svg>
    ),
    label: "Hours",
    value: "Open 24 Hours — 7 Days a Week",
    link: null,
    linkLabel: null,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
      </svg>
    ),
    label: "Plus Code",
    value: "M6HF+2G Ota, Ogun State",
    link: "https://plus.codes/6FU7M6HF+2G",
    linkLabel: "Open →",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      {/* BG glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[var(--gold)]/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-[var(--gold)]" />
            <span className="text-[var(--gold)] text-sm font-semibold tracking-[0.2em] uppercase">
              Contact Us
            </span>
            <div className="h-px w-12 bg-[var(--gold)]" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold">
            Let&apos;s Plan Your{" "}
            <span className="text-gold-shimmer">Event</span>
          </h2>
          <p className="text-[var(--foreground)]/55 text-lg mt-4 max-w-lg mx-auto">
            Reach out to us today and let&apos;s make your next event exceptional.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left — Contact Cards */}
          <div className="space-y-5">
            {contactInfo.map((item) => (
              <div
                key={item.label}
                className="glass rounded-2xl p-6 flex gap-5 items-start hover:border-[var(--gold)]/30 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[var(--gold)]/15 text-[var(--gold)] flex items-center justify-center shrink-0 group-hover:bg-[var(--gold)]/25 transition-colors">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs text-[var(--foreground)]/40 uppercase tracking-wider mb-1">
                    {item.label}
                  </p>
                  <p className="text-[var(--foreground)] font-medium">
                    {item.value}
                  </p>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[var(--gold)] hover:text-[var(--gold-light)] transition-colors mt-1 inline-block"
                    >
                      {item.linkLabel}
                    </a>
                  )}
                </div>
              </div>
            ))}

            {/* Quick CTA */}
            <a
              href="tel:08022211072"
              className="w-full flex items-center justify-center gap-3 bg-[var(--gold)] hover:bg-[var(--gold-light)] text-[var(--background)] font-bold text-lg px-8 py-5 rounded-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-[var(--gold)]/30 btn-gold-pulse"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
              </svg>
              Call Us Now — 0802 221 1072
            </a>
          </div>

          {/* Right — Map Embed */}
          <div className="glass rounded-2xl overflow-hidden min-h-[400px] lg:min-h-0">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.2!2d3.157!3d6.68!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNDAnNDguMCJOIDPCsDA5JzI0LjAiRQ!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 400 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Johnpop Event Center Location"
              className="grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
