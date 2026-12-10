"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import BookingModal from "@/components/BookingModal";

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

const NEIGHBORHOODS = [
  "Lower Greenville", "M Streets", "Uptown", "Highland Park", "University Park",
  "Knox-Henderson", "East Dallas", "Lakewood", "Preston Hollow", "Park Cities",
  "North Dallas", "Addison", "Richardson", "Garland", "Mesquite",
];

const SERVICES = [
  {
    emoji: "🧹",
    title: "Standard Clean",
    tag: "Most popular",
    desc: "Regular maintenance to keep your home consistently fresh.",
    items: ["Vacuumed & mopped floors", "Bathrooms scrubbed", "Kitchen surfaces", "Dusting throughout"],
    from: "$96",
    per: "1BR",
    accent: "#4DDBAA",
  },
  {
    emoji: "✨",
    title: "Deep Clean",
    tag: "Thorough",
    desc: "Every corner, every surface. The clean your home deserves.",
    items: ["Everything in Standard", "Inside oven & fridge", "Baseboards & blinds", "Cabinet interiors"],
    from: "$144",
    per: "1BR",
    accent: "#F5C642",
  },
  {
    emoji: "📦",
    title: "Move-Out Clean",
    tag: "Deposit-ready",
    desc: "Landlord-inspection standard. Get your full deposit back.",
    items: ["Everything in Deep", "Inside all cabinets", "Walls spot-cleaned", "Garage & laundry"],
    from: "$168",
    per: "1BR",
    accent: "#A78BFA",
  },
];

const STEPS = [
  { n: "01", title: "Pick your clean", desc: "Choose service type, home size and your preferred date. Done in 60 seconds." },
  { n: "02", title: "Get your price", desc: "Flat-rate, transparent pricing. No calls, no negotiating, no surprises." },
  { n: "03", title: "We match your cleaner", desc: "A vetted professional from your area confirms within hours." },
  { n: "04", title: "Enjoy a spotless home", desc: "Not satisfied? We re-clean within 48 hours — free, no questions asked." },
];

const PRICING = [
  { size: "1 bedroom",   s: "$96",  d: "$144", m: "$168" },
  { size: "2 bedrooms",  s: "$128", d: "$192", m: "$224" },
  { size: "3 bedrooms",  s: "$160", d: "$240", m: "$280" },
  { size: "4+ bedrooms", s: "$200", d: "$300", m: "$350" },
];

