const extras = [
  { icon: "🐾", name: "Pet hair treatment", price: "+$20 / visit" },
  { icon: "🪟", name: "Interior windows", price: "Coming soon" },
  { icon: "🫁", name: "Eco products upgrade", price: "Coming soon" },
  { icon: "🧺", name: "Laundry fold & put away", price: "Coming soon" },
];

export default function Extras() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--teal)" }}>Add-Ons</p>
        <h2 className="text-4xl font-bold tracking-tight mb-3" style={{ color: "var(--navy)" }}>Customize your clean</h2>
        <p className="text-gray-500 text-lg mb-10">Add extras to any booking. Priced transparently — no negotiating.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {extras.map(e => (
            <div key={e.name} className="flex items-center gap-3 p-5 bg-white border border-gray-200 rounded-xl">
              <span className="text-2xl flex-shrink-0">{e.icon}</span>
              <div>
                <div className="text-sm font-medium" style={{ color: "var(--navy)" }}>{e.name}</div>
                <div className="text-sm font-semibold mt-0.5" style={{ color: "var(--teal-dark)" }}>{e.price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
