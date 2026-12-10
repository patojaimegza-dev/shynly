export default function CleanerCTA() {
  return (
    <section
      className="py-20 px-6 text-white text-center"
      style={{ background: "linear-gradient(135deg, var(--navy) 0%, #1e3a4f 100%)" }}
    >
      <div className="max-w-2xl mx-auto">
        <h2 className="text-4xl font-bold mb-4">Are you a professional cleaner?</h2>
        <p className="text-lg text-white/70 mb-8">
          Join Shynly and earn more. Keep 70% of every job. We handle the clients, you do the work.
        </p>
        <div className="flex flex-wrap justify-center gap-8 mb-9">
          {[
            "Flexible schedule — you pick your hours",
            "70% of every job, 100% of tips",
            "Your experience gets you approved faster",
          ].map(b => (
            <span key={b} className="text-sm text-white/80 flex items-center gap-2">
              <span style={{ color: "#5DD9CC", fontWeight: 700 }}>✓</span> {b}
            </span>
          ))}
        </div>
        <a
          href="/apply"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg text-white font-semibold text-base transition-all hover:-translate-y-0.5"
          style={{ background: "var(--teal)" }}
          onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = "var(--teal-dark)")}
          onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = "var(--teal)")}
        >
          Apply to join →
        </a>
      </div>
    </section>
  );
}
