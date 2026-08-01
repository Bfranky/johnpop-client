const reviews = [
  {
    name: "Remi Bernice",
    rating: 5,
    time: "a year ago",
    text: "It was an amazing experience during my Aunty's birthday in December at Johnpop Events centre. The venue was beautifully set up, the staff were very attentive, and the parking was more than enough for all our guests. I'd definitely recommend this place for any celebration!",
    avatar: "RB",
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "LPG Consults",
    rating: 5,
    time: "a year ago",
    text: "This event centre's biggest strength lies in its ample parking lot and overflow. Both open space event and banquet hall events can hold there seamlessly. Great location, professional staff, and competitive pricing for the value you get.",
    avatar: "LC",
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Mercy Maro",
    rating: 5,
    time: "a year ago",
    text: "Used this venue for my wedding a few years back. I can tell you their service was topnotch. I'm glad they now have good access road. The hall was well maintained and the ambience was just perfect for our special day.",
    avatar: "MM",
    color: "from-amber-500 to-orange-500",
  },
  {
    name: "Adeola K.",
    rating: 4,
    time: "2 years ago",
    text: "Very spacious and well-organized event center. The open-air section is perfect for large parties. Staff are friendly and the location in Ota is quite accessible. We hosted our company retreat here and everyone loved it.",
    avatar: "AK",
    color: "from-green-500 to-emerald-500",
  },
  {
    name: "Tunde O.",
    rating: 5,
    time: "a year ago",
    text: "Outstanding venue for weddings. The banquet hall can comfortably seat hundreds of guests. The air conditioning worked perfectly and the lighting created such a beautiful atmosphere. Highly recommended!",
    avatar: "TO",
    color: "from-red-500 to-rose-500",
  },
  {
    name: "Blessing I.",
    rating: 4,
    time: "a year ago",
    text: "Hosted my 50th birthday here. The team was super helpful with decorations and seating arrangement. Plenty of parking space so my guests had zero issues. The only downside is the signage — hard to locate on first visit.",
    avatar: "BI",
    color: "from-indigo-500 to-violet-500",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg
          key={s}
          className={`w-4 h-4 ${s <= count ? "star-filled" : "star-empty"}`}
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="relative py-28 overflow-hidden">
      {/* BG accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--surface)]/60 via-transparent to-[var(--surface)]/60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-[var(--gold)]" />
            <span className="text-[var(--gold)] text-sm font-semibold tracking-[0.2em] uppercase">
              Testimonials
            </span>
            <div className="h-px w-12 bg-[var(--gold)]" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold">
            What Our Clients <span className="text-gold-shimmer">Say</span>
          </h2>
          <p className="text-[var(--foreground)]/55 text-lg mt-4 max-w-lg mx-auto">
            Trusted by hundreds of happy clients for their most important events.
          </p>
        </div>

        {/* Summary Bar */}
        <div className="glass-gold rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 md:gap-12 mb-12 max-w-3xl mx-auto">
          <div className="flex flex-col items-center">
            <span className="font-serif text-6xl font-bold text-[var(--gold)]">4.2</span>
            <StarRating count={4} />
            <span className="text-sm text-[var(--foreground)]/55 mt-1">out of 5</span>
          </div>

          <div className="h-px md:h-16 md:w-px w-full bg-[var(--gold)]/20" />

          <div className="flex-1 text-center md:text-left">
            <p className="text-lg font-semibold text-[var(--foreground)]">
              66 Google Reviews
            </p>
            <p className="text-sm text-[var(--foreground)]/55 mt-1">
              Consistently rated for ample parking, excellent service, and
              versatile event spaces.
            </p>
            {/* Rating bars */}
            <div className="mt-4 space-y-1.5">
              {[
                { star: 5, pct: 55 },
                { star: 4, pct: 22 },
                { star: 3, pct: 12 },
                { star: 2, pct: 6 },
                { star: 1, pct: 5 },
              ].map((r) => (
                <div key={r.star} className="flex items-center gap-2 text-xs">
                  <span className="text-[var(--foreground)]/50 w-3">{r.star}</span>
                  <div className="flex-1 h-1.5 bg-[var(--surface-border)] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[var(--gold)] rounded-full transition-all duration-700"
                      style={{ width: `${r.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="glass rounded-2xl p-6 hover:border-[var(--gold)]/30 transition-all duration-300 hover:-translate-y-1 group"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-11 h-11 rounded-full bg-gradient-to-br ${r.color} flex items-center justify-center text-white text-sm font-bold shrink-0`}
                >
                  {r.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-[var(--foreground)] text-sm truncate">
                    {r.name}
                  </h4>
                  <p className="text-xs text-[var(--foreground)]/40">{r.time}</p>
                </div>
                {/* Google icon */}
                <svg className="w-5 h-5 text-[var(--foreground)]/25 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
              </div>

              <StarRating count={r.rating} />

              <p className="text-sm text-[var(--foreground)]/65 leading-relaxed mt-3">
                &ldquo;{r.text}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
