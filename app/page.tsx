export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* NAV */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-[#21262d]">
        <span className="text-[#58a6ff] font-bold text-xl tracking-tight">✈ FlightFolio</span>
        <a
          href={checkoutUrl}
          className="bg-[#58a6ff] text-[#0d1117] font-semibold px-4 py-2 rounded-lg text-sm hover:bg-[#79b8ff] transition-colors"
        >
          Get Started
        </a>
      </nav>

      {/* HERO */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <div className="inline-block bg-[#161b22] border border-[#21262d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6">
          For Pilots, By Pilots
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Turn Your Logbook Into a{" "}
          <span className="text-[#58a6ff]">Stunning Portfolio</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Upload your CSV or Excel logbook and instantly get interactive flight maps, analytics dashboards, and exportable PDF portfolios — built to impress airlines and advance your career.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] text-[#0d1117] font-bold px-8 py-4 rounded-xl text-lg hover:bg-[#79b8ff] transition-colors shadow-lg"
          >
            Start Free Trial — $29/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] text-[#c9d1d9] font-semibold px-8 py-4 rounded-xl text-lg hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors"
          >
            Learn More
          </a>
        </div>

        {/* FEATURE PILLS */}
        <div className="flex flex-wrap justify-center gap-3 mt-12">
          {["Interactive Flight Maps", "Analytics Dashboard", "PDF Export", "CSV & Excel Upload", "Career Portfolio"].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#21262d] text-[#8b949e] text-sm px-4 py-2 rounded-full">
              {f}
            </span>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="max-w-md mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-xl">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Pilot</div>
          <div className="text-5xl font-extrabold text-white mb-1">$29</div>
          <div className="text-[#8b949e] mb-6">per month · cancel anytime</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited logbook uploads",
              "Interactive Mapbox flight paths",
              "Chart.js analytics dashboard",
              "Exportable PDF portfolio",
              "Priority support",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] text-[#0d1117] font-bold py-4 rounded-xl text-lg hover:bg-[#79b8ff] transition-colors"
          >
            Subscribe Now
          </a>
          <p className="text-[#8b949e] text-xs mt-4">Secure checkout via Lemon Squeezy</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "What logbook formats are supported?",
              a: "FlightFolio accepts CSV and Excel (.xlsx) exports from all major logbook apps including ForeFlight, Logbook Pro, and MyFlightbook.",
            },
            {
              q: "Can I share my portfolio with airlines?",
              a: "Yes. Every portfolio generates a shareable link and a downloadable PDF formatted to professional aviation hiring standards.",
            },
            {
              q: "Is my flight data secure?",
              a: "Absolutely. Your data is encrypted at rest and in transit. We never share your logbook data with third parties.",
            },
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#21262d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#21262d] text-center py-8 text-[#8b949e] text-sm">
        © {new Date().getFullYear()} FlightFolio. All rights reserved.
      </footer>
    </main>
  );
}
