const items = [
  "Background-checked cleaners",
  "Experience verified before activation",
  "Instant WhatsApp confirmation",
  "Re-clean if you're not satisfied",
];

export default function TrustBar() {
  return (
    <div style={{ background: "var(--teal-light)", borderTop: "1px solid #C8EDE9" }} className="py-4 px-6">
      <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-6">
        {items.map(item => (
          <div key={item} className="flex items-center gap-2 text-sm font-medium" style={{ color: "var(--teal-dark)" }}>
            <span>✓</span> {item}
          </div>
        ))}
      </div>
    </div>
  );
}
