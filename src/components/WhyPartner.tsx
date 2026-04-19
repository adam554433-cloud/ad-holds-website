import AnimateOnScroll from "./AnimateOnScroll";

const reasons = [
  {
    icon: "📈",
    title: "Proven Sales Volume",
    desc: "50,000+ customers and growing. We operate at scale, meaning consistent, large purchase orders — not one-off buys.",
  },
  {
    icon: "🏆",
    title: "5-Year Track Record",
    desc: "Half a decade of successful product launches, market expansions, and sustained customer relationships in e-commerce.",
  },
  {
    icon: "🔗",
    title: "End-to-End Operations",
    desc: "We manage everything: branding, listings, ads, customer service, and logistics — making us a seamless extension of your sales channel.",
  },
  {
    icon: "⚖️",
    title: "Reliability & Compliance",
    desc: "We operate to the highest standards — regulatory compliance, quality documentation, and transparent communication on every order.",
  },
  {
    icon: "🚀",
    title: "Fast Time-to-Market",
    desc: "Our streamlined launch process gets new SKUs from concept to live listing in weeks, not months — maximizing market timing.",
  },
  {
    icon: "🌐",
    title: "Multi-Channel Reach",
    desc: "Amazon, Shopify, TikTok Shop, DTC — we distribute across every major e-commerce platform for maximum product visibility.",
  },
];

export default function WhyPartner() {
  return (
    <section id="why-us" className="py-24 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(185,146,59,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <AnimateOnScroll className="text-center mb-16">
          <p className="section-label mb-4">Why Partner With Us</p>
          <h2 className="font-['Fraunces'] text-4xl md:text-5xl font-black leading-tight mb-5">
            The Manufacturer&apos;s
            <br />
            <span className="gold-text">Most Trusted</span> Partner
          </h2>
          <p className="text-[rgba(255,255,255,0.55)] text-lg max-w-2xl mx-auto leading-relaxed">
            We&apos;re not just a buyer — we&apos;re a long-term growth partner that invests in
            your product&apos;s success at every stage.
          </p>
        </AnimateOnScroll>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((r, i) => (
            <AnimateOnScroll key={r.title} delay={i * 90}>
              <div className="glass-card rounded-2xl p-7 h-full group">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: "rgba(185,146,59,0.1)",
                    border: "1px solid rgba(185,146,59,0.2)",
                  }}
                >
                  {r.icon}
                </div>
                <h3 className="font-['Fraunces'] text-white font-700 text-lg mb-3">
                  {r.title}
                </h3>
                <p className="text-[rgba(255,255,255,0.55)] text-sm leading-relaxed">
                  {r.desc}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        {/* CTA Banner */}
        <AnimateOnScroll delay={200}>
          <div
            className="mt-16 rounded-3xl p-10 text-center relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(185,146,59,0.15) 0%, rgba(159,121,37,0.1) 100%)",
              border: "1px solid rgba(185,146,59,0.25)",
            }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(185,146,59,0.08) 0%, transparent 70%)",
              }}
            />
            <div className="relative z-10">
              <h3 className="font-['Fraunces'] text-3xl md:text-4xl font-black text-white mb-4">
                Ready to Start a <span className="gold-text">Conversation?</span>
              </h3>
              <p className="text-[rgba(255,255,255,0.6)] text-lg mb-8 max-w-xl mx-auto">
                Whether you produce supplements, consumer goods, or specialty products — we&apos;d love to discuss how we can grow together.
              </p>
              <a href="#contact" className="btn-gold px-10 py-4 rounded-2xl text-base inline-block">
                Get in Touch
              </a>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
