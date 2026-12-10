"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Bright warm kitchen with natural light — no gloves
const KITCHEN_PHOTO = "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=1600&q=80&auto=format&fit=crop";

const SERVICES = [
  {
    name: "Standard Clean",
    tag: "Recurring",
    desc: "Every room, every surface. Regular maintenance that keeps your home consistently spotless.",
    detail: "Kitchen · Bathrooms · Bedrooms · Living Areas · Dusting · Vacuuming",
    price: "From $96",
  },
  {
    name: "Deep Clean",
    tag: "Thorough",
    desc: "Every corner, inside appliances, baseboards, blinds. The full reset your home deserves.",
    detail: "Everything in Standard + Oven · Fridge · Blinds · Baseboards · Window tracks",
    price: "From $144",
  },
  {
    name: "Move-Out Clean",
    tag: "Complete",
    desc: "Landlord-inspection ready. Get your full deposit back — guaranteed.",
    detail: "Full property + Inside cabinets · Walls · Window tracks · Deep bathroom scrub",
    price: "From $168",
  },
];

const AREAS = [
  "Lower Greenville","M Streets","Knox-Henderson","Uptown",
  "Highland Park","University Park","East Dallas","Lakewood",
  "Preston Hollow","Park Cities","North Dallas","Addison",
];

const SWEEP_ROWS = [
  { x0: 0.08, x1: 0.92, y: 0.28 },
  { x0: 0.92, x1: 0.08, y: 0.52 },
  { x0: 0.08, x1: 0.92, y: 0.76 },
];
const ROW_DURATION  = 2800;
const ROW_PAUSE     = 500;
const RESTART_PAUSE = 3200;

