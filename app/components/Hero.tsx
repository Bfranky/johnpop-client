"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function Hero() {
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = particlesRef.current;
    if (!container) return;
    // Create floating particles
    for (let i = 0; i < 18; i++) {
      const p = document.createElement("div");
      const size = Math.random() * 60 + 20;
      p.className = "particle";
      p.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: float ${4 + Math.random() * 4}s ease-in-out ${Math.random() * 4}s infinite;
        opacity: ${0.04 + Math.random() * 0.08};
      `;
      container.appendChild(p);
    }
    return () => { if (container) container.innerHTML = ""; };
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.png"
          alt="Johnpop Event Center grand ballroom"
          fill
          priority
          className="object-cover object-center"
          quality={90}
        />
        {/* Multi-layer overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--background)]/95 via-[var(--background)]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-[var(--background)]/40" />
      </div>

      {/* Floating Particles */}
      <div ref={particlesRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* Decorative spinning ring */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 hidden xl:block z-0 opacity-10">
        <div
          className="w-[520px] h-[520px] rounded-full border border-[var(--gold)] animate-spin-slow"
          style={{ animationDuration: "20s" }}
        />
        <div
          className="absolute inset-8 rounded-full border border-[var(--gold-light)]"
          style={{ animation: "spin-slow 14s linear infinite reverse" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 pt-40">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass-gold rounded-full px-4 py-2 mb-6 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-[var(--gold)] animate-pulse" />
            <span className="text-[var(--gold)] text-sm font-medium tracking-wider">
              Premier Event Venue · Ota, Ogun State
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] mb-6 animate-slide-up delay-100">
            Where Every{" "}
            <span className="text-gold-shimmer">Celebration</span>{" "}
            Becomes a{" "}
            <span className="italic">Memory</span>
          </h1>

          {/* Subheading */}
          <p className="text-[var(--foreground)]/70 text-lg md:text-xl leading-relaxed mb-10 max-w-xl animate-slide-up delay-200">
            From intimate birthday parties to grand weddings and corporate
            events — Johnpop Event Center delivers excellence with ample
            parking, both indoor banquet hall and open-space settings.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 animate-slide-up delay-300">
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-3 bg-[var(--gold)] hover:bg-[var(--gold-light)] text-[var(--background)] font-semibold text-base px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[var(--gold)]/40 btn-gold-pulse"
            >
              <span>Book Your Event</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
            <a
              href="#gallery"
              className="inline-flex items-center gap-3 glass-gold text-[var(--gold)] font-semibold text-base px-8 py-4 rounded-full transition-all duration-300 hover:bg-[var(--gold-muted)] hover:scale-105"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M2.25 20.25h19.5M3.75 3.75h16.5A1.5 1.5 0 0121.75 5.25v13.5a1.5 1.5 0 01-1.5 1.5H3.75a1.5 1.5 0 01-1.5-1.5V5.25a1.5 1.5 0 011.5-1.5z" />
              </svg>
              View Gallery
            </a>
          </div>

          {/* Stats Row */}
          <div className="flex gap-8 mt-14 animate-slide-up delay-400">
            {[
              { value: "4.2★", label: "Google Rating" },
              { value: "66+", label: "Happy Reviews" },
              { value: "24/7", label: "Open Always" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-serif text-3xl font-bold text-[var(--gold)]">{stat.value}</span>
                <span className="text-xs text-[var(--foreground)]/50 tracking-wide mt-0.5">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-float">
        <span className="text-[10px] text-[var(--foreground)]/40 tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[var(--gold)] to-transparent" />
      </div>
    </section>
  );
}
