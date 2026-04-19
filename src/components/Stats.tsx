"use client";
import { useEffect, useRef, useState } from "react";

interface Stat {
  target: number;
  suffix: string;
  label: string;
  prefix?: string;
  description: string;
}

const stats: Stat[] = [
  {
    prefix: "",
    target: 50000,
    suffix: "+",
    label: "Happy Customers",
    description: "Repeat buyers who trust our products",
  },
  {
    prefix: "",
    target: 5,
    suffix: "+",
    label: "Years Experience",
    description: "Deep e-commerce expertise since 2019",
  },
  {
    prefix: "",
    target: 12,
    suffix: "+",
    label: "Product Lines",
    description: "Across supplements & consumer goods",
  },
  {
    prefix: "",
    target: 98,
    suffix: "%",
    label: "Satisfaction Rate",
    description: "Based on post-purchase feedback",
  },
];

function Counter({ target, suffix, prefix = "" }: { target: number; suffix: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const steps = 60;
          const step = target / steps;
          let current = 0;
          const interval = setInterval(() => {
            current += step;
            if (current >= target) {
              setCount(target);
              clearInterval(interval);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="py-16 relative overflow-hidden">
      <div className="glow-divider mb-0" />

      <div className="relative bg-[rgba(45,26,8,0.5)] backdrop-blur-sm border-y border-[rgba(185,146,59,0.12)] py-16">
        {/* Glow center */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 100% at 50% 50%, rgba(185,146,59,0.06) 0%, transparent 70%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className="text-center group"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div
                  className="font-['Fraunces'] font-black text-4xl md:text-5xl gold-text stat-glow mb-2"
                  style={{ animationDelay: `${i * 0.5}s` }}
                >
                  <Counter target={s.target} suffix={s.suffix} prefix={s.prefix} />
                </div>
                <div className="text-white font-semibold text-base mb-1">{s.label}</div>
                <div className="text-[rgba(255,255,255,0.4)] text-sm leading-snug">
                  {s.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="glow-divider" />
    </section>
  );
}
