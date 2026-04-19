const navLinks = [
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Why Us", href: "#why-us" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden pt-16 pb-8">
      <div className="glow-divider mb-12" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg btn-gold flex items-center justify-center text-sm font-black shrink-0">
                AD
              </div>
              <span className="font-['Fraunces'] font-700 text-xl text-white">
                AD <span className="gold-text-sm">Holds</span> LLC
              </span>
            </div>
            <p className="text-[rgba(255,255,255,0.45)] text-sm leading-relaxed max-w-xs">
              Your trusted e-commerce growth partner — building premium products
              and lasting partnerships since 2019.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <div className="section-label mb-5">Navigation</div>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-[rgba(255,255,255,0.5)] hover:text-[#B9923B] text-sm transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="section-label mb-5">Contact</div>
            <div className="space-y-3">
              <div>
                <div className="text-[rgba(255,255,255,0.3)] text-xs mb-0.5">Email</div>
                <a
                  href="mailto:adam554433@gmail.com"
                  className="text-[#E5D5BF] hover:text-[#B9923B] text-sm transition-colors"
                >
                  adam554433@gmail.com
                </a>
              </div>
              <div>
                <div className="text-[rgba(255,255,255,0.3)] text-xs mb-0.5">Location</div>
                <div className="text-[#E5D5BF] text-sm">United States</div>
              </div>
            </div>
          </div>
        </div>

        <div className="glow-divider mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[rgba(255,255,255,0.3)] text-xs">
          <div>© 2024 AD Holds LLC. All rights reserved.</div>
          <div className="text-center">
            Built with precision for manufacturing partnerships.
          </div>
        </div>
      </div>
    </footer>
  );
}
