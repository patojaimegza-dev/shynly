const services = [
  {
    icon: "🧹",
    iconBg: "#E6F7F5",
    title: "Standard Clean",
    tag: "Most popular",
    tagStyle: { background: "#E6F7F5", color: "var(--teal-dark)" },
    desc: "Your regular maintenance clean. Keep your home consistently fresh week after week.",
    includes: [
      "All rooms vacuumed & mopped",
      "Bathrooms scrubbed & sanitized",
      "Kitchen surfaces & appliance exteriors",
      "Dusting throughout",
      "Trash emptied",
    ],
    priceFrom: "$96",
    priceLabel: "/ visit (1BR)",
  },
  {
    icon: "✨",
    iconBg: "#FFF3E0",
    title: "Deep Clean",
    tag: "Thorough",
    tagStyle: { background: "#FFF3E0", color: "#E65100" },
    desc: "Everything in a standard clean, plus the spots that rarely get attention.",
    includes: [
      "Everything in Standard",
      "Inside oven & refrigerator",
      "Baseboards & door frames",
      "Window sills & blinds",
      "Cabinet fronts & interiors",
    ],
    priceFrom: "$144",
    priceLabel: "/ visit (1BR)",
  },
  {
    icon: "📦",
    iconBg: "#EDE7F6",
    title: "Move-Out Clean",
    tag: "Complete",
    tagStyle: { background: "#EDE7F6", color: "#4527A0" },
    desc: "Get your full deposit back. We clean to landlord and rental inspection standards.",
    includes: [
      "Everything in Deep Clean",
      "Inside all cabinets & drawers",
      "Walls spot-cleaned",
      "Garage & laundry area",
      "Deposit-ready guarantee",
    ],
    priceFrom: "$168",
    priceLabel: "/ visit (1BR)",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--teal)" }}>Services</p>
        <h2 className="text-4xl font-bold tracking-tight mb-3" style={{ color: "var(--navy)" }}>Pick the right clean</h2>
        <p className="text-gray-500 text-lg mb-12">Every service uses eco-friendly products. You can also add extras at checkout.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map(s => (
            <div key={s.title} className="rounded-xl border border-gray-200 hover:shadow-lg transition-all hover:-translate-y-0.5 overflow-hidden">
              <div className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl" style={{ background: s.iconBg }}>
                  {s.icon}
                </div>
                <div>
                  <div className="font-semibold text-lg" style={{ color: "var(--navy)" }}>{s.title}</div>
                  <span className="text-xs font-medium px-2.5 py-0.5 rounded-full" style={s.tagStyle}>{s.tag}</span>
                </div>
              </div>
              <div className="px-6 pb-6">
                <p className="text-sm text-gray-500 mb-4">{s.desc}</p>
                <ul className="flex flex-col gap-2">
                  {s.includes.map(item => (
                    <li key={item} className="text-sm text-gray-700 flex items-start gap-2">
                      <span className="font-bold mt-0.5" style={{ color: "var(--teal)" }}>✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 pt-4 border-t border-gray-100 flex items-baseline gap-1.5">
                  <span className="text-xs text-gray-400">From</span>
                  <span className="text-2xl font-bold" style={{ color: "var(--navy)" }}>{s.priceFrom}</span>
                  <span className="text-sm text-gray-400">{s.priceLabel}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
