"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Professional cleaning service photo (woman cleaning kitchen counter)
const KITCHEN_PHOTO = "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=1600&q=80&auto=format&fit=crop";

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

export default function Home() {
  const [visible, setVisible] = useState(false);
  // Sponge wipe canvas
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wipeAreaRef = useRef<HTMLDivElement>(null);
  const isWiping = useRef(false);
  const spongeRef = useRef<HTMLDivElement>(null);
  const [spongePos, setSpongePos] = useState({ x: -100, y: -100 });
  const [wiped, setWiped] = useState(0); // % clean

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  // Init canvas with "dirty" fill
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    ctx.fillStyle = "rgba(80,52,32,0.72)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // Add "stain" blobs
    for (let i = 0; i < 18; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const r = 20 + Math.random() * 60;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(${60+Math.floor(Math.random()*40)},${35+Math.floor(Math.random()*20)},10,0.55)`);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
  }, []);

  const wipe = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    const area = wipeAreaRef.current;
    if (!canvas || !area) return;
    const rect = area.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    // Move sponge UI
    setSpongePos({ x, y });
    // Erase on canvas
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.globalCompositeOperation = "destination-out";
    const r = 48;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "rgba(0,0,0,1)");
    g.addColorStop(0.6, "rgba(0,0,0,0.9)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.globalCompositeOperation = "source-over";
    // Estimate % wiped
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i] < 128) transparent++;
    setWiped(Math.round((transparent / (canvas.width * canvas.height)) * 100));
  }, []);

  return (
    <div style={{ background: "var(--bg)" }}>

      {/* ═══ NAV ═══════════════════════════════════════════ */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "20px 48px",
        background: "rgba(250,247,242,0.92)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(30,26,23,0.07)",
      }}>
        <Image src="/logo-nav.svg" alt="Shynly" width={110} height={38} style={{ objectFit: "contain" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <a href="#services" style={{ fontSize: 14, color: "var(--muted)", textDecoration: "none" }}>Services</a>
          <a href="#areas"    style={{ fontSize: 14, color: "var(--muted)", textDecoration: "none" }}>Areas</a>
          <Link href="/book" className="btn-primary" style={{ fontSize: 13, padding: "10px 22px" }}>
            Get a quote
          </Link>
        </div>
      </nav>

      {/* ═══ HERO — Full screen kitchen ════════════════════ */}
      <section style={{
        height: "100vh",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
      }}>
        {/* Kitchen photo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={KITCHEN_PHOTO}
          alt=""
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            filter: "brightness(0.72)",
          }}
        />
        {/* Left gradient for text legibility */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(90deg, rgba(15,10,8,0.72) 0%, rgba(15,10,8,0.3) 55%, transparent 100%)",
        }} />
        {/* Bottom fade */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          height: 160,
          background: "linear-gradient(to bottom, transparent, rgba(250,247,242,0.95))",
        }} />

        {/* Copy */}
        <div style={{
          position: "relative", zIndex: 2,
          padding: "0 72px",
          maxWidth: 680,
          opacity: visible ? 1 : 0,
          transform: visible ? "none" : "translateY(20px)",
          transition: "opacity 1s ease 0.1s, transform 1s ease 0.1s",
        }}>
          <div style={{
            fontSize: 11,
            letterSpacing: "0.22em",
            color: "rgba(255,255,255,0.55)",
            textTransform: "uppercase",
            marginBottom: 20,
          }}>
            Residential cleaning · Dallas, TX
          </div>
          <h1 style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(52px, 6vw, 88px)",
            fontWeight: 400,
            lineHeight: 1.02,
            letterSpacing: "-1px",
            color: "#fff",
            marginBottom: 10,
          }}>
            A cleaner home,
          </h1>
          <h1 style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(52px, 6vw, 88px)",
            fontWeight: 700,
            fontStyle: "italic",
            lineHeight: 1.02,
            letterSpacing: "-1px",
            color: "#fff",
            marginBottom: 32,
          }}>
            this week.
          </h1>
          <Link href="/book" className="btn-primary" style={{ fontSize: 15 }}>
            Get a quote →
          </Link>
        </div>

        {/* Scroll hint */}
        <div style={{
          position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
          opacity: visible ? 0.4 : 0,
          transition: "opacity 1s ease 1.2s",
        }}>
          <div style={{ width: 1, height: 48, background: "var(--text)" }} />
          <span style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text)" }}>Scroll</span>
        </div>
      </section>

      {/* ═══ SPONGE WIPE — Interactive ═════════════════════ */}
      <section style={{ padding: "96px 0 0", background: "var(--bg)" }}>
        <div style={{ textAlign: "center", marginBottom: 40, padding: "0 48px" }}>
          <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 14 }}>
            Try it yourself
          </div>
          <h2 style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(34px, 4vw, 54px)",
            fontWeight: 400,
            letterSpacing: "-0.5px",
            lineHeight: 1.1,
          }}>
            Wipe the mess away.
          </h2>
          <p style={{ fontSize: 15, color: "var(--muted)", marginTop: 14 }}>
            {wiped < 20
              ? "Drag your sponge across the surface ↓"
              : wiped < 60
              ? "Keep going…"
              : wiped < 90
              ? "Looking clean!"
              : "✦ Spotless. That's the Shynly standard."}
          </p>
        </div>

        {/* Wipe area */}
        <div
          ref={wipeAreaRef}
          style={{
            position: "relative",
            width: "100%",
            height: "clamp(260px, 42vw, 580px)",
            overflow: "hidden",
            cursor: "none",
            userSelect: "none",
            touchAction: "none",
          }}
          onMouseDown={e => { isWiping.current = true; wipe(e.clientX, e.clientY); }}
          onMouseMove={e => {
            const rect = wipeAreaRef.current!.getBoundingClientRect();
            setSpongePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
            if (isWiping.current) wipe(e.clientX, e.clientY);
          }}
          onMouseUp={() => { isWiping.current = false; }}
          onMouseLeave={() => { isWiping.current = false; setSpongePos({ x: -200, y: -200 }); }}
          onTouchStart={e => { isWiping.current = true; wipe(e.touches[0].clientX, e.touches[0].clientY); }}
          onTouchMove={e => { e.preventDefault(); wipe(e.touches[0].clientX, e.touches[0].clientY); }}
          onTouchEnd={() => { isWiping.current = false; }}
        >
          {/* Clean surface underneath */}
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(170deg, #F8F5F0 0%, #EDE8E0 100%)",
          }}>
            {/* Marble veins */}
            <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.25 }} viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice">
              <path d="M0 120 Q300 80 600 180 T1200 150" fill="none" stroke="#C8B8A8" strokeWidth="2"/>
              <path d="M0 300 Q200 260 500 340 T1200 310" fill="none" stroke="#C8B8A8" strokeWidth="1.5"/>
              <path d="M100 0 Q180 200 160 500" fill="none" stroke="#D0C0B0" strokeWidth="1"/>
              <path d="M700 0 Q780 150 750 500" fill="none" stroke="#C8B8A8" strokeWidth="1.5"/>
              <path d="M0 420 Q400 380 800 460 T1200 420" fill="none" stroke="#C0B0A0" strokeWidth="1"/>
            </svg>
            {/* "Clean" label */}
            <div style={{
              position: "absolute", bottom: 24, right: 32,
              fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase",
              color: "var(--muted)", opacity: 0.5,
            }}>After Shynly ✦</div>
          </div>

          {/* Dirty canvas overlay */}
          <canvas
            ref={canvasRef}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          />

          {/* Sponge cursor */}
          <div
            ref={spongeRef}
            style={{
              position: "absolute",
              left: spongePos.x,
              top: spongePos.y,
              transform: "translate(-50%, -50%) rotate(-15deg)",
              width: 72,
              pointerEvents: "none",
              filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.35))",
              zIndex: 10,
              transition: "opacity 0.2s",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/sponge.jpg" alt="" style={{ width: "100%", borderRadius: 8 }} draggable={false} />
          </div>

          {/* Progress bar */}
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0,
            height: 3,
            background: "rgba(30,26,23,0.08)",
          }}>
            <div style={{
              height: "100%",
              width: `${wiped}%`,
              background: "var(--coral)",
              transition: "width 0.1s",
            }} />
          </div>
        </div>
      </section>

      {/* ═══ SERVICES ══════════════════════════════════════ */}
      <section id="services" style={{ padding: "96px 72px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ marginBottom: 56 }}>
          <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 14 }}>What we offer</div>
          <h2 style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(34px, 4vw, 52px)",
            fontWeight: 400,
            letterSpacing: "-0.5px",
            lineHeight: 1.1,
          }}>
            Three services.<br /><em>One standard of excellence.</em>
          </h2>
        </div>

        {SERVICES.map((s, i) => (
          <div key={s.name}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 2fr auto",
              gap: 32,
              alignItems: "start",
              padding: "36px 0",
            }}>
              {/* Left: name + tag */}
              <div>
                <div style={{
                  display: "inline-block",
                  fontSize: 10,
                  fontWeight: 500,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--coral)",
                  marginBottom: 10,
                }}>
                  {s.tag}
                </div>
                <div style={{ fontFamily: "var(--serif)", fontSize: 24, fontWeight: 500, letterSpacing: "-0.3px", color: "var(--text)" }}>
                  {s.name}
                </div>
              </div>

              {/* Middle: description + includes */}
              <div>
                <p style={{ fontSize: 15, lineHeight: 1.75, color: "var(--muted)", marginBottom: 10 }}>{s.desc}</p>
                <p style={{ fontSize: 12, color: "rgba(30,26,23,0.4)", lineHeight: 1.8 }}>{s.detail}</p>
              </div>

              {/* Right: price */}
              <div style={{ textAlign: "right", whiteSpace: "nowrap" as const }}>
                <div style={{ fontFamily: "var(--serif)", fontSize: 28, fontWeight: 600, color: "var(--text)" }}>{s.price}</div>
                <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>per visit</div>
              </div>
            </div>
            {i < SERVICES.length - 1 && (
              <div style={{ height: 1, background: "rgba(30,26,23,0.08)" }} />
            )}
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
          <h2 style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(30px, 3.5vw, 46px)",
            fontWeight: 400,
            letterSpacing: "-0.5px",
            marginBottom: 36,
          }}>
            <em>Serving</em> Dallas.
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap" as const, gap: 10 }}>
            {AREAS.map(a => (
              <span key={a} style={{
                fontSize: 13,
                padding: "8px 18px",
                borderRadius: 100,
                border: "1px solid rgba(30,26,23,0.14)",
                color: "var(--muted)",
              }}>{a}</span>
            ))}
            <span style={{
              fontSize: 13,
              padding: "8px 18px",
              borderRadius: 100,
              border: "1px dashed rgba(30,26,23,0.14)",
              color: "rgba(30,26,23,0.3)",
            }}>+ Expanding</span>
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══════════════════════════════════════════ */}
      <section style={{ padding: "120px 48px", textAlign: "center" as const, background: "var(--bg)" }}>
        <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 20 }}>Get started</div>
        <h2 style={{
          fontFamily: "var(--serif)",
          fontSize: "clamp(40px, 5.5vw, 72px)",
          fontWeight: 400,
          letterSpacing: "-0.5px",
          lineHeight: 1.08,
          marginBottom: 20,
        }}>
          Book your first clean<br /><em style={{ color: "var(--coral)" }}>in under 2 minutes.</em>
        </h2>
        <p style={{ fontSize: 16, color: "var(--muted)", lineHeight: 1.7, marginBottom: 44, maxWidth: 420, margin: "0 auto 44px" }}>
          No contracts. No surprises. Transparent flat-rate pricing.
        </p>
        <Link href="/book" className="btn-primary" style={{ fontSize: 16, padding: "18px 44px" }}>
          Get a quote →
        </Link>
      </section>

      {/* ═══ FOR CLEANERS ══════════════════════════════════ */}
      <section style={{
        margin: "0 48px 80px",
        borderRadius: 20,
        background: "var(--bg2)",
        border: "1px solid rgba(30,26,23,0.08)",
        padding: "52px 60px",
        display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" as const, gap: 28,
      }}>
        <div>
          <div style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 12 }}>For cleaners</div>
          <h3 style={{ fontFamily: "var(--serif)", fontSize: 30, fontWeight: 400, marginBottom: 10 }}>Work on your terms.</h3>
          <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.7, maxWidth: 440 }}>
            Keep 70% per job. 100% of tips. Flexible schedule — you pick which jobs to accept.
          </p>
        </div>
        <a href="/apply" className="btn-ghost">Apply to join →</a>
      </section>

      {/* ═══ FOOTER ════════════════════════════════════════ */}
      <footer style={{
        padding: "28px 48px",
        borderTop: "1px solid rgba(30,26,23,0.08)",
        display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" as const, gap: 16,
        background: "var(--bg)",
      }}>
        <Image src="/logo-nav.svg" alt="Shynly" width={88} height={30} style={{ objectFit: "contain", opacity: 0.5 }} />
        <span style={{ fontSize: 13, color: "var(--muted)" }}>© 2026 Shynly · Dallas, TX</span>
      </footer>
    </div>
  );
}