export default function Home() {
  const [showIntro, setShowIntro]   = useState(true);
  const [introFade, setIntroFade]   = useState(false);
  const [scrolled,  setScrolled]    = useState(false);

  const canvasRef    = useRef<HTMLCanvasElement>(null);
  const wipeAreaRef  = useRef<HTMLDivElement>(null);
  const rafRef       = useRef<number>(0);
  const startTimeRef = useRef<number>(0);
  const [spongePos, setSpongePos] = useState({ x: -200, y: -200 });

  // Intro fade
  useEffect(() => {
    const t1 = setTimeout(() => setIntroFade(true), 1800);
    const t2 = setTimeout(() => setShowIntro(false), 2600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  // Scroll-aware nav
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const fillDirty = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width  = canvas.offsetWidth  || 800;
    canvas.height = canvas.offsetHeight || 320;
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "rgba(72,46,24,0.70)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < 22; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const r = 18 + Math.random() * 65;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(${48 + Math.floor(Math.random()*36)},${28 + Math.floor(Math.random()*18)},8,0.6)`);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
  }, []);

  const runSweep = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    fillDirty();
    startTimeRef.current = performance.now();
    const totalRows = SWEEP_ROWS.length;

    const tick = (now: number) => {
      const elapsed = now - startTimeRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let rowIdx = -1;
      let rowT   = 0;
      for (let i = 0; i < totalRows; i++) {
        const rowStart = i * (ROW_DURATION + ROW_PAUSE);
        const rowEnd   = rowStart + ROW_DURATION;
        if (elapsed >= rowStart && elapsed < rowEnd) {
          rowIdx = i;
          rowT   = (elapsed - rowStart) / ROW_DURATION;
          break;
        }
      }

      const totalTime = totalRows * (ROW_DURATION + ROW_PAUSE) + RESTART_PAUSE;
      if (elapsed >= totalTime) {
        rafRef.current = requestAnimationFrame(() => runSweep());
        return;
      }

      if (rowIdx >= 0) {
        const sr    = SWEEP_ROWS[rowIdx];
        const eased = rowT < 0.5 ? 2*rowT*rowT : -1+(4-2*rowT)*rowT;
        const px    = (sr.x0 + (sr.x1 - sr.x0) * eased) * canvas.width;
        const py    = sr.y * canvas.height;
        setSpongePos({ x: px, y: py });
        ctx.globalCompositeOperation = "destination-out";
        const radius = 56;
        const grd = ctx.createRadialGradient(px, py, 0, px, py, radius);
        grd.addColorStop(0,    "rgba(0,0,0,1)");
        grd.addColorStop(0.65, "rgba(0,0,0,0.9)");
        grd.addColorStop(1,    "rgba(0,0,0,0)");
        ctx.fillStyle = grd;
        ctx.beginPath(); ctx.arc(px, py, radius, 0, Math.PI*2); ctx.fill();
        ctx.globalCompositeOperation = "source-over";
      } else {
        setSpongePos({ x: -200, y: -200 });
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [fillDirty]);

  useEffect(() => {
    const t = setTimeout(() => runSweep(), 400);
    return () => { clearTimeout(t); cancelAnimationFrame(rafRef.current); };
  }, [runSweep]);

  return (
    <div style={{ background: "var(--bg)" }}>

      {/* ═══ INTRO SPLASH ══════════════════════════════════ */}
      {showIntro && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 100,
          display: "flex", alignItems: "center", justifyContent: "center",
          background: "#FAF7F2",
          opacity: introFade ? 0 : 1,
          transition: "opacity 0.8s ease",
          pointerEvents: introFade ? "none" : "all",
        }}>
          <div style={{
            display: "flex", flexDirection: "column", alignItems: "center", gap: 20,
            opacity: introFade ? 0 : 1,
            transform: introFade ? "scale(0.96)" : "scale(1)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}>
            <Image src="/logo-nav.svg" alt="Shynly" width={160} height={56} style={{ objectFit: "contain" }} />
            <div style={{ width: 32, height: 2, background: "var(--coral)", borderRadius: 2 }} />
            <span style={{ fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--muted)" }}>
              Dallas, TX
            </span>
          </div>
        </div>
      )}

      {/* ═══ NAV — transparent, over hero ═════════════════ */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "20px 48px",
        background: scrolled ? "rgba(250,247,242,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(30,26,23,0.07)" : "none",
        transition: "background 0.4s ease, border-color 0.4s ease",
      }}>
        <Image
          src="/logo-nav.svg"
          alt="Shynly"
          width={110}
          height={38}
          style={{
            objectFit: "contain",
            filter: scrolled ? "none" : "brightness(0) invert(1)",
            transition: "filter 0.4s ease",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <a href="#services" style={{
            fontSize: 14,
            color: scrolled ? "var(--muted)" : "rgba(255,255,255,0.78)",
            textDecoration: "none",
            transition: "color 0.4s",
          }}>Services</a>
          <a href="#areas" style={{
            fontSize: 14,
            color: scrolled ? "var(--muted)" : "rgba(255,255,255,0.78)",
            textDecoration: "none",
            transition: "color 0.4s",
          }}>Areas</a>
          <Link
            href="/book"
            style={{
              fontSize: 13,
              padding: "10px 22px",
              borderRadius: 100,
              background: scrolled ? "var(--coral)" : "rgba(255,255,255,0.18)",
              color: "#fff",
              textDecoration: "none",
              backdropFilter: scrolled ? "none" : "blur(8px)",
              border: scrolled ? "none" : "1px solid rgba(255,255,255,0.3)",
              transition: "background 0.4s, border 0.4s",
            }}
          >
            Get a quote
          </Link>
        </div>
      </nav>

      {/* ═══ HERO — photo goes to very top ════════════════ */}
      <section style={{ height: "100vh", position: "relative", overflow: "hidden", display: "flex", alignItems: "center" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={KITCHEN_PHOTO}
          alt=""
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            objectFit: "cover", objectPosition: "center",
            filter: "brightness(0.68)",
          }}
        />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(90deg, rgba(12,8,5,0.68) 0%, rgba(12,8,5,0.25) 55%, transparent 100%)",
        }} />
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: 160,
          background: "linear-gradient(to bottom, transparent, rgba(250,247,242,0.95))",
        }} />

        <div style={{
          position: "relative", zIndex: 2,
          padding: "0 72px", maxWidth: 680,
          opacity: showIntro ? 0 : 1,
          transform: showIntro ? "translateY(20px)" : "none",
          transition: "opacity 0.9s ease 0.3s, transform 0.9s ease 0.3s",
        }}>
          <div style={{ fontSize: 11, letterSpacing: "0.22em", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", marginBottom: 20 }}>
            Residential cleaning · Dallas, TX
          </div>
          <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(52px, 6vw, 88px)", fontWeight: 400, lineHeight: 1.02, letterSpacing: "-1px", color: "#fff", marginBottom: 10 }}>
            A cleaner home,
          </h1>
          <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(52px, 6vw, 88px)", fontWeight: 700, fontStyle: "italic", lineHeight: 1.02, letterSpacing: "-1px", color: "#fff", marginBottom: 32 }}>
            this week.
          </h1>
          <Link href="/book" style={{ display: "inline-block", background: "var(--coral)", color: "#fff", borderRadius: 100, padding: "15px 32px", fontSize: 15, fontWeight: 500, textDecoration: "none" }}>
            Get a quote →
          </Link>
        </div>

        <div style={{
          position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
          opacity: showIntro ? 0 : 0.4, transition: "opacity 1s ease 1.2s",
        }}>
          <div style={{ width: 1, height: 48, background: "var(--text)" }} />
          <span style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text)" }}>Scroll</span>
        </div>
      </section>

      {/* ═══ SPONGE WIPE — Auto-animated ══════════════════ */}
      <section style={{ padding: "96px 0 0", background: "var(--bg)" }}>
        <div style={{ textAlign: "center", marginBottom: 40, padding: "0 48px" }}>
          <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 14 }}>The difference</div>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(34px, 4vw, 54px)", fontWeight: 400, letterSpacing: "-0.5px", lineHeight: 1.1 }}>
            Watch the mess disappear.
          </h2>
        </div>

        <div
          ref={wipeAreaRef}
          style={{ position: "relative", width: "100%", height: "clamp(260px, 42vw, 560px)", overflow: "hidden", userSelect: "none" }}
        >
          {/* Clean marble surface */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(170deg, #F8F5F0 0%, #EDE8E0 100%)" }}>
            <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.22 }} viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice">
              <path d="M0 120 Q300 80 600 180 T1200 150" fill="none" stroke="#C8B8A8" strokeWidth="2"/>
              <path d="M0 300 Q200 260 500 340 T1200 310" fill="none" stroke="#C8B8A8" strokeWidth="1.5"/>
              <path d="M100 0 Q180 200 160 500" fill="none" stroke="#D0C0B0" strokeWidth="1"/>
              <path d="M700 0 Q780 150 750 500" fill="none" stroke="#C8B8A8" strokeWidth="1.5"/>
              <path d="M0 420 Q400 380 800 460 T1200 420" fill="none" stroke="#C0B0A0" strokeWidth="1"/>
            </svg>
          </div>

          {/* Dirty canvas */}
          <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />

          {/* Sponge */}
          <div style={{
            position: "absolute",
            left: spongePos.x, top: spongePos.y,
            transform: "translate(-50%, -50%) rotate(-12deg)",
            width: 80,
            pointerEvents: "none",
            filter: "drop-shadow(0 6px 14px rgba(0,0,0,0.38))",
            zIndex: 10,
            opacity: spongePos.x < 0 ? 0 : 1,
            transition: "opacity 0.3s",
          }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/sponge.jpg" alt="" style={{ width: "100%", borderRadius: 8 }} draggable={false} />
          </div>

          <div style={{ position: "absolute", bottom: 20, right: 28, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)", opacity: 0.45 }}>
            After Shynly ✦
          </div>
        </div>
      </section>

      {/* ═══ SERVICES ══════════════════════════════════════ */}
      <section id="services" style={{ padding: "96px 72px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ marginBottom: 56 }}>
          <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 14 }}>What we offer</div>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(34px, 4vw, 52px)", fontWeight: 400, letterSpacing: "-0.5px", lineHeight: 1.1 }}>
            Three services.<br /><em>One standard of excellence.</em>
          </h2>
        </div>
        {SERVICES.map((s, i) => (
          <div key={s.name}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr auto", gap: 32, alignItems: "start", padding: "36px 0" }}>
              <div>
                <div style={{ display: "inline-block", fontSize: 10, fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--coral)", marginBottom: 10 }}>{s.tag}</div>
                <div style={{ fontFamily: "var(--serif)", fontSize: 24, fontWeight: 500, letterSpacing: "-0.3px", color: "var(--text)" }}>{s.name}</div>
              </div>
              <div>
                <p style={{ fontSize: 15, lineHeight: 1.75, color: "var(--muted)", marginBottom: 10 }}>{s.desc}</p>
                <p style={{ fontSize: 12, color: "rgba(30,26,23,0.4)", lineHeight: 1.8 }}>{s.detail}</p>
              </div>
              <div style={{ textAlign: "right", whiteSpace: "nowrap" as const }}>
                <div style={{ fontFamily: "var(--serif)", fontSize: 28, fontWeight: 600, color: "var(--text)" }}>{s.price}</div>
                <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>per visit</div>
              </div>
            </div>
            {i < SERVICES.length - 1 && <div style={{ height: 1, background: "rgba(30,26,23,0.08)" }} />}
          </div>
        ))}
        <div style={{ marginTop: 48, textAlign: "center" as const }}>
          <Link href="/book" className="btn-primary">Get a quote →</Link>
        </div>
      </section>

      {/* ═══ AREAS ═════════════════════════════════════════ */}
      <section id="areas" style={{ background: "var(--bg2)", padding: "80px 72px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 14 }}>Coverage</div>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(30px, 3.5vw, 46px)", fontWeight: 400, letterSpacing: "-0.5px", marginBottom: 36 }}>
            <em>Serving</em> Dallas.
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap" as const, gap: 10 }}>
            {AREAS.map(a => (
              <span key={a} style={{ fontSize: 13, padding: "8px 18px", borderRadius: 100, border: "1px solid rgba(30,26,23,0.14)", color: "var(--muted)" }}>{a}</span>
            ))}
            <span style={{ fontSize: 13, padding: "8px 18px", borderRadius: 100, border: "1px dashed rgba(30,26,23,0.14)", color: "rgba(30,26,23,0.3)" }}>+ Expanding</span>
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══════════════════════════════════════════ */}
      <section style={{ padding: "120px 48px", textAlign: "center" as const, background: "var(--bg)" }}>
        <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 20 }}>Get started</div>
        <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(40px, 5.5vw, 72px)", fontWeight: 400, letterSpacing: "-0.5px", lineHeight: 1.08, marginBottom: 20 }}>
          Book your first clean<br /><em style={{ color: "var(--coral)" }}>in under 2 minutes.</em>
        </h2>
        <p style={{ fontSize: 16, color: "var(--muted)", lineHeight: 1.7, maxWidth: 420, margin: "0 auto 44px" }}>
          No contracts. No surprises. Transparent flat-rate pricing.
        </p>
        <Link href="/book" className="btn-primary" style={{ fontSize: 16, padding: "18px 44px" }}>Get a quote →</Link>
      </section>

      {/* ═══ FOR CLEANERS ══════════════════════════════════ */}
      <section style={{ margin: "0 48px 80px", borderRadius: 20, background: "var(--bg2)", border: "1px solid rgba(30,26,23,0.08)", padding: "52px 60px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" as const, gap: 28 }}>
        <div>
          <div style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 12 }}>For cleaners</div>
          <h3 style={{ fontFamily: "var(--serif)", fontSize: 30, fontWeight: 400, marginBottom: 10 }}>Work on your terms.</h3>
          <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.7, maxWidth: 440 }}>Keep 70% per job. 100% of tips. Flexible schedule — you pick which jobs to accept.</p>
        </div>
        <a href="/apply" style={{ display: "inline-block", border: "1px solid rgba(30,26,23,0.2)", borderRadius: 100, padding: "13px 28px", fontSize: 14, color: "var(--text)", textDecoration: "none" }}>Apply to join →</a>
      </section>

      {/* ═══ FOOTER ════════════════════════════════════════ */}
      <footer style={{ padding: "28px 48px", borderTop: "1px solid rgba(30,26,23,0.08)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" as const, gap: 16, background: "var(--bg)" }}>
        <Image src="/logo-nav.svg" alt="Shynly" width={88} height={30} style={{ objectFit: "contain", opacity: 0.5 }} />
        <span style={{ fontSize: 13, color: "var(--muted)" }}>© 2026 Shynly · Dallas, TX</span>
      </footer>
    </div>
  );
}
