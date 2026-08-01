import Image from "next/image";

const highlights = [
  {
    icon: "🏛️",
    title: "Grand Banquet Hall",
    desc: "Fully air-conditioned indoor hall with elegant décor, stage, and flexible seating arrangements.",
  },
  {
    icon: "🌿",
    title: "Open-Air Garden Space",
    desc: "Expansive outdoor area perfect for large gatherings with natural ventilation and lush surroundings.",
  },
  {
    icon: "🚗",
    title: "Ample Parking",
    desc: "Our biggest strength — large parking lot with overflow capacity for stress-free guest arrival.",
  },
  {
    icon: "🕐",
    title: "Open 24 Hours",
    desc: "We're always available. Plan your event any time of day or night, 365 days a year.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[var(--purple-deep)]/40 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Label */}
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px w-12 bg-[var(--gold)]" />
          <span className="text-[var(--gold)] text-sm font-semibold tracking-[0.2em] uppercase">
            About Us
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Text */}
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold leading-tight mb-6">
              Ota&apos;s Most Beloved{" "}
              <span className="text-gold-shimmer">Event Destination</span>
            </h2>
            <p className="text-[var(--foreground)]/65 text-lg leading-relaxed mb-5">
              Nestled in the heart of Ota, Ogun State, Johnpop Event Center has
              become the gold standard for hosting unforgettable events. From
              intimate birthday celebrations to grand weddings and corporate
              galas, we bring your vision to life with precision and elegance.
            </p>
            <p className="text-[var(--foreground)]/65 text-lg leading-relaxed mb-10">
              Our venue seamlessly accommodates both open-space and banquet hall
              events, backed by a dedicated team committed to delivering
              top-notch service every single time.
            </p>

            {/* Highlights Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((h) => (
                <div
                  key={h.title}
                  className="glass rounded-2xl p-5 hover:border-[var(--gold)]/40 transition-all duration-300 hover:-translate-y-1 group"
                >
                  <span className="text-2xl mb-3 block">{h.icon}</span>
                  <h3 className="font-semibold text-[var(--foreground)] mb-1.5 group-hover:text-[var(--gold)] transition-colors">
                    {h.title}
                  </h3>
                  <p className="text-sm text-[var(--foreground)]/55 leading-relaxed">
                    {h.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Address tag */}
            <div className="mt-8 flex items-start gap-3 text-[var(--foreground)]/60 text-sm">
              <svg className="w-4 h-4 mt-0.5 text-[var(--gold)] shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              <span>80 Love All St, Afobaje Street, Ota, Ogun State, Nigeria</span>
            </div>
          </div>

          {/* Right — Image Stack */}
          <div className="relative hidden lg:block">
            <div className="relative h-[520px]">
              {/* Main image */}
              <div className="absolute top-0 left-0 w-[75%] h-[370px] rounded-3xl overflow-hidden shadow-2xl shadow-black/60 border border-[var(--surface-border)]">
                <Image
                  src="/wedding.png"
                  alt="Elegant wedding at Johnpop Event Center"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              {/* Second image */}
              <div className="absolute bottom-0 right-0 w-[62%] h-[300px] rounded-3xl overflow-hidden shadow-2xl shadow-black/60 border border-[var(--gold)]/20">
                <Image
                  src="/outdoor.png"
                  alt="Outdoor event space at Johnpop Event Center"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              {/* Rating badge */}
              <div className="absolute top-4 right-4 glass-gold rounded-2xl px-5 py-4 text-center shadow-lg z-10">
                <div className="font-serif text-3xl font-bold text-[var(--gold)]">4.2</div>
                <div className="text-yellow-400 text-sm my-1">★★★★☆</div>
                <div className="text-[var(--foreground)]/60 text-xs">66 Reviews</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
