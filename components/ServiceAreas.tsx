const zones = [
  {
    tier: "⭐ Luxury tier · +15%",
    tierColor: "#F57F17",
    title: "Highland Park & Park Cities",
    neighborhoods: "75205, 75209, 75219 (Uptown), 75220, 75225, 75229, 75230",
  },
  {
    tier: "🏡 Standard tier",
    tierColor: "var(--teal-dark)",
    title: "Lower Greenville · M Streets · East Dallas",
    neighborhoods: "75206, 75214, 75218, 75228, 75238 — our launch neighborhoods",
  },
  {
    tier: "🏡 Standard tier",
    tierColor: "var(--teal-dark)",
    title: "North Dallas · Preston Hollow",
    neighborhoods: "75248, 75252, 75254, 75231, 75235, 75247",
  },
  {
    tier: "💚 Value tier · −10%",
    tierColor: "#6B7280",
    title: "Garland · Mesquite · South Dallas",
    neighborhoods: "75040–75044, 75149–75150, 75210–75212, 75215–75217",
  },
];

export default function ServiceAreas({ onContact }: { onContact: () => void }) {
  return (
    <section id="areas" className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--teal)" }}>Service areas</p>
        <h2 className="text-4xl font-bold tracking-tight mb-3" style={{ color: "var(--navy)" }}>Serving Dallas neighborhoods</h2>
        <p className="text-gray-500 text-lg mb-12">We're starting in the areas we know best and expanding rapidly.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {zones.map(z => (
            <div key={z.title} className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="text-xs font-bold tracking-wide uppercase mb-2.5" style={{ color: z.tierColor }}>{z.tier}</div>
              <h3 className="font-semibold text-base mb-1.5" style={{ color: "var(--navy)" }}>{z.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{z.neighborhoods}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-gray-500">
          Don&apos;t see your area?{" "}
          <button onClick={onContact} className="underline" style={{ color: "var(--teal)" }}>
            Contact us
          </button>{" "}
          — we may still be able to serve you.
        </p>
      </div>
    </section>
  );
}
