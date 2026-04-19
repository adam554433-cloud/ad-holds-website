import AnimateOnScroll from "./AnimateOnScroll";

const steps = [
  {
    number: "01",
    title: "Discovery Call",
    desc: "We learn about your product, capacity, certifications, and pricing. Zero obligation — just an honest conversation.",
    icon: "💬",
  },
  {
    number: "02",
    title: "Product Evaluation",
    desc: "Our team evaluates market fit, demand, and positioning. We bring data, not guesswork.",
    icon: "🔬",
  },
  {
    number: "03",
    title: "Sampling & Testing",
    desc: "We request samples, test quality rigorously, and ensure everything meets our customer standards.",
    icon: "✅",
  },
  {
    number: "04",
    title: "Agreement & Onboarding",
    desc: "Clear terms, transparent pricing, and a smooth onboarding process. We handle compliance and documentation.",
    icon: "📋",
  },
  {
    number: "05",
    title: "Launch & Scale",
    desc: "We list, market, and sell your product across our e-commerce channels — then scale what works.",
    icon: "🚀",
  },
];

export default function HowWeWork() {
  return (
    <section id="process" className="py-24 relative overflow-hidden">
      <div className="glow-divider mb-16" />

      <div className="max-w-7xl mx-auto px-6">
        <AnimateOnScroll className="text-center mb-16">
          <p className="section-label mb-4">Our Process</p>
          <h2 className="font-['Fraunces'] text-4xl md:text-5xl font-black leading-tight mb-5">
            How We <span className="gold-text">Work Together</span>
          </h2>
          <p className="text-[rgba(255,255,255,0.55)] text-lg max-w-xl mx-auto">
            A simple, proven process built on clarity and mutual respect — from first call to first sale.
          </p>
        </AnimateOnScroll>

        {/* Desktop timeline */}
        <div className="hidden lg:block relative">
          {/* Horizontal line */}
          <div
            className="absolute top-8 left-0 right-0 h-px"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(185,146,59,0.4) 15%, rgba(185,146,59,0.4) 85%, transparent)",
            }}
          />

          <div className="grid grid-cols-5 gap-4 relative">
            {steps.map((step, i) => (
              <AnimateOnScroll key={step.number} delay={i * 120}>
                <div className="flex flex-col items-center text-center pt-0">
                  {/* Dot on line */}
                  <div className="relative mb-6">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl relative z-10"
                      style={{
                        background: "rgba(185,146,59,0.12)",
                        border: "1px solid rgba(185,146,59,0.3)",
                        boxShadow: "0 0 20px rgba(185,146,59,0.15)",
                      }}
                    >
                      {step.icon}
                    </div>
                  </div>
                  <div className="section-label text-[0.7rem] mb-1">{step.number}</div>
                  <h3 className="font-['Fraunces'] text-white font-700 text-base mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[rgba(255,255,255,0.5)] text-sm leading-snug">
                    {step.desc}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>

        {/* Mobile timeline */}
        <div className="lg:hidden relative pl-8">
          {/* Vertical line */}
          <div
            className="absolute left-3 top-0 bottom-0 w-px"
            style={{ background: "linear-gradient(180deg, rgba(185,146,59,0.5), rgba(185,146,59,0.1))" }}
          />

          <div className="flex flex-col gap-8">
            {steps.map((step, i) => (
              <AnimateOnScroll key={step.number} delay={i * 100}>
                <div className="flex gap-5 items-start relative">
                  {/* Dot */}
                  <div
                    className="absolute -left-[1.35rem] w-4 h-4 rounded-full shrink-0 mt-1"
                    style={{
                      background: "#B9923B",
                      boxShadow: "0 0 12px rgba(185,146,59,0.6)",
                    }}
                  />
                  <div className="text-3xl shrink-0 ml-2">{step.icon}</div>
                  <div>
                    <div className="section-label text-[0.65rem] mb-1">{step.number}</div>
                    <h3 className="font-['Fraunces'] text-white font-700 text-lg mb-2">
                      {step.title}
                    </h3>
                    <p className="text-[rgba(255,255,255,0.55)] text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </div>

      <div className="glow-divider mt-16" />
    </section>
  );
}
