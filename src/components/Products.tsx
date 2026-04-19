import AnimateOnScroll from "./AnimateOnScroll";

const products = [
  {
    icon: "💊",
    category: "Supplements",
    title: "Premium Health & Wellness",
    desc: "Science-backed formulations including protein blends, vitamins, minerals, and functional supplements. GMP-certified, third-party tested.",
    tags: ["Protein", "Vitamins", "Pre-Workout", "Probiotics", "Collagen"],
    color: "rgba(185,146,59,0.1)",
    border: "rgba(185,146,59,0.25)",
  },
  {
    icon: "🛒",
    category: "Consumer Goods",
    title: "Everyday E-Com Products",
    desc: "High-demand consumer products across beauty, home, fitness, and lifestyle categories — optimized for Amazon, Shopify, and DTC channels.",
    tags: ["Beauty", "Home", "Fitness", "Lifestyle", "Trending"],
    color: "rgba(185,146,59,0.06)",
    border: "rgba(185,146,59,0.18)",
  },
  {
    icon: "🌿",
    category: "Natural & Organic",
    title: "Clean-Label Products",
    desc: "Natural, organic, and clean-label products for the health-conscious consumer. From plant-based supplements to eco-friendly goods.",
    tags: ["Organic", "Plant-Based", "Non-GMO", "Vegan", "Clean Label"],
    color: "rgba(185,146,59,0.08)",
    border: "rgba(185,146,59,0.2)",
  },
  {
    icon: "📦",
    category: "Private Label",
    title: "White-Label & Private Label",
    desc: "Full-service private label solutions — from formulation and sourcing to packaging design and e-commerce launch strategy.",
    tags: ["Formulation", "Packaging", "Branding", "Launch", "Fulfillment"],
    color: "rgba(185,146,59,0.07)",
    border: "rgba(185,146,59,0.18)",
  },
];

export default function Products() {
  return (
    <section id="products" className="py-24 relative overflow-hidden">
      <div
        className="absolute right-0 top-1/3 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(185,146,59,0.06) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <AnimateOnScroll className="text-center mb-16">
          <p className="section-label mb-4">What We Offer</p>
          <h2 className="font-['Fraunces'] text-4xl md:text-5xl font-black leading-tight mb-5">
            Products Built to <span className="gold-text">Perform</span>
          </h2>
          <p className="text-[rgba(255,255,255,0.55)] text-lg max-w-2xl mx-auto leading-relaxed">
            From concept to customer — we develop, brand, and scale products across
            multiple e-commerce categories with proven market demand.
          </p>
        </AnimateOnScroll>

        <div className="grid md:grid-cols-2 gap-6">
          {products.map((p, i) => (
            <AnimateOnScroll key={p.title} delay={i * 100}>
              <div
                className="glass-card rounded-3xl p-8 h-full"
                style={{ background: p.color, borderColor: p.border }}
              >
                <div className="flex items-start gap-4 mb-5">
                  <div className="text-5xl shrink-0 leading-none">{p.icon}</div>
                  <div>
                    <span className="section-label text-[0.68rem]">{p.category}</span>
                    <h3 className="font-['Fraunces'] text-white font-700 text-xl mt-1">
                      {p.title}
                    </h3>
                  </div>
                </div>

                <p className="text-[rgba(255,255,255,0.6)] text-base leading-relaxed mb-6">
                  {p.desc}
                </p>

                <div className="flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="badge-pill px-3 py-1 rounded-full text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
