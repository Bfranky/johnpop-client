"use client";

import Image from "next/image";
import { useState } from "react";

const images = [
  { src: "/hero.png",    alt: "Grand ballroom setup",           tag: "Banquet Hall" },
  { src: "/outdoor.png", alt: "Outdoor garden event space",     tag: "Outdoor Space" },
  { src: "/wedding.png", alt: "Elegant wedding reception",      tag: "Weddings" },
  { src: "/hero.png",    alt: "Evening gala ballroom lighting",  tag: "Gala Night" },
  { src: "/outdoor.png", alt: "Open-air celebration setup",      tag: "Celebrations" },
  { src: "/wedding.png", alt: "Reception table arrangement",     tag: "Receptions" },
];

export default function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <>
      <section id="gallery" className="relative py-28 overflow-hidden">
        {/* Background glow */}
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-[var(--gold)]/5 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-12 bg-[var(--gold)]" />
              <span className="text-[var(--gold)] text-sm font-semibold tracking-[0.2em] uppercase">
                Gallery
              </span>
              <div className="h-px w-12 bg-[var(--gold)]" />
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold">
              A Glimpse of <span className="text-gold-shimmer">Excellence</span>
            </h2>
            <p className="text-[var(--foreground)]/55 text-lg mt-4 max-w-lg mx-auto">
              Explore our stunning venues and see why hundreds of clients trust
              us with their most important celebrations.
            </p>
          </div>

          {/* Masonry-style Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {images.map((img, i) => (
              <div
                key={i}
                onClick={() => setSelected(i)}
                className={`group relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-[var(--gold)]/10 ${
                  i === 0 ? "md:row-span-2 min-h-[300px] md:min-h-[500px]" : "min-h-[240px]"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

                {/* Tag */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between opacity-0 group-hover:opacity-100 transition-all duration-400 translate-y-4 group-hover:translate-y-0">
                  <span className="glass-gold rounded-full px-3 py-1.5 text-xs font-semibold text-[var(--gold)]">
                    {img.tag}
                  </span>
                  <span className="glass rounded-full w-9 h-9 flex items-center justify-center text-[var(--foreground)]">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                    </svg>
                  </span>
                </div>

                {/* Border shimmer on hover */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-[var(--gold)]/30 rounded-2xl transition-colors duration-400 pointer-events-none" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selected !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-6"
          onClick={() => setSelected(null)}
        >
          <div className="relative max-w-5xl w-full max-h-[85vh] rounded-2xl overflow-hidden animate-fade-in">
            <Image
              src={images[selected].src}
              alt={images[selected].alt}
              width={1200}
              height={800}
              className="w-full h-full object-contain"
            />
            <div className="absolute top-4 right-4 glass rounded-full w-10 h-10 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <div className="absolute bottom-4 left-4 glass-gold rounded-full px-4 py-2 text-sm font-semibold text-[var(--gold)]">
              {images[selected].tag}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
