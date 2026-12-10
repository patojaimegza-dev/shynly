"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import BookingModal from "@/components/BookingModal";

// ── Cinematic phases ──────────────────────────────────────────────
// 0: black screen
// 1: brand name appears
// 2: tagline appears
// 3: aperture opens
// 4: full hero revealed + object
// 5: CTA appears
// 6: interactive mode (cursor tilt active)

const SERVICES = [
  { code: "SVC-01", title: "Standard Clean", desc: "Every room, every surface. Regular maintenance that keeps your home consistently spotless.", from: "$96", tag: "RECURRING" },
  { code: "SVC-02", title: "Deep Clean", desc: "Every corner, inside appliances, baseboards, blinds. The thorough reset your home deserves.", from: "$144", tag: "THOROUGH" },
  { code: "SVC-03", title: "Move-Out Clean", desc: "Landlord-inspection ready. Get your full deposit back — guaranteed.", from: "$168", tag: "COMPLETE" },
];
const PRICING = [
  { size: "1 BR", s: 96, d: 144, m: 168 },
  { size: "2 BR", s: 128, d: 192, m: 224 },
  { size: "3 BR", s: 160, d: 240, m: 280 },
  { size: "4 BR+", s: 200, d: 300, m: 350 },
];
const AREAS = ["Lower Greenville","M Streets","Knox-Henderson","Uptown","Highland Park","University Park","East Dallas","Lakewood","Preston Hollow","Park Cities","North Dallas","Addison"];

