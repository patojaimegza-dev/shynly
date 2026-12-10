export default function Hero({ onBook }: { onBook: () => void }) {
  return (
    <section
      className="text-white text-center px-6 py-24"
      style={{ background: "linear-gradient(135deg, var(--navy) 0%, #1e3a4f 100%)" }}
    >
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-6"
        style={{ background: "rgba(14,159,142,0.25)", border: "1px solid rgba(14,159,142,0.4)", color: "#5DD9CC" }}>
        <span className="w-2 h-2 rounded-full bg-[#5DD9CC] inline-block" />
        Now serving Dallas — Lower Greenville · M Streets · Uptown
      </div>

      <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-5 max-w-3xl mx-auto">
        Your home,{" "}
        <em className="not-italic" style={{ color: "var(--teal)" }}>spotless.</em>
        <br />Every time.
      </h1>

      <p className="text-lg text-white/70 max-w-lg mx-auto mb-9">
        Vetted, experienced cleaners. Transparent pricing. Book in minutes — no contracts, no surprises.
      </p>

      <div className="flex flex-wrap gap-3 justify-center">
        <button
          onClick={onBook}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg text-white font-semibold text-base transition-all hover:-translate-y-0.5"
          style={{ background: "var(--teal)" }}
          onMouseEnter={e => (e.currentTarget.style.background = "var(--teal-dark)")}
          onMouseLeave={e => (e.currentTarget.style.background = "var(--teal)")}
        >
          Get a free quote →
        </button>
        <a
          href="#how-it-works"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg font-semibold text-base text-white transition-all"
          style={{ border: "1.5px solid rgba(255,255,255,0.35)" }}
          onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.7)")}
          onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.35)")}
        >
          See how it works
        </a>
      </div>

      <div className="flex flex-wrap justify-center gap-10 mt-16">
        {[
          { num: "100%", label: "Vetted cleaners" },
          { num: "$0", label: "Booking fees" },
          { num: "48hr", label: "Satisfaction guarantee" },
          { num: "70%", label: "Goes to your cleaner" },
        ].map(s => (
          <div key={s.label} className="text-center">
            <div className="text-3xl font-bold text-white">{s.num}</div>
            <div className="text-sm text-white/50 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
