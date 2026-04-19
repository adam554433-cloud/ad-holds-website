import AnimateOnScroll from "./AnimateOnScroll";

const values = [
  {
    icon: "🎯",
    title: "Results-Driven",
    desc: "Every product decision is backed by data, market research, and proven e-commerce performance metrics.",
  },
  {
    icon: "🤝",
    title: "Long-Term Partnerships",
    desc: "We build lasting relationships with manufacturers based on trust, transparency, and mutual growth.",
  },
  {
    icon: "⚡",
    title: "Agile & Fast",
    desc: "Our lean team moves quickly from concept to launch, minimizing time-to-market without sacrificing quality.",
  },
  {
    icon: "🌿",
    title: "Quality Obsessed",
    desc: "Premium ingredients, rigorous testing, and uncompromising standards across every product category.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Subtle side glow */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(185,146,59,0.08) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — story */}
          <AnimateOnScroll direction="left">
            <p className="section-label mb-4">Our Story</p>
            <h2 className="font-['Fraunces'] text-4xl md:text-5xl font-black leading-tight mb-6">
              Built on <span className="gold-text">Trust,</span>
              <br />
              Driven by <span className="gold-text">Results</span>
            </h2>
            <p className="text-[rgba(255,255,255,0.65)] text-lg leading-relaxed mb-5">
              AD Holds LLC was founded with a single mission: to bridge the gap between
              premium manufacturers and modern consumers through the power of e-commerce.
              Over the past five years, we&apos;ve built a robust product ecosystem —
              from everyday consumer goods to science-backed supplements — reaching more
              than 50,000 loyal customers.
            </p>
            <p className="text-[rgba(255,255,255,0.65)] text-lg leading-relaxed mb-8">
              Our edge is our end-to-end expertise. We handle product development,
              sourcing, branding, e-commerce strategy, and customer acquisition, so our
              manufacturing partners can focus on what they do best: crafting exceptional
              products at scale.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl btn-gold flex items-center justify-center text-lg font-black shrink-0">
                AD
              </div>
              <div>
                <div className="font-['Fraunces'] text-white font-700 text-base">Adam — Founder, AD Holds LLC</div>
                <div className="text-[rgba(255,255,255,0.45)] text-sm">5+ years building e-commerce brands</div>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Right — values grid */}
          <AnimateOnScroll direction="right" delay={150}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {values.map((v, i) => (
                <AnimateOnScroll key={v.title} delay={i * 80}>
                  <div className="glass-card rounded-2xl p-6">
                    <div className="text-3xl mb-3">{v.icon}</div>
                    <h3 className="font-['Fraunces'] text-white font-700 text-lg mb-2">
                      {v.title}
                    </h3>
                    <p className="text-[rgba(255,255,255,0.55)] text-sm leading-relaxed">
                      {v.desc}
                    </p>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
