"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import BookingModal from "@/components/BookingModal";

const SERVICES = [
  { code: "SVC-01", title: "Standard Clean", desc: "Regular maintenance. All rooms, bathrooms, kitchen, dusting.", from: "$96", tag: "RECURRING" },
  { code: "SVC-02", title: "Deep Clean",     desc: "Every surface, every corner. Oven, fridge, baseboards, blinds.", from: "$144", tag: "THOROUGH" },
  { code: "SVC-03", title: "Move-Out Clean", desc: "Deposit-ready. Landlord inspection standard. Full property.", from: "$168", tag: "COMPLETE" },
];

const PRICING = [
  { size: "1BR", s: 96,  d: 144, m: 168 },
  { size: "2BR", s: 128, d: 192, m: 224 },
  { size: "3BR", s: 160, d: 240, m: 280 },
  { size: "4BR+",s: 200, d: 300, m: 350 },
];

const AREAS = ["Lower Greenville", "M Streets", "Knox-Henderson", "Uptown", "Highland Park", "University Park", "East Dallas", "Lakewood", "Preston Hollow", "Park Cities", "North Dallas", "Addison"];

export default function Home() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const [sound, setSound] = useState(false);
  const [modal, setModal] = useState(false);
  const [time, setTime] = useState("");
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(`${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}:${String(now.getSeconds()).padStart(2,"0")}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const tiltX = mouse.y * -18;
  const tiltY = mouse.x * 18;
  const heroOpacity = Math.max(0, 1 - scrollY / 420);
  const objScale = 1 + Math.min(scrollY / 300, 1.2);

  return (
    <>
      <div className="scanline" />

      {/* ═══ SECTION 1 — IMMERSIVE HERO ═══ */}
      <section ref={heroRef} className="relative w-full overflow-hidden"
        style={{ height: "100vh", background: "var(--bg)", position: "sticky", top: 0, zIndex: 10 }}>

        {/* Fog blobs */}
        <div className="fog" style={{ width: 600, height: 600, top: "10%", left: "5%", background: "radial-gradient(circle, rgba(77,219,170,0.07), transparent 70%)", animationDelay: "0s" }} />
        <div className="fog" style={{ width: 400, height: 400, top: "50%", right: "5%", background: "radial-gradient(circle, rgba(245,198,66,0.05), transparent 70%)", animationDelay: "-4s" }} />
        <div className="fog" style={{ width: 500, height: 500, bottom: "10%", left: "30%", background: "radial-gradient(circle, rgba(77,219,170,0.05), transparent 70%)", animationDelay: "-8s" }} />

        {/* Subtle grid */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: "linear-gradient(var(--mint) 1px, transparent 1px), linear-gradient(90deg, var(--mint) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

        {/* ── TOP LEFT — Logo ── */}
        <div className="reveal-hud absolute top-8 left-8 z-20" style={{ animationDelay: "0.2s" }}>
          <Image src="/logo-oscuro.png" alt="Shynly" width={130} height={42} className="object-contain mb-2"
            style={{ filter: "brightness(0) invert(1)" }} />
          <div className="text-xs opacity-30" style={{ color: "var(--mint)", letterSpacing: "0.1em" }}>
            // Copyright © 2026 Shynly
          </div>
        </div>

        {/* ── TOP RIGHT — Manifesto ── */}
        <div className="reveal-hud absolute top-8 right-8 z-20 text-right" style={{ animationDelay: "0.4s" }}>
          <div className="text-xs mb-2 opacity-50" style={{ color: "var(--mint)", letterSpacing: "0.15em" }}>////// Manifesto</div>
          <div className="text-sm leading-relaxed opacity-80" style={{ maxWidth: 260, lineHeight: 1.8 }}>
            "Clean homes.<br />
            Trusted cleaners.<br />
            Instant booking."
          </div>
        </div>

        {/* ── TOP CENTER — Live time ── */}
        <div className="reveal-hud absolute top-8 left-1/2 -translate-x-1/2 z-20 text-center" style={{ animationDelay: "0.3s" }}>
          <div className="text-xs opacity-30 tracking-widest" style={{ color: "var(--mint)" }}>SYS.TIME</div>
          <div className="text-sm opacity-50 tracking-widest">{time}<span className="cursor-blink">_</span></div>
        </div>

        {/* ── CENTER — 3D Object ── */}
        <div className="absolute inset-0 flex items-center justify-center z-10"
          style={{ opacity: heroOpacity, transition: "opacity 0.1s" }}>
          <div className="float-obj relative"
            style={{
              width: 320, height: 320,
              transform: `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(${Math.min(objScale, 1.8)})`,
              transition: "transform 0.15s ease-out",
              transformStyle: "preserve-3d",
            }}>

            {/* Orbiting particles */}
            <div className="orbit-a" style={{ top: "50%", left: "50%", width: 10, height: 10 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--mint)", boxShadow: "0 0 12px var(--mint)" }} />
            </div>
            <div className="orbit-b" style={{ top: "50%", left: "50%", width: 7, height: 7 }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--gold)", boxShadow: "0 0 10px var(--gold)" }} />
            </div>
            <div className="orbit-c" style={{ top: "50%", left: "50%", width: 5, height: 5 }}>
              <div style={{ width: 5, height: 5, borderRadius: "50%", background: "rgba(255,255,255,0.6)", boxShadow: "0 0 8px white" }} />
            </div>

            {/* Outer ring */}
            <div className="absolute inset-0 rounded-full"
              style={{ border: "1px solid rgba(77,219,170,0.15)", boxShadow: "0 0 40px rgba(77,219,170,0.08) inset" }} />
            <div className="absolute rounded-full"
              style={{ inset: 20, border: "1px solid rgba(77,219,170,0.08)" }} />

            {/* House SVG with glow */}
            <div className="glow-anim absolute inset-0 flex items-center justify-center">
              <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* House body */}
                <rect x="40" y="100" width="120" height="80" rx="4"
                  stroke="#4DDBAA" strokeWidth="1.5"
                  fill="rgba(77,219,170,0.04)" />
                {/* Roof */}
                <polyline points="30,105 100,45 170,105"
                  stroke="#4DDBAA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                  fill="none" />
                {/* Door */}
                <rect x="80" y="140" width="40" height="40" rx="20 20 0 0"
                  stroke="#4DDBAA" strokeWidth="1" fill="rgba(77,219,170,0.08)" />
                {/* Windows */}
                <rect x="52" y="115" width="28" height="20" rx="2"
                  stroke="#4DDBAA" strokeWidth="1" fill="rgba(77,219,170,0.06)" />
                <rect x="120" y="115" width="28" height="20" rx="2"
                  stroke="#4DDBAA" strokeWidth="1" fill="rgba(77,219,170,0.06)" />
                {/* Inner sparkle */}
                <path d="M100 72 L103 83 L115 83 L105 90 L108 101 L100 94 L92 101 L95 90 L85 83 L97 83 Z"
                  fill="none" stroke="#F5C642" strokeWidth="1" opacity="0.8" />
                {/* Corner dots */}
                <circle cx="40" cy="100" r="3" fill="#4DDBAA" opacity="0.6" />
                <circle cx="160" cy="100" r="3" fill="#4DDBAA" opacity="0.6" />
                <circle cx="100" cy="45" r="3" fill="#4DDBAA" opacity="0.8" />
                {/* Scan lines inside house */}
                <line x1="41" y1="122" x2="159" y2="122" stroke="rgba(77,219,170,0.08)" strokeWidth="1" />
                <line x1="41" y1="134" x2="159" y2="134" stroke="rgba(77,219,170,0.08)" strokeWidth="1" />
              </svg>
            </div>

            {/* Neon cross-hairs */}
            <div className="absolute inset-0 flex items-center justify-center opacity-20">
              <div style={{ width: "100%", height: 1, background: "linear-gradient(to right, transparent, var(--mint), transparent)" }} />
            </div>
            <div className="absolute inset-0 flex items-center justify-center opacity-20">
              <div style={{ width: 1, height: "100%", background: "linear-gradient(to bottom, transparent, var(--mint), transparent)" }} />
            </div>

            {/* Corner brackets */}
            {[["top-0 left-0","border-t border-l"],["top-0 right-0","border-t border-r"],["bottom-0 left-0","border-b border-l"],["bottom-0 right-0","border-b border-r"]].map(([pos, border]) => (
              <div key={pos} className={`absolute ${pos} w-6 h-6 ${border} opacity-30`}
                style={{ borderColor: "var(--mint)" }} />
            ))}
          </div>
        </div>

        {/* ── CENTER BOTTOM — Brand name ── */}
        <div className="reveal-hud absolute bottom-32 left-1/2 -translate-x-1/2 text-center z-20"
          style={{ animationDelay: "0.6s", opacity: heroOpacity }}>
          <div className="text-xs tracking-widest opacity-40 mb-2" style={{ color: "var(--mint)" }}>
            ◈ DALLAS RESIDENTIAL CLEANING ◈
          </div>
          <div className="text-5xl font-black tracking-tight text-white opacity-20" style={{ letterSpacing: "-2px" }}>
            SHYNLY
          </div>
        </div>

        {/* ── BOTTOM LEFT — Scroll + Sound ── */}
        <div className="reveal-hud absolute bottom-8 left-8 z-20 flex items-center gap-6"
          style={{ animationDelay: "0.8s" }}>
          <a href="#discover" className="flex items-center gap-2 text-xs opacity-40 hover:opacity-80 transition-opacity"
            style={{ color: "var(--mint)", letterSpacing: "0.1em" }}>
            <span style={{ display: "inline-block", animation: "floatObj 2s ease-in-out infinite" }}>↓</span>
            Scroll down to discover
          </a>
          <button onClick={() => setSound(!sound)}
            className="text-xs opacity-40 hover:opacity-80 transition-opacity"
            style={{ color: "var(--mint)", letterSpacing: "0.08em" }}>
            Sound: {sound ? "On" : "Off"}
          </button>
        </div>

        {/* ── BOTTOM RIGHT — CTA ── */}
        <div className="reveal-hud absolute bottom-8 right-8 z-20" style={{ animationDelay: "0.8s" }}>
          <button onClick={() => setModal(true)}
            className="text-xs tracking-widest px-5 py-2.5 transition-all hover:opacity-100 opacity-60"
            style={{
              border: "1px solid var(--mint)",
              color: "var(--mint)",
              letterSpacing: "0.15em",
              background: "rgba(77,219,170,0.05)",
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(77,219,170,0.12)"; (e.currentTarget as HTMLElement).style.opacity = "1"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(77,219,170,0.05)"; }}>
            [ BOOK A CLEAN ]
          </button>
        </div>

        {/* Status bar */}
        <div className="absolute bottom-0 left-0 right-0 h-px opacity-20"
          style={{ background: "linear-gradient(to right, transparent, var(--mint), transparent)" }} />
      </section>

      {/* ═══ SECTION 2 — DISCOVERY ═══ */}
      <div id="discover" style={{ position: "relative", zIndex: 20, background: "var(--bg)" }}>

        {/* Section header */}
        <div style={{ borderBottom: "1px solid rgba(77,219,170,0.1)", padding: "12px 32px" }}
          className="flex items-center justify-between">
          <span className="text-xs opacity-30" style={{ color: "var(--mint)", letterSpacing: "0.15em" }}>////// Services</span>
          <span className="text-xs opacity-20" style={{ letterSpacing: "0.1em" }}>SYS.INITIALIZED</span>
        </div>

        {/* Services */}
        <section className="px-8 py-20 max-w-6xl mx-auto">
          <div className="text-xs mb-10 opacity-40" style={{ color: "var(--mint)", letterSpacing: "0.15em" }}>
            &gt; SELECT SERVICE_TYPE<span className="cursor-blink">_</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES.map((s, i) => (
              <div key={s.code} className="svc-card p-7 relative" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs opacity-30" style={{ color: "var(--mint)", letterSpacing: "0.1em" }}>{s.code}</span>
                  <span className="text-xs px-2 py-0.5" style={{ border: "1px solid rgba(77,219,170,0.3)", color: "var(--mint)", opacity: 0.6, letterSpacing: "0.1em" }}>{s.tag}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{s.title}</h3>
                <p className="text-sm mb-8 leading-relaxed" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "inherit" }}>{s.desc}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-xs opacity-30" style={{ color: "var(--mint)" }}>FROM</span>
                  <span className="text-3xl font-black" style={{ color: "var(--mint)" }}>{s.from}</span>
                  <span className="text-xs opacity-30">/ 1BR</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Divider */}
        <div style={{ height: 1, background: "linear-gradient(to right, transparent, rgba(77,219,170,0.15), transparent)", margin: "0 32px" }} />

        {/* Pricing matrix */}
        <section className="px-8 py-20 max-w-6xl mx-auto">
          <div className="text-xs mb-10 opacity-40" style={{ color: "var(--mint)", letterSpacing: "0.15em" }}>
            &gt; LOAD PRICING_MATRIX<span className="cursor-blink">_</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px]" style={{ borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(77,219,170,0.15)" }}>
                  {["SIZE", "STANDARD", "DEEP CLEAN", "MOVE-OUT"].map(h => (
                    <th key={h} className="text-left pb-4 text-xs" style={{ color: "var(--mint)", opacity: 0.4, letterSpacing: "0.1em" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PRICING.map((r, i) => (
                  <tr key={r.size} style={{ borderBottom: "1px solid rgba(77,219,170,0.06)" }}>
                    <td className="py-4 text-sm font-bold opacity-60">{r.size}</td>
                    <td className="py-4 text-lg font-black" style={{ color: "var(--mint)" }}>${r.s}</td>
                    <td className="py-4 text-lg font-black" style={{ color: "var(--mint)" }}>${r.d}</td>
                    <td className="py-4 text-lg font-black" style={{ color: "var(--mint)" }}>${r.m}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-6 opacity-25" style={{ letterSpacing: "0.08em" }}>
            // Pre-tax · +8.25% Texas sales tax at checkout · Luxury areas +15%
          </p>
        </section>

        {/* Divider */}
        <div style={{ height: 1, background: "linear-gradient(to right, transparent, rgba(77,219,170,0.15), transparent)", margin: "0 32px" }} />

        {/* Areas */}
        <section className="px-8 py-20 max-w-6xl mx-auto">
          <div className="text-xs mb-10 opacity-40" style={{ color: "var(--mint)", letterSpacing: "0.15em" }}>
            &gt; QUERY SERVICE_ZONES —location=dallas<span className="cursor-blink">_</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {AREAS.map(a => (
              <span key={a} className="text-xs px-4 py-2 opacity-50 hover:opacity-90 transition-opacity cursor-default"
                style={{ border: "1px solid rgba(77,219,170,0.2)", color: "var(--mint)", letterSpacing: "0.08em" }}>
                {a.toUpperCase()}
              </span>
            ))}
            <span className="text-xs px-4 py-2 opacity-20"
              style={{ border: "1px dashed rgba(77,219,170,0.2)", color: "var(--mint)", letterSpacing: "0.08em" }}>
              + EXPANDING
            </span>
          </div>
        </section>

        {/* Divider */}
        <div style={{ height: 1, background: "linear-gradient(to right, transparent, rgba(77,219,170,0.15), transparent)", margin: "0 32px" }} />

        {/* CTA block */}
        <section className="px-8 py-24 text-center">
          <div className="text-xs mb-6 opacity-30" style={{ color: "var(--mint)", letterSpacing: "0.2em" }}>
            &gt; INITIALIZE BOOKING_SEQUENCE
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-8 text-white" style={{ letterSpacing: "-1px" }}>
            Your home,{" "}
            <span style={{ color: "var(--mint)" }}>spotless.</span>
          </h2>
          <button onClick={() => setModal(true)}
            className="text-sm px-10 py-4 font-bold tracking-widest transition-all"
            style={{
              border: "1px solid var(--mint)", color: "var(--mint)",
              background: "rgba(77,219,170,0.06)", letterSpacing: "0.2em",
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(77,219,170,0.15)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(77,219,170,0.06)"; }}>
            [ BOOK NOW ] ✦
          </button>

          {/* Cleaner CTA */}
          <div className="mt-16 pt-16" style={{ borderTop: "1px solid rgba(77,219,170,0.08)" }}>
            <div className="text-xs mb-4 opacity-30" style={{ color: "var(--mint)", letterSpacing: "0.15em" }}>////// For cleaners</div>
            <p className="text-sm opacity-50 mb-4" style={{ letterSpacing: "0.05em" }}>
              Keep 70% per job · 100% of tips · Flexible schedule
            </p>
            <a href="/apply" className="text-xs opacity-40 hover:opacity-70 transition-opacity underline"
              style={{ color: "var(--mint)", letterSpacing: "0.1em" }}>
              Apply to join →
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="px-8 py-6 flex items-center justify-between"
          style={{ borderTop: "1px solid rgba(77,219,170,0.08)" }}>
          <div className="flex items-center gap-6">
            <Image src="/logo-oscuro.png" alt="Shynly" width={80} height={26} className="object-contain opacity-30"
              style={{ filter: "brightness(0) invert(1)" }} />
            <span className="text-xs opacity-20" style={{ letterSpacing: "0.08em" }}>© 2026 Shynly · Dallas, TX</span>
          </div>
          <span className="text-xs opacity-20" style={{ letterSpacing: "0.08em" }}>SYS.EOF_</span>
        </footer>
      </div>

      <BookingModal open={modal} onClose={() => setModal(false)} />
    </>
  );
}
