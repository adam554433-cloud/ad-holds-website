"use client";
import { useEffect, useRef } from "react";
import Particles from "./Particles";

export default function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = headlineRef.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.transition = "opacity 0.9s ease, transform 0.9s ease";
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      });
    });
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden noise-overlay grid-lines">
      {/* Deep radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(185,146,59,0.12) 0%, transparent 70%)",
        }}
      />

      <Particles count={32} />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 badge-pill px-4 py-2 rounded-full mb-8">
          <span className="w-2 h-2 rounded-full bg-[#B9923B] animate-pulse" />
          Trusted by 50,000+ Customers Worldwide
        </div>

        {/* Headline */}
        <h1
          ref={headlineRef}
          className="text-5xl md:text-7xl lg:text-8xl font-['Fraunces'] font-black leading-[1.05] tracking-tight mb-6"
        >
          Your Trusted
          <br />
          <span className="gold-text">E-Commerce</span>
          <br />
          Growth Partner
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-[rgba(255,255,255,0.65)] max-w-2xl mx-auto mb-10 leading-relaxed page-fade" style={{ animationDelay: "0.2s" }}>
          AD Holds LLC develops and scales premium consumer products &amp; supplements
          across e-commerce channels — with a 5-year track record of delivering
          results manufacturers can count on.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 page-fade" style={{ animationDelay: "0.4s" }}>
          <a
            href="#contact"
            className="btn-gold px-8 py-4 rounded-2xl text-base inline-block"
          >
            Partner With Us
          </a>
          <a
            href="#about"
            className="btn-outline px-8 py-4 rounded-2xl text-base inline-block"
          >
            Learn More
          </a>
        </div>

        {/* Trust row */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-14 page-fade" style={{ animationDelay: "0.6s" }}>
          {[
            { value: "50K+", label: "Happy Customers" },
            { value: "5+", label: "Years in Business" },
            { value: "Multiple", label: "Product Lines" },
            { value: "100%", label: "E-Com Focused" },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-3">
              <div className="text-center">
                <div className="text-[#B9923B] font-['Fraunces'] font-900 text-2xl leading-none">
                  {s.value}
                </div>
                <div className="text-[rgba(255,255,255,0.45)] text-xs mt-0.5 font-medium">
                  {s.label}
                </div>
              </div>
              <div className="w-px h-8 bg-[rgba(185,146,59,0.2)] last:hidden" />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-[#1B0D02] pointer-events-none" />
    </section>
  );
}
