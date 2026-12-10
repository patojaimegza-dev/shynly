const steps = [
  { n: 1, title: "Choose your service", desc: "Standard, deep clean, or move-out. Select your home size and preferred date." },
  { n: 2, title: "Get instant pricing", desc: "Transparent, flat-rate pricing. No hidden fees — the price you see includes everything." },
  { n: 3, title: "We match your cleaner", desc: "A vetted, experienced cleaner from your area confirms within hours." },
  { n: 4, title: "Enjoy your clean home", desc: "Not happy? We'll send another cleaner within 48 hours — at no extra charge." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--teal)" }}>Process</p>
        <h2 className="text-4xl font-bold tracking-tight mb-3" style={{ color: "var(--navy)" }}>Booked in 60 seconds</h2>
        <p className="text-gray-500 text-lg mb-12">No phone tag, no negotiating. Pick your service and we handle the rest.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map(s => (
            <div key={s.n} className="bg-white rounded-xl border border-gray-200 p-7">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm mb-4"
                style={{ background: "var(--teal)" }}
              >
                {s.n}
              </div>
              <h3 className="font-semibold text-[17px] mb-2" style={{ color: "var(--navy)" }}>{s.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