export default function Home() {
  const [phase, setPhase] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [modal, setModal] = useState(false);
  const [time, setTime] = useState("");
  const [sound, setSound] = useState(false);

  // Cinematic sequence
  useEffect(() => {
    const seq = [
      [300, () => setPhase(1)],
      [1200, () => setPhase(2)],
      [2200, () => setPhase(3)],
      [3000, () => setPhase(4)],
      [4200, () => setPhase(5)],
      [5000, () => setPhase(6)],
    ] as [number, () => void][];
    const timers = seq.map(([ms, fn]) => setTimeout(fn, ms));
    return () => timers.forEach(clearTimeout);
  }, []);

  // Live clock
  useEffect(() => {
    const tick = () => {
      const n = new Date();
      setTime(`${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}:${String(n.getSeconds()).padStart(2,"0")}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Cursor tilt
  useEffect(() => {
    if (phase < 6) return;
    const fn = (e: MouseEvent) => setMouse({
      x: (e.clientX / window.innerWidth - 0.5) * 2,
      y: (e.clientY / window.innerHeight - 0.5) * 2,
    });
    window.addEventListener("mousemove", fn);
    return () => window.removeEventListener("mousemove", fn);
  }, [phase]);

  const tiltX = mouse.y * -15;
  const tiltY = mouse.x * 15;

  return (
    <>
      {/* ══════════════════════════════════════
          CINEMATIC INTRO OVERLAY (phases 0-5)
      ══════════════════════════════════════ */}
      <div
        style={{
          position: "fixed", inset: 0, zIndex: 100,
          background: "#000",
          display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column",
          opacity: phase >= 4 ? 0 : 1,
          pointerEvents: phase >= 4 ? "none" : "all",
          transition: phase === 3 ? "opacity 1.4s ease-in-out" : "none",
        }}
      >
        {/* Grain on intro */}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.07,
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
          backgroundRepeat: "repeat",
        }} />

        {/* Brand name */}
        <div style={{
          opacity: phase >= 1 ? 1 : 0,
          transform: phase >= 1 ? "translateY(0)" : "translateY(16px)",
          transition: "opacity 0.9s ease, transform 0.9s ease",
          textAlign: "center",
        }}>
          <div style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.4em", color: "rgba(77,219,170,0.5)", marginBottom: 20, textTransform: "uppercase" }}>
            Dallas, Texas
          </div>
          <div style={{ fontSize: "clamp(48px, 10vw, 96px)", fontWeight: 900, letterSpacing: "-2px", color: "#fff", lineHeight: 1 }}>
            SHYNLY
          </div>
        </div>

        {/* Tagline */}
        <div style={{
          opacity: phase >= 2 ? 1 : 0,
          transform: phase >= 2 ? "translateY(0)" : "translateY(10px)",
          transition: "opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s",
          marginTop: 24,
          textAlign: "center",
        }}>
          <div style={{ fontFamily: "var(--mono)", fontSize: 13, letterSpacing: "0.2em", color: "rgba(255,255,255,0.35)", textTransform: "uppercase" }}>
            Professional Home Cleaning
          </div>
        </div>

        {/* Opening line */}
        <div style={{
          position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)",
          opacity: phase >= 2 ? 0.3 : 0,
          transition: "opacity 0.6s ease",
          fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.2em", color: "var(--mint)",
          whiteSpace: "nowrap",
        }}>
          Initializing<span style={{ animation: "blink 1s step-end infinite" }}>_</span>
        </div>
      </div>

      {/* ══════════════════════════════════════
          HERO — FULL SCREEN
      ══════════════════════════════════════ */}
      <section style={{
        position: "sticky", top: 0, zIndex: 10,
        height: "100vh", width: "100%", overflow: "hidden",
        background: "radial-gradient(ellipse 80% 70% at 50% 60%, #0D4F3A 0%, #061A12 60%, #020D09 100%)",
        display: "flex", alignItems: "center", justifyContent: "center",
        opacity: phase >= 4 ? 1 : 0,
        transition: "opacity 0.6s ease",
      }}>
        {/* Grain overlay */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none",
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
          backgroundRepeat: "repeat", opacity: 0.05,
        }} />

        {/* Grid */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none", opacity: 0.025,
          backgroundImage: "linear-gradient(rgba(77,219,170,1) 1px, transparent 1px), linear-gradient(90deg, rgba(77,219,170,1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }} />

        {/* Scanline */}
        <div style={{
          position: "absolute", left: 0, right: 0, height: 2, zIndex: 2, pointerEvents: "none",
          background: "linear-gradient(to bottom, transparent, rgba(77,219,170,0.06), transparent)",
          animation: "scanline 10s linear infinite",
        }} />

        {/* Fog blobs */}
        <div style={{ position: "absolute", width: 700, height: 700, top: "5%", left: "-10%", borderRadius: "50%", background: "radial-gradient(circle, rgba(77,219,170,0.06), transparent 70%)", filter: "blur(60px)", animation: "fogDrift 14s ease-in-out infinite alternate" }} />
        <div style={{ position: "absolute", width: 400, height: 400, bottom: "10%", right: "5%", borderRadius: "50%", background: "radial-gradient(circle, rgba(245,198,66,0.04), transparent 70%)", filter: "blur(60px)", animation: "fogDrift 10s ease-in-out infinite alternate-reverse" }} />

        {/* ── HUD: TOP LEFT ── */}
        <div style={{
          position: "absolute", top: 32, left: 36, zIndex: 10,
          opacity: phase >= 5 ? 1 : 0,
          transform: phase >= 5 ? "translateY(0)" : "translateY(-10px)",
          transition: "opacity 0.8s ease, transform 0.8s ease",
        }}>
          <Image src="/logo-oscuro.png" alt="Shynly" width={120} height={38} style={{ objectFit: "contain", filter: "brightness(0) invert(1)", opacity: 0.9 }} />
          <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(77,219,170,0.4)", letterSpacing: "0.1em", marginTop: 6 }}>
            // Copyright © 2026 Shynly
          </div>
        </div>

        {/* ── HUD: TOP RIGHT ── */}
        <div style={{
          position: "absolute", top: 32, right: 36, zIndex: 10, textAlign: "right",
          opacity: phase >= 5 ? 1 : 0,
          transform: phase >= 5 ? "translateY(0)" : "translateY(-10px)",
          transition: "opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s",
          fontFamily: "var(--mono)",
        }}>
          <div style={{ fontSize: 10, color: "rgba(77,219,170,0.4)", letterSpacing: "0.15em", marginBottom: 8 }}>////// Manifesto</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.65)", lineHeight: 2.2, letterSpacing: "0.05em" }}>
            "We are precision.<br />We are trust.<br />We are spotless."
          </div>
        </div>

        {/* ── HUD: TOP CENTER ── */}
        <div style={{
          position: "absolute", top: 32, left: "50%", transform: "translateX(-50%)", zIndex: 10, textAlign: "center",
          opacity: phase >= 5 ? 0.4 : 0, transition: "opacity 0.8s ease 0.2s",
          fontFamily: "var(--mono)",
        }}>
          <div style={{ fontSize: 9, color: "var(--mint)", letterSpacing: "0.2em", marginBottom: 4 }}>SYS.TIME</div>
          <div style={{ fontSize: 12, letterSpacing: "0.15em" }}>{time}<span style={{ animation: "blink 1s step-end infinite" }}>_</span></div>
        </div>

        {/* ════════════════════════════════
            CENTER OBJECT — Spray Bottle
        ════════════════════════════════ */}
        <div style={{
          position: "relative", zIndex: 10,
          transform: `perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
          transition: phase >= 6 ? "transform 0.12s ease-out" : "none",
        }}>
          {/* Outer glow ring */}
          <div style={{
            position: "absolute", inset: -60, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(77,219,170,0.08) 0%, transparent 70%)",
            animation: "glowPulse 4s ease-in-out infinite",
          }} />

          {/* Corner brackets */}
          {([["top:0;left:0;borderTop:1px solid;borderLeft:1px solid", "0 0"],
            ["top:0;right:0;borderTop:1px solid;borderRight:1px solid", "0 0"],
            ["bottom:0;left:0;borderBottom:1px solid;borderLeft:1px solid", "0 0"],
            ["bottom:0;right:0;borderBottom:1px solid;borderRight:1px solid", "0 0"]
          ]).map(([s], i) => (
            <div key={i} style={{
              position: "absolute",
              ...(Object.fromEntries(s.split(";").map(p => { const [k,v]=p.split(":"); return [k.trim(), v?.trim()]; }).filter(([k])=>k))),
              width: 20, height: 20,
              borderColor: "rgba(77,219,170,0.3)",
              opacity: 0.7,
            } as React.CSSProperties} />
          ))}

          {/* THE SPRAY BOTTLE */}
          <div style={{
            animation: "floatObj 7s ease-in-out infinite",
            filter: "drop-shadow(0 0 20px rgba(77,219,170,0.5)) drop-shadow(0 0 60px rgba(77,219,170,0.2))",
          }}>
            <svg width="260" height="340" viewBox="0 0 260 340" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Defs: glow filter */}
              <defs>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="blur"/>
                  <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
                <linearGradient id="bodyGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="rgba(77,219,170,0.08)"/>
                  <stop offset="50%" stopColor="rgba(77,219,170,0.15)"/>
                  <stop offset="100%" stopColor="rgba(77,219,170,0.05)"/>
                </linearGradient>
                <linearGradient id="nozzleGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="rgba(245,198,66,0.15)"/>
                  <stop offset="100%" stopColor="rgba(245,198,66,0.05)"/>
                </linearGradient>
              </defs>

              {/* === SPRAY MIST === */}
              <g opacity="0.6" style={{ animation: "glowPulse 2s ease-in-out infinite" }}>
                <circle cx="30" cy="80" r="3" fill="rgba(77,219,170,0.6)" />
                <circle cx="18" cy="68" r="2" fill="rgba(77,219,170,0.4)" />
                <circle cx="10" cy="88" r="1.5" fill="rgba(77,219,170,0.3)" />
                <circle cx="22" cy="58" r="1.5" fill="rgba(77,219,170,0.5)" />
                <circle cx="6" cy="72" r="1" fill="rgba(77,219,170,0.3)" />
                <circle cx="38" cy="62" r="2" fill="rgba(77,219,170,0.4)" />
                <circle cx="14" cy="100" r="1.5" fill="rgba(77,219,170,0.2)" />
                <circle cx="4" cy="58" r="1" fill="rgba(77,219,170,0.2)" />
                <circle cx="42" cy="50" r="1.5" fill="rgba(77,219,170,0.3)" />
                <circle cx="26" cy="45" r="1" fill="rgba(77,219,170,0.2)" />
              </g>

              {/* === NOZZLE TIP === */}
              <rect x="22" y="68" width="38" height="10" rx="5"
                fill="url(#nozzleGrad)" stroke="#F5C642" strokeWidth="1" filter="url(#glow)" />

              {/* === TRIGGER HOUSING === */}
              <path d="M60 60 L90 60 L90 100 Q90 110 80 110 L60 110 Q55 110 55 100 L55 70 Q55 60 60 60 Z"
                fill="url(#bodyGrad)" stroke="rgba(77,219,170,0.6)" strokeWidth="1.2" filter="url(#glow)" />

              {/* === TRIGGER (handle) === */}
              <path d="M75 75 Q95 78 100 90 Q105 102 92 108 L80 108 L80 95 Q88 92 86 85 Q84 78 75 76 Z"
                fill="rgba(77,219,170,0.06)" stroke="rgba(77,219,170,0.5)" strokeWidth="1" />

              {/* === FINGER GRIP === */}
              <line x1="82" y1="84" x2="90" y2="88" stroke="rgba(77,219,170,0.3)" strokeWidth="1" />
              <line x1="82" y1="89" x2="91" y2="93" stroke="rgba(77,219,170,0.3)" strokeWidth="1" />
              <line x1="82" y1="94" x2="90" y2="99" stroke="rgba(77,219,170,0.3)" strokeWidth="1" />

              {/* === NECK === */}
              <rect x="62" y="110" width="28" height="20" rx="4"
                fill="rgba(77,219,170,0.07)" stroke="rgba(77,219,170,0.4)" strokeWidth="1" />

              {/* === MAIN BOTTLE BODY === */}
              <rect x="52" y="130" width="100" height="175" rx="16"
                fill="url(#bodyGrad)" stroke="rgba(77,219,170,0.5)" strokeWidth="1.5" filter="url(#glow)" />

              {/* Body horizontal scan lines */}
              {[145,160,175,190,205,220,235,250,265,280].map(y => (
                <line key={y} x1="54" y1={y} x2="150" y2={y} stroke="rgba(77,219,170,0.07)" strokeWidth="1" />
              ))}

              {/* Body vertical edge highlights */}
              <line x1="52" y1="135" x2="52" y2="300" stroke="rgba(77,219,170,0.15)" strokeWidth="1" />
              <line x1="152" y1="135" x2="152" y2="300" stroke="rgba(77,219,170,0.08)" strokeWidth="1" />

              {/* === LABEL AREA === */}
              <rect x="60" y="165" width="84" height="80" rx="6"
                fill="rgba(77,219,170,0.04)" stroke="rgba(77,219,170,0.2)" strokeWidth="1" />
              {/* Logo inside label */}
              <text x="102" y="196" textAnchor="middle" fontFamily="monospace" fontSize="9"
                fill="rgba(77,219,170,0.5)" letterSpacing="2">SHYNLY</text>
              <line x1="68" y1="202" x2="136" y2="202" stroke="rgba(77,219,170,0.15)" strokeWidth="0.5" />
              <text x="102" y="215" textAnchor="middle" fontFamily="monospace" fontSize="6"
                fill="rgba(77,219,170,0.3)" letterSpacing="1">ECO CLEAN</text>
              {/* Sparkle inside label */}
              <path d="M102 225 L104 231 L110 231 L105 235 L107 241 L102 237 L97 241 L99 235 L94 231 L100 231 Z"
                fill="none" stroke="rgba(245,198,66,0.5)" strokeWidth="0.8" />

              {/* === BOTTOM CAP === */}
              <rect x="52" y="296" width="100" height="14" rx="8"
                fill="rgba(77,219,170,0.08)" stroke="rgba(77,219,170,0.3)" strokeWidth="1" />

              {/* === MEASUREMENT LINES === */}
              <line x1="155" y1="145" x2="162" y2="145" stroke="rgba(77,219,170,0.3)" strokeWidth="0.8" />
              <line x1="155" y1="175" x2="165" y2="175" stroke="rgba(77,219,170,0.4)" strokeWidth="0.8" />
              <line x1="155" y1="205" x2="162" y2="205" stroke="rgba(77,219,170,0.3)" strokeWidth="0.8" />
              <line x1="155" y1="235" x2="165" y2="235" stroke="rgba(77,219,170,0.4)" strokeWidth="0.8" />
              <line x1="155" y1="265" x2="162" y2="265" stroke="rgba(77,219,170,0.3)" strokeWidth="0.8" />

              {/* === TOP PUMP CAP === */}
              <rect x="62" y="118" width="28" height="8" rx="4"
                fill="rgba(77,219,170,0.12)" stroke="rgba(77,219,170,0.6)" strokeWidth="1" />

              {/* Corner dots */}
              <circle cx="52" cy="130" r="2.5" fill="rgba(77,219,170,0.6)" />
              <circle cx="152" cy="130" r="2.5" fill="rgba(77,219,170,0.6)" />
              <circle cx="52" cy="305" r="2.5" fill="rgba(77,219,170,0.4)" />
              <circle cx="152" cy="305" r="2.5" fill="rgba(77,219,170,0.4)" />
            </svg>
          </div>

          {/* Orbiting particles */}
          <div style={{ position: "absolute", top: "50%", left: "50%", width: 0, height: 0 }}>
            <div style={{ position: "absolute", animation: "orbitA 8s linear infinite" }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--mint)", boxShadow: "0 0 14px var(--mint)" }} />
            </div>
            <div style={{ position: "absolute", animation: "orbitB 12s linear infinite" }}>
              <div style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--gold)", boxShadow: "0 0 10px var(--gold)" }} />
            </div>
            <div style={{ position: "absolute", animation: "orbitC 18s linear infinite" }}>
              <div style={{ width: 4, height: 4, borderRadius: "50%", background: "rgba(255,255,255,0.5)", boxShadow: "0 0 8px white" }} />
            </div>
          </div>
        </div>

        {/* ── Statements (bottom center) ── */}
        <div style={{
          position: "absolute", bottom: 100, left: "50%", transform: "translateX(-50%)",
          zIndex: 10, textAlign: "center",
          opacity: phase >= 5 ? 0.25 : 0,
          transition: "opacity 1s ease 0.4s",
          fontFamily: "var(--mono)", letterSpacing: "0.3em", fontSize: 10, color: "#fff",
          textTransform: "uppercase", whiteSpace: "nowrap",
        }}>
          ◈ &nbsp; Dallas Residential Cleaning &nbsp; ◈
        </div>

        {/* ── BOTTOM LEFT ── */}
        <div style={{
          position: "absolute", bottom: 32, left: 36, zIndex: 10,
          display: "flex", alignItems: "center", gap: 24,
          opacity: phase >= 5 ? 1 : 0,
          transform: phase >= 5 ? "translateY(0)" : "translateY(10px)",
          transition: "opacity 0.8s ease 0.5s, transform 0.8s ease 0.5s",
          fontFamily: "var(--mono)",
        }}>
          <a href="#discover" style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: "var(--mint)", opacity: 0.4, letterSpacing: "0.1em", textDecoration: "none" }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.opacity = "0.9"}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.opacity = "0.4"}>
            <span style={{ display: "inline-block", animation: "floatObj 2s ease-in-out infinite" }}>↓</span>
            Scroll down to discover
          </a>
          <button onClick={() => setSound(!sound)}
            style={{ fontSize: 11, color: "var(--mint)", opacity: 0.3, letterSpacing: "0.1em", background: "none", border: "none", cursor: "pointer", fontFamily: "var(--mono)" }}>
            Sound: {sound ? "On" : "Off"}
          </button>
        </div>

        {/* ── BOTTOM RIGHT — CTA ── */}
        <div style={{
          position: "absolute", bottom: 32, right: 36, zIndex: 10,
          opacity: phase >= 5 ? 1 : 0,
          transform: phase >= 5 ? "translateY(0)" : "translateY(10px)",
          transition: "opacity 0.8s ease 0.6s, transform 0.8s ease 0.6s",
        }}>
          <button onClick={() => setModal(true)}
            style={{
              fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.18em",
              color: "var(--mint)", padding: "12px 24px",
              border: "1px solid rgba(77,219,170,0.4)", background: "rgba(77,219,170,0.05)",
              cursor: "pointer", transition: "all 0.2s ease",
            }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = "rgba(77,219,170,0.12)"; el.style.borderColor = "var(--mint)"; }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = "rgba(77,219,170,0.05)"; el.style.borderColor = "rgba(77,219,170,0.4)"; }}>
            [ BOOK A CLEAN ]
          </button>
        </div>

        {/* Bottom line */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 1, background: "linear-gradient(to right, transparent, rgba(77,219,170,0.15), transparent)" }} />
      </section>

      {/* ═══════════════════════════════════
          DISCOVERY SECTION
      ═══════════════════════════════════ */}
      <div id="discover" style={{ position: "relative", zIndex: 20, background: "var(--bg)" }}>

        {/* Sub-nav */}
        <div style={{ padding: "12px 36px", borderBottom: "1px solid rgba(77,219,170,0.08)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--mint)", opacity: 0.3, letterSpacing: "0.15em" }}>////// Services</span>
          <span style={{ fontFamily: "var(--mono)", fontSize: 10, opacity: 0.15, letterSpacing: "0.1em" }}>SYS.INITIALIZED</span>
        </div>

        {/* Services */}
        <section style={{ padding: "80px 36px", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--mint)", opacity: 0.35, letterSpacing: "0.15em", marginBottom: 40 }}>
            &gt; SELECT SERVICE_TYPE<span style={{ animation: "blink 1s step-end infinite" }}>_</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {SERVICES.map(s => (
              <div key={s.code} className="svc-card" style={{ padding: 28, position: "relative", borderRadius: 2 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--mint)", opacity: 0.3, letterSpacing: "0.1em" }}>{s.code}</span>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--mint)", padding: "2px 10px", border: "1px solid rgba(77,219,170,0.25)", letterSpacing: "0.08em" }}>{s.tag}</span>
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 10 }}>{s.title}</h3>
                <p style={{ fontFamily: "var(--mono)", fontSize: 12, color: "rgba(255,255,255,0.35)", lineHeight: 1.9, marginBottom: 28 }}>{s.desc}</p>
                <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--mint)", opacity: 0.35 }}>FROM</span>
                  <span style={{ fontSize: 32, fontWeight: 900, color: "var(--mint)" }}>{s.from}</span>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 10, opacity: 0.25 }}>/ 1BR</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div style={{ height: 1, background: "linear-gradient(to right, transparent, rgba(77,219,170,0.12), transparent)", margin: "0 36px" }} />

        {/* Pricing */}
        <section style={{ padding: "80px 36px", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--mint)", opacity: 0.35, letterSpacing: "0.15em", marginBottom: 40 }}>
            &gt; LOAD PRICING_MATRIX<span style={{ animation: "blink 1s step-end infinite" }}>_</span>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "var(--mono)" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(77,219,170,0.12)" }}>
                {["SIZE","STANDARD","DEEP CLEAN","MOVE-OUT"].map(h => (
                  <th key={h} style={{ textAlign: "left", paddingBottom: 16, fontSize: 10, color: "var(--mint)", opacity: 0.35, letterSpacing: "0.1em" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PRICING.map(r => (
                <tr key={r.size} style={{ borderBottom: "1px solid rgba(77,219,170,0.05)" }}>
                  <td style={{ padding: "16px 0", fontSize: 13, fontWeight: 600, opacity: 0.5 }}>{r.size}</td>
                  <td style={{ padding: "16px 0", fontSize: 20, fontWeight: 900, color: "var(--mint)" }}>${r.s}</td>
                  <td style={{ padding: "16px 0", fontSize: 20, fontWeight: 900, color: "var(--mint)" }}>${r.d}</td>
                  <td style={{ padding: "16px 0", fontSize: 20, fontWeight: 900, color: "var(--mint)" }}>${r.m}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p style={{ fontFamily: "var(--mono)", fontSize: 10, opacity: 0.2, marginTop: 20, letterSpacing: "0.08em" }}>
            // Pre-tax · +8.25% Texas sales tax at checkout
          </p>
        </section>

        <div style={{ height: 1, background: "linear-gradient(to right, transparent, rgba(77,219,170,0.12), transparent)", margin: "0 36px" }} />

        {/* Areas */}
        <section style={{ padding: "80px 36px", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--mint)", opacity: 0.35, letterSpacing: "0.15em", marginBottom: 36 }}>
            &gt; QUERY SERVICE_ZONES —location=dallas<span style={{ animation: "blink 1s step-end infinite" }}>_</span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {AREAS.map(a => (
              <span key={a} style={{ fontFamily: "var(--mono)", fontSize: 10, padding: "8px 16px", border: "1px solid rgba(77,219,170,0.18)", color: "var(--mint)", opacity: 0.5, letterSpacing: "0.08em", cursor: "default", transition: "opacity 0.2s" }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.opacity = "1"}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.opacity = "0.5"}>
                {a.toUpperCase()}
              </span>
            ))}
            <span style={{ fontFamily: "var(--mono)", fontSize: 10, padding: "8px 16px", border: "1px dashed rgba(77,219,170,0.15)", color: "var(--mint)", opacity: 0.25, letterSpacing: "0.08em" }}>+ EXPANDING</span>
          </div>
        </section>

        <div style={{ height: 1, background: "linear-gradient(to right, transparent, rgba(77,219,170,0.12), transparent)", margin: "0 36px" }} />

        {/* Final CTA */}
        <section style={{ padding: "100px 36px", textAlign: "center" }}>
          <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--mint)", opacity: 0.3, letterSpacing: "0.2em", marginBottom: 32 }}>
            &gt; INITIALIZE BOOKING_SEQUENCE
          </div>
          <h2 style={{ fontSize: "clamp(40px, 7vw, 80px)", fontWeight: 900, color: "#fff", letterSpacing: "-1px", marginBottom: 32, lineHeight: 1 }}>
            Your home,<br /><span style={{ color: "var(--mint)" }}>spotless.</span>
          </h2>
          <button onClick={() => setModal(true)}
            style={{
              fontFamily: "var(--mono)", fontSize: 12, letterSpacing: "0.2em",
              color: "var(--mint)", padding: "16px 40px",
              border: "1px solid rgba(77,219,170,0.4)", background: "rgba(77,219,170,0.05)",
              cursor: "pointer", transition: "all 0.2s ease",
            }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = "rgba(77,219,170,0.12)"; el.style.borderColor = "var(--mint)"; }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = "rgba(77,219,170,0.05)"; el.style.borderColor = "rgba(77,219,170,0.4)"; }}>
            [ BOOK NOW ] ✦
          </button>

          <div style={{ marginTop: 64, paddingTop: 48, borderTop: "1px solid rgba(77,219,170,0.07)" }}>
            <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--mint)", opacity: 0.25, letterSpacing: "0.15em", marginBottom: 12 }}>////// For cleaners</div>
            <p style={{ fontFamily: "var(--mono)", fontSize: 11, opacity: 0.3, letterSpacing: "0.06em", marginBottom: 14 }}>Keep 70% per job · 100% of tips · Flexible schedule</p>
            <a href="/apply" style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--mint)", opacity: 0.35, letterSpacing: "0.08em" }}>Apply to join →</a>
          </div>
        </section>

        <footer style={{ padding: "24px 36px", borderTop: "1px solid rgba(77,219,170,0.07)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Image src="/logo-oscuro.png" alt="Shynly" width={72} height={24} style={{ objectFit: "contain", filter: "brightness(0) invert(1)", opacity: 0.2 }} />
          <span style={{ fontFamily: "var(--mono)", fontSize: 10, opacity: 0.15, letterSpacing: "0.1em" }}>© 2026 SHYNLY · DALLAS, TX · SYS.EOF_</span>
        </footer>
      </div>

      <BookingModal open={modal} onClose={() => setModal(false)} />
    </>
  );
}
