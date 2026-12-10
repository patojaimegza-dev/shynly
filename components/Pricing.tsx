const rows = [
  { size: "1 bedroom",  standard: "$96",  deep: "$144", moveout: "$168" },
  { size: "2 bedrooms", standard: "$128", deep: "$192", moveout: "$224" },
  { size: "3 bedrooms", standard: "$160", deep: "$240", moveout: "$280" },
  { size: "4+ bedrooms",standard: "$200", deep: "$300", moveout: "$350" },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--teal)" }}>Pricing</p>
        <h2 className="text-4xl font-bold tracking-tight mb-3" style={{ color: "var(--navy)" }}>Flat-rate pricing. No surprises.</h2>
        <p className="text-gray-500 text-lg mb-10">
          Prices based on home size. Tax (8.25%) added at checkout. Tips always go 100% to your cleaner.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[500px] bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Home size</th>
                <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Standard</th>
                <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Deep Clean</th>
                <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Move-Out</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={row.size} className={i < rows.length - 1 ? "border-b border-gray-100" : ""}>
                  <td className="px-6 py-4 font-medium" style={{ color: "var(--navy)" }}>{row.size}</td>
                  <td className="px-6 py-4 font-semibold" style={{ color: "var(--teal-dark)" }}>{row.standard}</td>
                  <td className="px-6 py-4 font-semibold" style={{ color: "var(--teal-dark)" }}>{row.deep}</td>
                  <td className="px-6 py-4 font-semibold" style={{ color: "var(--teal-dark)" }}>{row.moveout}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-5 p-4 bg-white border border-gray-200 rounded-xl flex flex-wrap gap-4 text-sm text-gray-500">
          <span>🏡 Prices shown for standard Dallas neighborhoods</span>
          <span>🌟 Luxury areas (Highland Park, Uptown): +15%</span>
          <span>💙 Pre-tax · 8.25% TX sales tax added at checkout</span>
        </div>
      </div>
    </section>
  );
}
