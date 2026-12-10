"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const KITCHEN_PHOTO = "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=1600&q=80&auto=format&fit=crop";

const SERVICES = [
  {
    name: "Standard Clean",   tag: "Recurring",
    desc: "Every room, every surface. Regular maintenance that keeps your home consistently spotless.",
    detail: "Kitchen · Bathrooms · Bedrooms · Living Areas · Dusting · Vacuuming",
    price: "From $96",
  },
  {
    name: "Deep Clean",       tag: "Thorough",
    desc: "Every corner, inside appliances, baseboards, blinds. The full reset your home deserves.",
    detail: "Everything in Standard + Oven · Fridge · Blinds · Baseboards · Window tracks",
    price: "From $144",
  },
  {
    name: "Move-Out Clean",   tag: "Complete",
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

// Marble counter — close-up top-down stone surface
const COUNTER_PHOTO = "https://images.unsplash.com/photo-1584697964358-3e14e4cd7a7e?w=1600&q=85&auto=format&fit=crop";

const SWEEP_ROWS = [
  { x0: 0.06, x1: 0.94, y: 0.25 },
  { x0: 0.94, x1: 0.06, y: 0.52 },
  { x0: 0.06, x1: 0.94, y: 0.78 },
];
const ROW_DUR     = 2600;
const ROW_PAUSE   = 600;
const RESTART_P   = 2800;

// ── Realistic 3D sponge SVG ───────────────────────────────────────
function Sponge3D() {
  return (
    <svg viewBox="0 0 148 88" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", overflow: "visible" }}>
      {/* Cast shadow on counter */}
      <ellipse cx="74" cy="86" rx="66" ry="7" fill="rgba(0,0,0,0.28)" />

      {/* Green scrubber pad — bottom */}
      <rect x="6"  y="50" width="136" height="30" rx="8" fill="#1A5E28" />
      <rect x="6"  y="50" width="136" height="12" rx="4" fill="#236B30" />
      {/* Scrubber vertical ridges */}
      {[18,30,42,54,66,78,90,102,114,126].map(x => (
        <rect key={x} x={x} y="50" width="6" height="30" rx="2" fill="rgba(0,0,0,0.12)" />
      ))}
      {/* Scrubber top highlight */}
      <rect x="6"  y="50" width="136" height="5"  rx="3" fill="rgba(255,255,255,0.14)" />

      {/* Yellow foam body */}
      <rect x="3"  y="8"  width="142" height="52" rx="11" fill="#D4890A" />
      {/* Foam main face */}
      <rect x="3"  y="8"  width="142" height="46" rx="11" fill="#F9C61E" />
      {/* Foam top highlight band */}
      <rect x="10" y="10" width="126" height="16" rx="7"  fill="rgba(255,255,255,0.38)" />
      {/* Foam secondary highlight */}
      <rect x="10" y="10" width="52"  height="6"  rx="3"  fill="rgba(255,255,255,0.22)" />

      {/* Pores — irregular ellipses for texture */}
      {([
        [22,22,5,3.5],[44,18,4,3],[68,24,6,4],[92,20,5,3.5],[116,22,5,3.5],[134,18,4,3],
        [15,36,4,3],[36,32,5,3.5],[58,38,6,4],[80,34,4,3],[104,38,5,3.5],[126,36,4,3],
        [28,48,4,3],[52,48,5,3.5],[76,50,4,3],[100,48,5,3.5],[120,46,4,3],
      ] as [number,number,number,number][]).map(([cx,cy,rx,ry],i) => (
        <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill="rgba(0,0,0,0.13)" />
      ))}

      {/* Left-side 3D depth face */}
      <rect x="3"  y="8"  width="12"  height="52" rx="4" fill="rgba(0,0,0,0.08)"  />
      {/* Right-side darker edge */}
      <rect x="133" y="8" width="12"  height="52" rx="4" fill="rgba(0,0,0,0.12)"  />
      {/* Bottom foam/scrubber junction shadow */}
      <rect x="3"  y="50" width="142" height="8"  rx="0" fill="rgba(0,0,0,0.10)" />

      {/* Wet sheen on leading left edge */}
      <rect x="3"  y="8"  width="18"  height="52" rx="8" fill="rgba(255,255,255,0.18)" />
    </svg>
  );
}

// ── Realistic stains — heavy enough to see clearly on any surface ─
function paintStains(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.save();
  ctx.globalCompositeOperation = "source-over";

  // Solid grime base — deliberately visible
  const base = ctx.createLinearGradient(0, 0, w, h);
  base.addColorStop(0,   "rgba(70,46,18,0.78)");
  base.addColorStop(0.4, "rgba(58,36,12,0.72)");
  base.addColorStop(1,   "rgba(66,42,16,0.76)");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  // Coffee / tea rings
  ctx.filter = "blur(1.5px)";
  const rings: [number,number,number][] = [
    [w*0.16, h*0.25, h*0.14], [w*0.70, h*0.32, h*0.13],
    [w*0.42, h*0.68, h*0.11], [w*0.84, h*0.60, h*0.16],
    [w*0.28, h*0.78, h*0.10], [w*0.58, h*0.16, h*0.14],
  ];
  rings.forEach(([cx,cy,r]) => {
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI*2);
    ctx.lineWidth = 5 + Math.random()*4;
    ctx.strokeStyle = "rgba(30,12,2,0.80)";
    ctx.stroke();
    ctx.beginPath(); ctx.arc(cx+r*0.08, cy-r*0.08, r*0.65, 0.3, Math.PI*1.6);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(30,12,2,0.45)";
    ctx.stroke();
  });

  // Grease blobs
  for (let i = 0; i < 16; i++) {
    const x = Math.random()*w, y = Math.random()*h;
    const r = h*0.04 + Math.random()*h*0.09;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0,   "rgba(40,22,4,0.80)");
    g.addColorStop(0.5, "rgba(34,18,2,0.55)");
    g.addColorStop(1,   "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI*2); ctx.fill();
  }

  // Water stain ovals
  for (let i = 0; i < 8; i++) {
    const x = Math.random()*w, y = Math.random()*h;
    const rx = h*0.06 + Math.random()*h*0.10;
    const ry = rx*(0.4 + Math.random()*0.4);
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, Math.random()*Math.PI, 0, Math.PI*2);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(110,80,40,0.55)";
    ctx.stroke();
  }
  ctx.filter = "none";
  ctx.restore();
}

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);
  const [introFade, setIntroFade] = useState(false);
  const [scrolled,  setScrolled]  = useState(false);

  const canvasRef   = useRef<HTMLCanvasElement>(null);
  const rafRef      = useRef<number>(0);
  const startRef    = useRef<number>(0);
  const [sponge, setSponge] = useState({ x: -300, y: -300, dir: 1 });

  // Intro
  useEffect(() => {
    const t1 = setTimeout(() => setIntroFade(true), 1800);
    const t2 = setTimeout(() => setShowIntro(false), 2600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  // Scroll-aware nav
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Init dirty canvas — measure canvas itself, handle DPR
  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Measure the canvas's actual CSS display size
    const rect = canvas.getBoundingClientRect();
    const dpr  = window.devicePixelRatio || 1;
    const w = Math.round(rect.width  || canvas.offsetWidth  || 900);
    const h = Math.round(rect.height || canvas.offsetHeight || 340);
    canvas.width  = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    paintStains(ctx, w, h);
  }, []);

  // Auto-wipe animation — all coords in CSS pixels (DPR-independent)
  const runSweep = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    initCanvas();
    // CSS display size (not canvas.width which is DPR-scaled)
    const cssW = canvas.getBoundingClientRect().width  || canvas.offsetWidth  || 900;
    const cssH = canvas.getBoundingClientRect().height || canvas.offsetHeight || 340;
    if (cssW < 10 || cssH < 10) return;
    const dpr  = window.devicePixelRatio || 1;
    startRef.current = performance.now();
    const nRows = SWEEP_ROWS.length;

    const tick = (now: number) => {
      const elapsed = now - startRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let rowIdx = -1, rowT = 0;
      for (let i = 0; i < nRows; i++) {
        const rs = i * (ROW_DUR + ROW_PAUSE);
        const re = rs + ROW_DUR;
        if (elapsed >= rs && elapsed < re) { rowIdx = i; rowT = (elapsed - rs) / ROW_DUR; break; }
      }

      const total = nRows * (ROW_DUR + ROW_PAUSE) + RESTART_P;
      if (elapsed >= total) { rafRef.current = requestAnimationFrame(() => runSweep()); return; }

      if (rowIdx >= 0) {
        const sr = SWEEP_ROWS[rowIdx];
        const e  = rowT < 0.5 ? 2*rowT*rowT : -1+(4-2*rowT)*rowT;
        // CSS pixel positions (the canvas ctx is scaled by DPR internally via initCanvas)
        const px = (sr.x0 + (sr.x1 - sr.x0)*e) * cssW;
        const py = sr.y * cssH;
        const dir = sr.x1 > sr.x0 ? 1 : -1;
        setSponge({ x: px, y: py, dir });

        const r = cssH * 0.26; // wipe radius relative to surface height
        ctx.globalCompositeOperation = "destination-out";
        [[0, 1], [-r*0.35, 0.65], [r*0.35, 0.65]].forEach(([dy, alpha]) => {
          const g = ctx.createRadialGradient(px, py+dy, 0, px, py+dy, r);
          g.addColorStop(0,    `rgba(0,0,0,${alpha})`);
          g.addColorStop(0.6,  `rgba(0,0,0,${alpha*0.85})`);
          g.addColorStop(1,    "rgba(0,0,0,0)");
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(px, py+(dy as number), r, 0, Math.PI*2); ctx.fill();
        });
        ctx.globalCompositeOperation = "source-over";
      } else {
        setSponge({ x: -300, y: -300, dir: 1 });
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [initCanvas]);

  // Re-init canvas if window resizes
  useEffect(() => {
    const onResize = () => { cancelAnimationFrame(rafRef.current); runSweep(); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [runSweep]);

  useEffect(() => {
    // Wait for layout + image to settle before reading canvas dimensions
    const t = setTimeout(() => runSweep(), 1000);
    return () => { clearTimeout(t); cancelAnimationFrame(rafRef.current); };
  }, [runSweep]);

  return (
    <div style={{ background: "var(--bg)" }}>

      {/* INTRO SPLASH */}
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
            <span style={{ fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--muted)" }}>Dallas, TX</span>
          </div>
        </div>
      )}

      {/* NAV — transparent until scroll */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "20px 48px",
        background: scrolled ? "rgba(250,247,242,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(30,26,23,0.07)" : "none",
        transition: "background 0.4s ease, border-color 0.4s ease",
      }}>
        <Image src="/logo-nav.svg" alt="Shynly" width={110} height={38} style={{
          objectFit: "contain",
          filter: scrolled ? "none" : "brightness(0) invert(1)",
          transition: "filter 0.4s ease",
        }} />
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {["#services:Services","#areas:Areas"].map(item => {
            const [href, label] = item.split(":");
            return (
              <a key={href} href={href} style={{ fontSize: 14, color: scrolled ? "var(--muted)" : "rgba(255,255,255,0.78)", textDecoration: "none", transition: "color 0.4s" }}>{label}</a>
            );
          })}
          <Link href="/book" style={{
            fontSize: 13, padding: "10px 22px", borderRadius: 100,
            background: scrolled ? "var(--coral)" : "rgba(255,255,255,0.18)",
            color: "#fff", textDecoration: "none",
            border: scrolled ? "none" : "1px solid rgba(255,255,255,0.3)",
            transition: "background 0.4s, border 0.4s",
          }}>Get a quote</Link>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ height: "100vh", position: "relative", overflow: "hidden", display: "flex", alignItems: "center" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={KITCHEN_PHOTO} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", filter: "brightness(0.68)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(12,8,5,0.68) 0%, rgba(12,8,5,0.25) 55%, transparent 100%)" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 160, background: "linear-gradient(to bottom, transparent, rgba(250,247,242,0.95))" }} />
        <div style={{ position: "relative", zIndex: 2, padding: "0 72px", maxWidth: 680, opacity: showIntro ? 0 : 1, transform: showIntro ? "translateY(20px)" : "none", transition: "opacity 0.9s ease 0.3s, transform 0.9s ease 0.3s" }}>
          <div style={{ fontSize: 11, letterSpacing: "0.22em", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", marginBottom: 20 }}>Residential cleaning · Dallas, TX</div>
          <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(52px, 6vw, 88px)", fontWeight: 400, lineHeight: 1.02, letterSpacing: "-1px", color: "#fff", marginBottom: 10 }}>A cleaner home,</h1>
          <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(52px, 6vw, 88px)", fontWeight: 700, fontStyle: "italic", lineHeight: 1.02, letterSpacing: "-1px", color: "#fff", marginBottom: 32 }}>this week.</h1>
          <Link href="/book" style={{ display: "inline-block", background: "var(--coral)", color: "#fff", borderRadius: 100, padding: "15px 32px", fontSize: 15, fontWeight: 500, textDecoration: "none" }}>Get a quote →</Link>
        </div>
        <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: showIntro ? 0 : 0.4, transition: "opacity 1s ease 1.2s" }}>
          <div style={{ width: 1, height: 48, background: "var(--text)" }} />
          <span style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text)" }}>Scroll</span>
        </div>
      </section>

      {/* SPONGE WIPE — real counter photo */}
      <section style={{ padding: "80px 0 0", background: "var(--bg)" }}>
        <div style={{ textAlign: "center", marginBottom: 36, padding: "0 48px" }}>
          <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 14 }}>The difference</div>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(34px, 4vw, 54px)", fontWeight: 400, letterSpacing: "-0.5px", lineHeight: 1.1 }}>
            Watch the mess disappear.
          </h2>
        </div>

        {/* Counter frame with perspective tilt */}
        <div style={{ padding: "0 48px 80px" }}>
          {/* Zoom-in entrance wrapper — separate from canvas container so CSS animation
              doesn't clobber the inline rotateX transform */}
          <div className="counter-zoom" style={{ perspective: "900px", perspectiveOrigin: "50% 0%" }}>
            <div
              style={{
                position: "relative",
                borderRadius: 20,
                overflow: "hidden",
                height: "clamp(240px, 36vw, 480px)",
                transform: "rotateX(5deg)",
                transformOrigin: "50% 0%",
                boxShadow: "0 24px 80px rgba(0,0,0,0.26), 0 8px 24px rgba(0,0,0,0.14)",
              }}
            >
              {/* Clean marble counter — close-up top-down stone surface */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={COUNTER_PHOTO}
                alt="marble counter being cleaned"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center center" }}
                draggable={false}
              />

              {/* Dirty grime canvas — sits on top of the clean photo */}
              <canvas
                ref={canvasRef}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }}
              />

              {/* 3D Sponge — rides along the wipe path */}
              <div style={{
                position: "absolute",
                left: sponge.x, top: sponge.y,
                transform: `translate(-50%, -50%) rotate(${sponge.dir > 0 ? -8 : 172}deg) scaleY(0.88)`,
                width: "clamp(104px, 10.5vw, 160px)",
                pointerEvents: "none",
                filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.55)) drop-shadow(0 4px 8px rgba(0,0,0,0.28))",
                zIndex: 10,
                opacity: sponge.x < -100 ? 0 : 1,
                transition: "opacity 0.3s",
              }}>
                <Sponge3D />
              </div>

              {/* After Shynly badge */}
              <div style={{ position: "absolute", bottom: 16, right: 24, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.7)", textShadow: "0 1px 6px rgba(0,0,0,0.5)" }}>
                After Shynly ✦
              </div>
            </div>
          </div>

          {/* Physical counter edge — anchors the surface visually */}
          <div style={{
            height: 20,
            background: "linear-gradient(to bottom, #D4CCC2, #BEB6AC)",
            borderRadius: "0 0 14px 14px",
            margin: "0 20px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
          }} />
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: "96px 72px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ marginBottom: 56 }}>
          <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 14 }}>What we offer</div>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(34px, 4vw, 52px)", fontWeight: 400, letterSpacing: "-0.5px", lineHeight: 1.1 }}>Three services.<br /><em>One standard of excellence.</em></h2>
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

      {/* AREAS */}
      <section id="areas" style={{ background: "var(--bg2)", padding: "80px 72px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 14 }}>Coverage</div>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(30px, 3.5vw, 46px)", fontWeight: 400, letterSpacing: "-0.5px", marginBottom: 36 }}><em>Serving</em> Dallas.</h2>
          <div style={{ display: "flex", flexWrap: "wrap" as const, gap: 10 }}>
            {AREAS.map(a => (
              <span key={a} style={{ fontSize: 13, padding: "8px 18px", borderRadius: 100, border: "1px solid rgba(30,26,23,0.14)", color: "var(--muted)" }}>{a}</span>
            ))}
            <span style={{ fontSize: 13, padding: "8px 18px", borderRadius: 100, border: "1px dashed rgba(30,26,23,0.14)", color: "rgba(30,26,23,0.3)" }}>+ Expanding</span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "120px 48px", textAlign: "center" as const, background: "var(--bg)" }}>
        <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 20 }}>Get started</div>
        <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(40px, 5.5vw, 72px)", fontWeight: 400, letterSpacing: "-0.5px", lineHeight: 1.08, marginBottom: 20 }}>Book your first clean<br /><em style={{ color: "var(--coral)" }}>in under 2 minutes.</em></h2>
        <p style={{ fontSize: 16, color: "var(--muted)", lineHeight: 1.7, maxWidth: 420, margin: "0 auto 44px" }}>No contracts. No surprises. Transparent flat-rate pricing.</p>
        <Link href="/book" className="btn-primary" style={{ fontSize: 16, padding: "18px 44px" }}>Get a quote →</Link>
      </section>

      {/* FOR CLEANERS */}
      <section style={{ margin: "0 48px 80px", borderRadius: 20, background: "var(--bg2)", border: "1px solid rgba(30,26,23,0.08)", padding: "52px 60px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" as const, gap: 28 }}>
        <div>
          <div style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 12 }}>For cleaners</div>
          <h3 style={{ fontFamily: "var(--serif)", fontSize: 30, fontWeight: 400, marginBottom: 10 }}>Work on your terms.</h3>
          <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.7, maxWidth: 440 }}>Keep 70% per job. 100% of tips. Flexible schedule — you pick which jobs to accept.</p>
        </div>
        <a href="/apply" style={{ display: "inline-block", border: "1px solid rgba(30,26,23,0.2)", borderRadius: 100, padding: "13px 28px", fontSize: 14, color: "var(--text)", textDecoration: "none" }}>Apply to join →</a>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "28px 48px", borderTop: "1px solid rgba(30,26,23,0.08)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" as const, gap: 16, background: "var(--bg)" }}>
        <Image src="/logo-nav.svg" alt="Shynly" width={88} height={30} style={{ objectFit: "contain", opacity: 0.5 }} />
        <span style={{ fontSize: 13, color: "var(--muted)" }}>© 2026 Shynly · Dallas, TX</span>
      </footer>
    </div>
  );
}
