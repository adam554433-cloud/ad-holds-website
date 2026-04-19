"use client";
import { useState, FormEvent } from "react";
import AnimateOnScroll from "./AnimateOnScroll";

interface FormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormData>({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(185,146,59,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <AnimateOnScroll className="text-center mb-16">
          <p className="section-label mb-4">Get In Touch</p>
          <h2 className="font-['Fraunces'] text-4xl md:text-5xl font-black leading-tight mb-5">
            Let&apos;s Build Something <span className="gold-text">Together</span>
          </h2>
          <p className="text-[rgba(255,255,255,0.55)] text-lg max-w-xl mx-auto">
            Whether you&apos;re a manufacturer, supplier, or potential partner — we&apos;d love to hear from you.
          </p>
        </AnimateOnScroll>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — info */}
          <AnimateOnScroll direction="left">
            <div className="space-y-8">
              <div>
                <h3 className="font-['Fraunces'] text-2xl font-700 text-white mb-3">
                  AD Holds LLC
                </h3>
                <p className="text-[rgba(255,255,255,0.6)] leading-relaxed">
                  We respond to all partnership inquiries within 24 hours. For
                  manufacturing and supplier partnerships, include your product
                  category and MOQ in your message for fastest response.
                </p>
              </div>

              {/* Contact details */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: "rgba(185,146,59,0.1)",
                      border: "1px solid rgba(185,146,59,0.2)",
                    }}
                  >
                    <svg className="w-4 h-4 text-[#B9923B]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-[rgba(255,255,255,0.4)] text-xs section-label">Email</div>
                    <a
                      href="mailto:adam554433@gmail.com"
                      className="text-[#E5D5BF] hover:text-[#B9923B] transition-colors text-sm font-medium"
                    >
                      adam554433@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: "rgba(185,146,59,0.1)",
                      border: "1px solid rgba(185,146,59,0.2)",
                    }}
                  >
                    <svg className="w-4 h-4 text-[#B9923B]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-[rgba(255,255,255,0.4)] text-xs section-label">Location</div>
                    <div className="text-[#E5D5BF] text-sm font-medium">United States</div>
                  </div>
                </div>
              </div>

              {/* Social */}
              <div>
                <div className="section-label mb-3">Follow Us</div>
                <div className="flex gap-3">
                  {[
                    {
                      label: "LinkedIn",
                      href: "#",
                      icon: (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                      ),
                    },
                    {
                      label: "Instagram",
                      href: "#",
                      icon: (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                        </svg>
                      ),
                    },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-[#B9923B] transition-all hover:scale-110"
                      style={{
                        background: "rgba(185,146,59,0.1)",
                        border: "1px solid rgba(185,146,59,0.2)",
                      }}
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Right — form */}
          <AnimateOnScroll direction="right" delay={100}>
            <div
              className="glass-card rounded-3xl p-8"
              style={{ border: "1px solid rgba(185,146,59,0.2)" }}
            >
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                  <div className="w-16 h-16 rounded-2xl btn-gold flex items-center justify-center text-2xl">
                    ✓
                  </div>
                  <h3 className="font-['Fraunces'] text-2xl font-700 text-white">
                    Message Sent!
                  </h3>
                  <p className="text-[rgba(255,255,255,0.55)]">
                    Thanks for reaching out. We&apos;ll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="section-label text-[0.65rem] block mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="gold-input w-full px-4 py-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="section-label text-[0.65rem] block mb-2">
                        Company
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Company name"
                        className="gold-input w-full px-4 py-3 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="section-label text-[0.65rem] block mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="gold-input w-full px-4 py-3 text-sm"
                    />
                  </div>

                  <div>
                    <label className="section-label text-[0.65rem] block mb-2">
                      Phone (Optional)
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                      className="gold-input w-full px-4 py-3 text-sm"
                    />
                  </div>

                  <div>
                    <label className="section-label text-[0.65rem] block mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      required
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your products, capacity, and what partnership looks like for you..."
                      rows={5}
                      className="gold-input w-full px-4 py-3 text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-gold w-full py-4 rounded-2xl text-base disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {sending ? "Sending..." : "Send Message"}
                  </button>

                  <p className="text-[rgba(255,255,255,0.3)] text-xs text-center">
                    We respond within 24 hours. No spam, ever.
                  </p>
                </form>
              )}
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
