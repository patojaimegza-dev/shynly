"use client";

export default function Nav({ onBook }: { onBook: () => void }) {
  return (
    <div className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="text-[22px] font-bold tracking-tight" style={{ color: "var(--teal)" }}>
          Shyn<span className="text-[var(--navy)]">ly</span>
        </a>
        <ul className="hidden md:flex items-center gap-8 list-none">
          <li><a href="#how-it-works" className="text-gray-600 text-[15px] hover:text-[var(--teal)] transition-colors">How it works</a></li>
          <li><a href="#services" className="text-gray-600 text-[15px] hover:text-[var(--teal)] transition-colors">Services</a></li>
          <li><a href="#pricing" className="text-gray-600 text-[15px] hover:text-[var(--teal)] transition-colors">Pricing</a></li>
          <li><a href="#areas" className="text-gray-600 text-[15px] hover:text-[var(--teal)] transition-colors">Areas</a></li>
          <li>
            <button
              onClick={onBook}
              className="px-5 py-2 rounded-lg text-white text-sm font-semibold transition-colors"
              style={{ background: "var(--teal)" }}
              onMouseEnter={e => (e.currentTarget.style.background = "var(--teal-dark)")}
              onMouseLeave={e => (e.currentTarget.style.background = "var(--teal)")}
            >
              Book now
            </button>
          </li>
        </ul>
        <button
          onClick={onBook}
          className="md:hidden px-4 py-2 rounded-lg text-white text-sm font-semibold"
          style={{ background: "var(--teal)" }}
        >
          Book
        </button>
      </nav>
    </div>
  );
}