export default function Home() {
  const [modal, setModal] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useReveal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ── NAV ── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "py-3" : "py-5"}`}
        style={{ background: scrolled ? "rgba(10,61,46,0.95)" : "transparent", backdropFilter: scrolled ? "blur(16px)" : "none" }}>
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <Image src="/logo-oscuro.png" alt="Shynly" width={120} height={40} className="object-contain" style={{ filter: "brightness(0) invert(1)" }} />
          <div className="hidden md:flex items-center gap-7">
            {["How it works", "Services", "Pricing", "Areas"].map(l => (
              <a key={l} href={`#${l.toLowerCase().replace(/ /g, "-")}`}
                className="text-sm font-medium text-white/70 hover:text-white transition-colors">
                {l}
              </a>
            ))}
          </div>
          <button onClick={() => setModal(true)}
            className="btn-mint px-5 py-2.5 rounded-full text-sm font-bold">
            Book a clean ✦
          </button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden"
        style={{ background: "linear-gradient(160deg, #0A3D2E 0%, #0D4F3A 50%, #082B1F 100%)" }}>

        {/* floating sparkles */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <span className="float-a absolute top-[18%] left-[12%] text-5xl opacity-30">✦</span>
          <span className="float-b absolute top-[25%] right-[10%] text-3xl opacity-20" style={{ color: "#F5C642" }}>✦</span>
          <span className="float-c absolute bottom-[30%] left-[8%] text-2xl opacity-20" style={{ color: "#A8EDCE" }}>✦</span>
          <span className="float-a absolute bottom-[20%] right-[15%] text-4xl opacity-15">✦</span>
          <span className="pulse-gold absolute top-[12%] right-[25%] text-6xl opacity-40" style={{ color: "#F5C642" }}>✦</span>
          <span className="float-b absolute top-[60%] left-[20%] text-xl opacity-15" style={{ color: "#4DDBAA" }}>●</span>
          <span className="float-c absolute top-[40%] right-[5%] text-lg opacity-10">●</span>
          {/* glow circles */}
          <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full opacity-10"
            style={{ background: "radial-gradient(circle, #4DDBAA, transparent)" }} />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full opacity-8"
            style={{ background: "radial-gradient(circle, #F5C642, transparent)" }} />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="mb-8 fade-up">
            <Image src="/logo-oscuro.png" alt="Shynly" width={220} height={72} className="mx-auto object-contain"
              style={{ filter: "brightness(0) invert(1)" }} />
          </div>

          <h1 className="fade-up-delay-1 font-black leading-[1.0] tracking-tight mb-6"
            style={{ fontSize: "clamp(48px, 8vw, 88px)" }}>
            <span className="text-gradient">Spotless homes.</span>
            <br />
            <span className="text-white">Effortlessly.</span>
          </h1>

          <p className="fade-up-delay-2 text-lg md:text-xl mb-10 max-w-xl mx-auto"
            style={{ color: "rgba(168,237,206,0.8)" }}>
            Vetted, experienced cleaners across Dallas. Flat pricing. Book in 60 seconds.
          </p>

          <div className="fade-up-delay-3 flex flex-wrap gap-4 justify-center">
            <button onClick={() => setModal(true)}
              className="btn-mint px-8 py-4 rounded-full text-base font-bold glow">
              Book your first clean ✦
            </button>
            <a href="#how-it-works"
              className="px-8 py-4 rounded-full text-base font-semibold text-white/80 hover:text-white transition-colors"
              style={{ border: "1.5px solid rgba(255,255,255,0.2)" }}>
              See how it works
            </a>
          </div>

          {/* stats */}
          <div className="fade-up-delay-3 flex flex-wrap justify-center gap-10 mt-16 pt-16"
            style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            {[["100%", "Vetted cleaners"], ["$0", "Booking fees"], ["48h", "Satisfaction guarantee"], ["70%", "Goes to your cleaner"]].map(([n, l]) => (
              <div key={l} className="text-center">
                <div className="text-3xl font-black mb-1" style={{ color: "#4DDBAA" }}>{n}</div>
                <div className="text-sm" style={{ color: "rgba(168,237,206,0.6)" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-xs text-white tracking-widest uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-white to-transparent" />
        </div>
      </section>

      {/* ── TRUST BAR ── */}
      <div style={{ background: "#0A3D2E", borderTop: "1px solid rgba(77,219,170,0.15)" }} className="py-4 overflow-hidden">
        <div className="flex gap-12 animate-none whitespace-nowrap px-6 justify-center flex-wrap">
          {["✦ Background-checked", "✦ Experience verified", "✦ WhatsApp confirmation", "✦ 48h re-clean guarantee", "✦ Transparent flat pricing"].map(t => (
            <span key={t} className="text-sm font-medium" style={{ color: "#4DDBAA" }}>{t}</span>
          ))}
        </div>
      </div>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="py-24 px-6" style={{ background: "#F8FAF9" }}>
        <div className="max-w-6xl mx-auto">
          <div className="reveal mb-16">
            <span className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-4"
              style={{ background: "rgba(10,61,46,0.08)", color: "#0A3D2E" }}>Process</span>
            <h2 className="font-black tracking-tight" style={{ fontSize: "clamp(36px, 5vw, 56px)", color: "#0A3D2E" }}>
              Booked in<br /><span style={{ color: "#4DDBAA" }}>60 seconds.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((s, i) => (
              <div key={s.n} className={`reveal reveal-delay-${i + 1} card-hover rounded-2xl p-7`}
                style={{ background: "#fff", border: "1px solid #E5EDE8" }}>
                <div className="text-5xl font-black mb-5 leading-none"
                  style={{ color: "rgba(10,61,46,0.1)", fontVariantNumeric: "tabular-nums" }}>{s.n}</div>
                <h3 className="font-bold text-lg mb-2" style={{ color: "#0A3D2E" }}>{s.title}</h3>
                <p className="text-sm leading-relaxed text-gray-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-24 px-6"
        style={{ background: "linear-gradient(180deg, #0A3D2E 0%, #082B1F 100%)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="reveal mb-16">
            <span className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-4"
              style={{ background: "rgba(77,219,170,0.15)", color: "#4DDBAA" }}>Services</span>
            <h2 className="font-black tracking-tight text-white" style={{ fontSize: "clamp(36px, 5vw, 56px)" }}>
              Pick the right clean.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES.map((s, i) => (
              <div key={s.title}
                className={`reveal reveal-delay-${i + 1} card-hover rounded-2xl p-7 relative overflow-hidden`}
                style={{ background: "rgba(255,255,255,0.05)", border: `1px solid rgba(255,255,255,0.1)` }}>
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10 -translate-y-1/2 translate-x-1/2"
                  style={{ background: s.accent }} />
                <div className="text-4xl mb-4">{s.emoji}</div>
                <div className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-3"
                  style={{ background: `${s.accent}20`, color: s.accent }}>
                  {s.tag}
                </div>
                <h3 className="font-bold text-xl text-white mb-2">{s.title}</h3>
                <p className="text-sm mb-5" style={{ color: "rgba(168,237,206,0.7)" }}>{s.desc}</p>
                <ul className="flex flex-col gap-2 mb-6">
                  {s.items.map(item => (
                    <li key={item} className="text-sm flex items-start gap-2" style={{ color: "rgba(255,255,255,0.75)" }}>
                      <span className="font-bold flex-shrink-0 mt-0.5" style={{ color: s.accent }}>✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                  <span className="text-xs" style={{ color: "rgba(168,237,206,0.5)" }}>From </span>
                  <span className="text-3xl font-black text-white">{s.from}</span>
                  <span className="text-sm ml-1" style={{ color: "rgba(168,237,206,0.5)" }}>/ {s.per}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="py-24 px-6" style={{ background: "#F8FAF9" }}>
        <div className="max-w-6xl mx-auto">
          <div className="reveal mb-12">
            <span className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-4"
              style={{ background: "rgba(10,61,46,0.08)", color: "#0A3D2E" }}>Pricing</span>
            <h2 className="font-black tracking-tight" style={{ fontSize: "clamp(36px, 5vw, 56px)", color: "#0A3D2E" }}>
              Flat-rate.<br />No surprises.
            </h2>
            <p className="text-gray-500 mt-3 text-lg">Tax (8.25%) added at checkout. Tips go 100% to your cleaner.</p>
          </div>
          <div className="reveal overflow-x-auto">
            <table className="w-full min-w-[500px] rounded-2xl overflow-hidden" style={{ background: "#fff", border: "1px solid #E5EDE8" }}>
              <thead>
                <tr style={{ background: "#0A3D2E" }}>
                  <th className="text-left px-7 py-4 text-sm font-semibold text-white/60">Home size</th>
                  <th className="text-left px-7 py-4 text-sm font-semibold text-white/60">Standard</th>
                  <th className="text-left px-7 py-4 text-sm font-semibold text-white/60">Deep Clean</th>
                  <th className="text-left px-7 py-4 text-sm font-semibold text-white/60">Move-Out</th>
                </tr>
              </thead>
              <tbody>
                {PRICING.map((r, i) => (
                  <tr key={r.size} style={{ borderBottom: i < PRICING.length - 1 ? "1px solid #EEF4F1" : "none" }}>
                    <td className="px-7 py-4 font-semibold" style={{ color: "#0A3D2E" }}>{r.size}</td>
                    <td className="px-7 py-4 font-bold text-lg" style={{ color: "#0D7A58" }}>{r.s}</td>
                    <td className="px-7 py-4 font-bold text-lg" style={{ color: "#0D7A58" }}>{r.d}</td>
                    <td className="px-7 py-4 font-bold text-lg" style={{ color: "#0D7A58" }}>{r.m}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="reveal mt-5 text-sm text-gray-400">Pre-tax prices · 8.25% Texas sales tax added at checkout · Luxury areas +15%</p>
        </div>
      </section>

      {/* ── ADD-ONS ── */}
      <section className="py-16 px-6" style={{ background: "#fff" }}>
        <div className="max-w-6xl mx-auto">
          <div className="reveal flex flex-wrap items-center gap-8">
            <div className="flex-1 min-w-[200px]">
              <h3 className="font-black text-2xl mb-1" style={{ color: "#0A3D2E" }}>Add-ons</h3>
              <p className="text-gray-500 text-sm">Customize any booking</p>
            </div>
            {[["🐾", "Pet hair", "+$20"], ["🪟", "Windows", "Soon"], ["🧺", "Laundry", "Soon"], ["🫙", "Eco products", "Soon"]].map(([e, n, p]) => (
              <div key={n} className="reveal flex items-center gap-3 px-5 py-3 rounded-xl"
                style={{ background: "#F0FAF5", border: "1px solid #C8EAD8" }}>
                <span className="text-2xl">{e}</span>
                <div>
                  <div className="font-semibold text-sm" style={{ color: "#0A3D2E" }}>{n}</div>
                  <div className="text-xs font-bold" style={{ color: p === "Soon" ? "#9CA3AF" : "#0D7A58" }}>{p}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AREAS ── */}
      <section id="areas" className="py-24 px-6" style={{ background: "#F8FAF9" }}>
        <div className="max-w-6xl mx-auto">
          <div className="reveal mb-12">
            <span className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-4"
              style={{ background: "rgba(10,61,46,0.08)", color: "#0A3D2E" }}>Service areas</span>
            <h2 className="font-black tracking-tight" style={{ fontSize: "clamp(36px, 5vw, 56px)", color: "#0A3D2E" }}>
              Serving Dallas.
            </h2>
            <p className="text-gray-500 mt-3 text-lg">Starting in the neighborhoods we know best, expanding fast.</p>
          </div>
          <div className="reveal flex flex-wrap gap-3">
            {NEIGHBORHOODS.map(n => (
              <span key={n} className="px-4 py-2 rounded-full text-sm font-semibold card-hover cursor-default"
                style={{ background: "#fff", border: "1px solid #C8EAD8", color: "#0A3D2E" }}>
                {n}
              </span>
            ))}
            <span className="px-4 py-2 rounded-full text-sm font-semibold"
              style={{ background: "rgba(10,61,46,0.06)", color: "#6B7280" }}>
              + more coming soon
            </span>
          </div>
          <p className="reveal mt-8 text-sm text-gray-500">
            Don't see your neighborhood?{" "}
            <button onClick={() => setModal(true)} className="underline font-semibold" style={{ color: "#0D7A58" }}>
              Contact us
            </button>
            {" "}— we may still be able to help.
          </p>
        </div>
      </section>

      {/* ── CLEANER CTA ── */}
      <section className="py-24 px-6 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0A3D2E 0%, #082B1F 100%)" }}>
        <div className="absolute inset-0 pointer-events-none">
          <span className="float-a absolute top-10 right-16 text-6xl opacity-10 text-white">✦</span>
          <span className="pulse-gold absolute bottom-10 left-16 text-5xl opacity-20" style={{ color: "#F5C642" }}>✦</span>
        </div>
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <div className="reveal">
            <span className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-6"
              style={{ background: "rgba(77,219,170,0.15)", color: "#4DDBAA" }}>For cleaners</span>
            <h2 className="font-black text-white tracking-tight mb-4" style={{ fontSize: "clamp(32px, 5vw, 52px)" }}>
              Earn more.<br />Work your way.
            </h2>
            <p className="mb-8 text-lg" style={{ color: "rgba(168,237,206,0.75)" }}>
              Keep 70% of every job. 100% of tips. We handle the clients — you bring the expertise.
            </p>
            <div className="flex flex-wrap justify-center gap-6 mb-10">
              {["Flexible hours", "70% per job", "100% of tips", "Fast approval"].map(b => (
                <span key={b} className="text-sm font-semibold flex items-center gap-2 text-white/80">
                  <span style={{ color: "#4DDBAA" }}>✦</span> {b}
                </span>
              ))}
            </div>
            <a href="/apply"
              className="btn-mint inline-block px-8 py-4 rounded-full font-bold text-base">
              Apply to join →
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-10 px-6 text-center" style={{ background: "#071F17", color: "rgba(168,237,206,0.4)" }}>
        <div className="mb-4">
          <Image src="/logo-oscuro.png" alt="Shynly" width={100} height={32} className="mx-auto object-contain"
            style={{ filter: "brightness(0) invert(1)", opacity: 0.6 }} />
        </div>
        <p className="text-sm">Professional home cleaning · Dallas, Texas</p>
        <p className="text-xs mt-3 opacity-60">© 2026 Shynly</p>
      </footer>

      <BookingModal open={modal} onClose={() => setModal(false)} />
    </>
  );
}
