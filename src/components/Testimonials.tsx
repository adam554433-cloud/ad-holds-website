import AnimateOnScroll from "./AnimateOnScroll";

const testimonials = [
  {
    name: "Marcus T.",
    role: "Director of Sales, NutraCo Labs",
    quote:
      "Working with AD Holds LLC has been one of the smoothest manufacturing partnerships we've had. They're professional, communicate clearly, and move fast. Three product launches in 18 months — all successful.",
    rating: 5,
    initials: "MT",
  },
  {
    name: "Sarah L.",
    role: "Owner, PureSource Manufacturing",
    quote:
      "What sets them apart is their e-commerce knowledge. They knew exactly how to position our products, and the order volume has been consistent and growing. Exactly the kind of partner we needed.",
    rating: 5,
    initials: "SL",
  },
  {
    name: "James R.",
    role: "VP Operations, HealthCore Products",
    quote:
      "AD Holds LLC brought scale we didn't expect from a partnership this new. Within six months, we were shipping 10x our initial forecast. They know how to execute.",
    rating: 5,
    initials: "JR",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4" viewBox="0 0 20 20" fill="#B9923B">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(185,146,59,0.06) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <AnimateOnScroll className="text-center mb-16">
          <p className="section-label mb-4">Partner Voices</p>
          <h2 className="font-['Fraunces'] text-4xl md:text-5xl font-black leading-tight mb-5">
            What Our Partners <span className="gold-text">Say</span>
          </h2>
          <p className="text-[rgba(255,255,255,0.55)] text-lg max-w-xl mx-auto">
            Real feedback from the manufacturers and suppliers we&apos;ve had the privilege of working with.
          </p>
        </AnimateOnScroll>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <AnimateOnScroll key={t.name} delay={i * 120}>
              <div className="glass-card rounded-3xl p-8 h-full flex flex-col">
                <Stars count={t.rating} />

                <blockquote className="text-[rgba(255,255,255,0.7)] text-base leading-relaxed mt-5 mb-6 flex-1 italic">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                <div className="flex items-center gap-3 mt-auto">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black shrink-0"
                    style={{
                      background: "linear-gradient(135deg, #B9923B, #9F7925)",
                      color: "#1B0D02",
                    }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{t.name}</div>
                    <div className="text-[rgba(255,255,255,0.4)] text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
