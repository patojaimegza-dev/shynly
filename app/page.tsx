"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

type Phase = 0 | 1 | 2 | 3;

const SERVICES = [
  {
    tag: "RECURRING",
    title: "Standard Clean",
    desc: "Every room, every surface. Regular maintenance that keeps your home consistently spotless.",
    from: "$96",
    detail: "Kitchen · Bathrooms · Bedrooms · Living Areas · Dusting",
  },
  {
    tag: "THOROUGH",
    title: "Deep Clean",
    desc: "Every corner, inside appliances, baseboards, blinds. The thorough reset your home deserves.",
    from: "$144",
    detail: "Everything in Standard + Oven · Fridge · Blinds · Baseboards",
  },
  {
    tag: "COMPLETE",
    title: "Move-Out Clean",
    desc: "Landlord-inspection ready. Get your full deposit back — guaranteed.",
    from: "$168",
    detail: "Full property + Inside cabinets · Walls · Window tracks",
  },
];

const PRICING = [
  { size: "1 Bedroom",   s: 96,  d: 144, m: 168 },
  { size: "2 Bedrooms",  s: 128, d: 192, m: 224 },
  { size: "3 Bedrooms",  s: 160, d: 240, m: 280 },
  { size: "4 Bedrooms+", s: 200, d: 300, m: 350 },
];

const AREAS = [
  "Lower Greenville","M Streets","Knox-Henderson","Uptown",
  "Highland Park","University Park","East Dallas","Lakewood",
  "Preston Hollow","Park Cities","North Dallas","Addison",
];

export default function Home() {
  const [phase, setPhase] = useState<Phase>(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 500);
    const t2 = setTimeout(() => setPhase(2), 2100);
    const t3 = setTimeout(() => setPhase(3), 3300);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  return (
    <>
      <style>{`
        @keyframes squeeze {
          0%,100% { transform: translateX(-68px) rotate(-7deg) scaleY(1); }
          22%     { transform: translateX(-10px) rotate(-0.5deg) scaleY(0.87); }
          25%     { transform: translateX(0px) rotate(0deg) scaleY(0.84); }
          28%     { transform: translateX(12px) rotate(1deg) scaleY(0.87); }
          50%     { transform: translateX(68px) rotate(7deg) scaleY(1); }
          72%     { transform: translateX(12px) rotate(0.5deg) scaleY(0.87); }
          75%     { transform: translateX(0px) rotate(0deg) scaleY(0.84); }
          78%     { transform: translateX(-10px) rotate(-1deg) scaleY(0.87); }
        }
        @keyframes water-fall {
          0%   { opacity: 0; transform: translateY(-3px) scaleY(0.4); }
          8%   { opacity: 1; transform: translateY(0) scaleY(1); }
          65%  { opacity: 0.9; }
          100% { opacity: 0; transform: translateY(72px) scaleY(2.2); }
        }
        @keyframes shimmer {
          from { transform: translateX(-180px); opacity: 0; }
          22%  { opacity: 0.65; }
          78%  { opacity: 0.65; }
          to   { transform: translateX(180px); opacity: 0; }
        }
        @keyframes foam {
          0%, 100% { opacity: 0.18; transform: scaleX(0.7); }
          50%       { opacity: 0.45; transform: scaleX(1.05); }
        }
        @keyframes glow-pulse {
          0%, 100% { opacity: 0.35; }
          50%       { opacity: 0.7; }
        }
        .sponge-anim   { animation: squeeze 2.6s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite; transform-origin: center bottom; }
        .shimmer-anim  { animation: shimmer 2.6s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite; }
        .foam-anim     { animation: foam 2.6s ease-in-out infinite; }
        .glow-anim     { animation: glow-pulse 2.6s ease-in-out infinite; }
      `}</style>

      {/* ═══ BLACK INTRO ════════════════════════════════════ */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 200,
        background: "#0D0A0A",
        display: "flex", alignItems: "center", justifyContent: "center",
        opacity: phase >= 2 ? 0 : 1,
        pointerEvents: phase >= 2 ? "none" : "all",
        transition: "opacity 1.8s cubic-bezier(0.4, 0, 0.2, 1)",
      }}>
        <div style={{
          textAlign: "center",
          opacity: phase >= 1 ? 1 : 0,
          transform: phase >= 1 ? "translateY(0)" : "translateY(14px)",
          transition: "opacity 0.9s ease, transform 0.9s ease",
        }}>
          <Image
            src="/logo-nav.svg"
            alt="Shynly"
            width={210}
            height={72}
            style={{ objectFit: "contain", filter: "brightness(0) invert(1)", opacity: 0.88 }}
          />
          <div style={{
            marginTop: 22,
            fontSize: 10,
            letterSpacing: "0.42em",
            color: "rgba(242,217,204,0.25)",
            textTransform: "uppercase",
            fontFamily: "-apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif",
          }}>
            Professional Home Cleaning &nbsp;·&nbsp; Dallas, TX
          </div>
        </div>
      </div>

      {/* ═══ PAGE ════════════════════════════════════════════ */}
      <div style={{ opacity: phase >= 2 ? 1 : 0, transition: "opacity 1.3s ease 0.2s" }}>

        {/* NAV */}
        <nav style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "22px 52px",
          background: "rgba(17,16,16,0.88)",
          backdropFilter: "blur(18px)",
          borderBottom: "1px solid rgba(242,217,204,0.05)",
        }}>
          <Image src="/logo-nav.svg" alt="Shynly" width={124} height={42} style={{ objectFit: "contain" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <a href="#services" style={{ fontSize: 14, color: "rgba(242,217,204,0.4)", textDecoration: "none" }}>Services</a>
            <a href="#pricing"  style={{ fontSize: 14, color: "rgba(242,217,204,0.4)", textDecoration: "none" }}>Pricing</a>
            <Link href="/book" className="btn-primary" style={{ padding: "10px 22px", fontSize: 14, textDecoration: "none" }}>
              Book a clean
            </Link>
          </div>
        </nav>

        {/* ═══ HERO — Jesko Jets layout ════════════════════ */}
        <section style={{
          height: "100vh",
          display: "grid",
          gridTemplateColumns: "1fr 360px 1fr",
          alignItems: "center",
          padding: "0 60px",
          gap: 40,
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(160deg, #1E1310 0%, #131010 40%, #0F0D0D 100%)",
        }}>
          {/* Atmospheric glow */}
          <div style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            background: "radial-gradient(ellipse 50% 60% at 50% 54%, rgba(196,136,106,0.09) 0%, transparent 68%)",
          }} />
          <div style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            background: "radial-gradient(ellipse 30% 40% at 20% 30%, rgba(196,136,106,0.04) 0%, transparent 60%)",
          }} />

          {/* LEFT */}
          <div style={{
            opacity: phase >= 3 ? 1 : 0,
            transform: phase >= 3 ? "none" : "translateY(22px)",
            transition: "opacity 0.9s ease 0.1s, transform 0.9s ease 0.1s",
          }}>
            <div style={{
              fontSize: "clamp(42px, 4.2vw, 68px)",
              fontWeight: 900,
              lineHeight: 0.9,
              letterSpacing: "-2.5px",
              color: "var(--white)",
              marginBottom: 8,
            }}>
              We are
            </div>
            <div style={{
              fontSize: "clamp(42px, 4.2vw, 68px)",
              fontWeight: 900,
              lineHeight: 0.9,
              letterSpacing: "-2.5px",
              color: "var(--mint)",
              marginBottom: 32,
            }}>
              movement.
            </div>
            <div style={{ maxWidth: 290, marginBottom: 40 }}>
              <p style={{ fontSize: 15, color: "rgba(242,217,204,0.38)", lineHeight: 1.8 }}>
                Your freedom to enjoy life. We handle the details — consistently, carefully, every time.
              </p>
            </div>
            <Link href="/book" className="btn-primary" style={{ textDecoration: "none", fontSize: 15 }}>
              Book a clean →
            </Link>
          </div>

          {/* CENTER — Animated sponge */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            position: "relative",
            opacity: phase >= 3 ? 1 : 0,
            transition: "opacity 1.1s ease 0.5s",
          }}>
            {/* Glow aura */}
            <div className="glow-anim" style={{
              position: "absolute",
              width: 320, height: 320,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(196,136,106,0.13) 0%, transparent 65%)",
              filter: "blur(28px)",
              pointerEvents: "none",
            }} />

            {/* Scene */}
            <div style={{ position: "relative", width: 320, height: 380, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", paddingBottom: 44 }}>

              {/* Floating bubbles */}
              {[
                { l: "44%", s: 12, dur: "2.6s", del: "0s" },
                { l: "58%", s: 7,  dur: "2.1s", del: "0.55s" },
                { l: "34%", s: 9,  dur: "2.8s", del: "1.1s" },
                { l: "63%", s: 5,  dur: "2.0s", del: "1.65s" },
                { l: "50%", s: 14, dur: "2.4s", del: "2.2s" },
                { l: "40%", s: 6,  dur: "2.3s", del: "0.8s" },
              ].map((b, i) => (
                <div key={i} style={{
                  position: "absolute",
                  left: b.l,
                  bottom: 125,
                  width: b.s,
                  height: b.s,
                  borderRadius: "50%",
                  border: "1.5px solid rgba(196,136,106,0.5)",
                  background: "rgba(196,136,106,0.05)",
                  backdropFilter: "blur(2px)",
                  animation: `bubble ${b.dur} ease-out infinite ${b.del}`,
                }} />
              ))}

              {/* Realistic sponge — SVG */}
              <div className="sponge-anim" style={{
                position: "absolute",
                bottom: 106,
                left: "50%",
                marginLeft: -75,
              }}>
                {/* Water drops falling from sponge bottom */}
                {[
                  { left: 20, delay: "0s",    dur: "1.7s" },
                  { left: 48, delay: "0.45s", dur: "1.9s" },
                  { left: 78, delay: "0.9s",  dur: "1.6s" },
                  { left: 108,delay: "1.35s", dur: "1.8s" },
                  { left: 36, delay: "0.65s", dur: "2.0s" },
                  { left: 94, delay: "1.1s",  dur: "1.75s" },
                ].map((d, i) => (
                  <div key={i} style={{
                    position: "absolute",
                    left: d.left,
                    top: 82,
                    width: 5,
                    height: 10,
                    borderRadius: "50% 50% 50% 50% / 35% 35% 65% 65%",
                    background: "linear-gradient(180deg, rgba(140,220,245,0.95) 0%, rgba(70,180,215,0.4) 100%)",
                    animation: `water-fall ${d.dur} ease-in infinite ${d.delay}`,
                    pointerEvents: "none",
                  }} />
                ))}
                {/* SVG Sponge */}
                <svg width="150" height="88" viewBox="0 0 150 88" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <filter id="sp-shadow" x="-10%" y="-10%" width="130%" height="145%">
                      <feDropShadow dx="1" dy="6" stdDeviation="6" floodColor="rgba(0,0,0,0.55)" />
                    </filter>
                    <linearGradient id="sp-top" x1="10%" y1="0%" x2="90%" y2="100%">
                      <stop offset="0%" stopColor="#FFE87A" />
                      <stop offset="38%" stopColor="#F5B027" />
                      <stop offset="100%" stopColor="#C07810" />
                    </linearGradient>
                    <radialGradient id="sp-shine" cx="28%" cy="18%" r="52%">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.62)" />
                      <stop offset="75%" stopColor="rgba(255,255,255,0)" />
                    </radialGradient>
                    <linearGradient id="sp-scrub" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#4A9A5C" />
                      <stop offset="100%" stopColor="#1B4028" />
                    </linearGradient>
                    <linearGradient id="sp-wet" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="rgba(140,220,245,0.3)" />
                      <stop offset="100%" stopColor="rgba(140,220,245,0)" />
                    </linearGradient>
                  </defs>
                  {/* Contact shadow */}
                  <ellipse cx="75" cy="86" rx="60" ry="6" fill="rgba(0,0,0,0.3)" />
                  <g filter="url(#sp-shadow)">
                    {/* Main sponge body */}
                    <rect x="8" y="6" width="134" height="54" rx="12" fill="url(#sp-top)" />
                    {/* Organic pores — row 1 */}
                    <circle cx="24" cy="17" r="5.5" fill="none" stroke="rgba(110,52,0,0.48)" strokeWidth="2" />
                    <circle cx="44" cy="13" r="4"   fill="none" stroke="rgba(110,52,0,0.42)" strokeWidth="1.5" />
                    <circle cx="60" cy="22" r="5"   fill="none" stroke="rgba(110,52,0,0.46)" strokeWidth="2" />
                    <circle cx="78" cy="14" r="3.5" fill="none" stroke="rgba(110,52,0,0.40)" strokeWidth="1.5" />
                    <circle cx="94" cy="20" r="5.5" fill="none" stroke="rgba(110,52,0,0.46)" strokeWidth="2" />
                    <circle cx="112" cy="13" r="4"  fill="none" stroke="rgba(110,52,0,0.42)" strokeWidth="1.5" />
                    <circle cx="128" cy="20" r="4.5" fill="none" stroke="rgba(110,52,0,0.44)" strokeWidth="1.5" />
                    {/* Organic pores — row 2 */}
                    <circle cx="16" cy="34" r="4"  fill="none" stroke="rgba(110,52,0,0.40)" strokeWidth="1.5" />
                    <circle cx="36" cy="38" r="6"  fill="none" stroke="rgba(110,52,0,0.46)" strokeWidth="2" />
                    <circle cx="56" cy="42" r="4"  fill="none" stroke="rgba(110,52,0,0.42)" strokeWidth="1.5" />
                    <circle cx="72" cy="34" r="5.5" fill="none" stroke="rgba(110,52,0,0.46)" strokeWidth="2" />
                    <circle cx="90" cy="40" r="4.5" fill="none" stroke="rgba(110,52,0,0.44)" strokeWidth="1.5" />
                    <circle cx="108" cy="34" r="5" fill="none" stroke="rgba(110,52,0,0.46)" strokeWidth="2" />
                    <circle cx="126" cy="38" r="4" fill="none" stroke="rgba(110,52,0,0.42)" strokeWidth="1.5" />
                    {/* Organic pores — row 3 */}
                    <circle cx="28" cy="50" r="5"   fill="none" stroke="rgba(110,52,0,0.44)" strokeWidth="2" />
                    <circle cx="50" cy="52" r="4"   fill="none" stroke="rgba(110,52,0,0.42)" strokeWidth="1.5" />
                    <circle cx="68" cy="50" r="5.5" fill="none" stroke="rgba(110,52,0,0.46)" strokeWidth="2" />
                    <circle cx="88" cy="54" r="4"   fill="none" stroke="rgba(110,52,0,0.42)" strokeWidth="1.5" />
                    <circle cx="106" cy="50" r="5"  fill="none" stroke="rgba(110,52,0,0.44)" strokeWidth="2" />
                    <circle cx="124" cy="52" r="4.5" fill="none" stroke="rgba(110,52,0,0.44)" strokeWidth="1.5" />
                    {/* Wet shine overlay */}
                    <rect x="8" y="6" width="134" height="54" rx="12" fill="url(#sp-shine)" />
                    {/* Wet water sheen */}
                    <rect x="8" y="6" width="134" height="54" rx="12" fill="url(#sp-wet)" opacity="0.6" />
                    {/* Scrub pad */}
                    <rect x="8" y="56" width="134" height="24" rx="5" fill="url(#sp-scrub)" />
                    {/* Scrub fibers */}
                    {[18,28,38,48,58,68,78,88,98,108,118,128].map(x => (
                      <line key={x} x1={x} y1="60" x2={x} y2="78" stroke="rgba(0,0,0,0.28)" strokeWidth="1.5" />
                    ))}
                    {/* Foam highlight at scrub base */}
                    <rect x="8" y="77" width="134" height="3" rx="1.5" fill="rgba(210,255,225,0.22)" />
                  </g>
                </svg>
              </div>

              {/* Counter surface */}
              <div style={{ position: "absolute", bottom: 100, left: 16, right: 16, overflow: "hidden", borderRadius: 4 }}>
                {/* Shimmer sweep */}
                <div className="shimmer-anim" style={{
                  position: "absolute",
                  top: -3, bottom: -3,
                  width: 90,
                  background: "linear-gradient(90deg, transparent, rgba(196,136,106,0.65), transparent)",
                  borderRadius: 4,
                }} />
                {/* Surface */}
                <div style={{
                  height: 6,
                  background: "linear-gradient(90deg, rgba(196,136,106,0.08) 0%, rgba(196,136,106,0.55) 50%, rgba(196,136,106,0.08) 100%)",
                  borderRadius: 4,
                  boxShadow: "0 0 18px rgba(196,136,106,0.35)",
                }} />
                {/* Foam */}
                <div className="foam-anim" style={{
                  marginTop: 5,
                  height: 12,
                  background: "linear-gradient(180deg, rgba(255,255,255,0.09) 0%, transparent 100%)",
                  borderRadius: "0 0 10px 10px",
                }} />
              </div>

              {/* Surface shadow */}
              <div style={{
                position: "absolute",
                bottom: 56, left: 0, right: 0,
                height: 44,
                background: "linear-gradient(180deg, rgba(196,136,106,0.05), transparent)",
                borderRadius: "0 0 20px 20px",
              }} />
            </div>

            {/* Brand label — like Jesko Jets */}
            <div style={{
              marginTop: 2,
              fontSize: 10,
              letterSpacing: "0.38em",
              color: "rgba(242,217,204,0.18)",
              textTransform: "uppercase",
              fontFamily: "var(--sans)",
            }}>Shynly</div>
          </div>

          {/* RIGHT */}
          <div style={{
            textAlign: "right",
            opacity: phase >= 3 ? 1 : 0,
            transform: phase >= 3 ? "none" : "translateY(22px)",
            transition: "opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s",
          }}>
            <div style={{
              fontSize: "clamp(42px, 4.2vw, 68px)",
              fontWeight: 900,
              lineHeight: 0.9,
              letterSpacing: "-2.5px",
              color: "var(--white)",
              marginBottom: 8,
            }}>
              We are
            </div>
            <div style={{
              fontSize: "clamp(42px, 4.2vw, 68px)",
              fontWeight: 900,
              lineHeight: 0.9,
              letterSpacing: "-2.5px",
              color: "var(--mint)",
              marginBottom: 32,
            }}>
              distinction.
            </div>
            <div style={{ maxWidth: 290, marginLeft: "auto", marginBottom: 36 }}>
              <p style={{ fontSize: 15, color: "rgba(242,217,204,0.38)", lineHeight: 1.8 }}>
                100% vetted professionals. No contracts. No hidden fees. Just your home, immaculate.
              </p>
            </div>
            <div style={{ display: "flex", gap: 32, justifyContent: "flex-end", marginBottom: 44 }}>
              {[["100%","Vetted"],["5★","Rating"],["$0","Booking"]].map(([v,l]) => (
                <div key={l}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "var(--white)" }}>{v}</div>
                  <div style={{ fontSize: 11, color: "rgba(242,217,204,0.28)", marginTop: 3 }}>{l}</div>
                </div>
              ))}
            </div>
            {/* Jesko Jets bottom label */}
            <div style={{
              display: "flex", gap: 32, justifyContent: "flex-end",
              fontSize: 9, letterSpacing: "0.18em", color: "rgba(242,217,204,0.16)",
              textTransform: "uppercase",
            }}>
              <span>Scroll down</span>
              <span>To start the journey</span>
            </div>
          </div>

          {/* Bottom divider */}
          <div style={{
            position: "absolute", bottom: 0, left: 60, right: 60,
            height: 1,
            background: "rgba(242,217,204,0.05)",
          }} />
        </section>

        {/* ═══ SERVICES ════════════════════════════════════ */}
        <section id="services" style={{ padding: "120px 48px", maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: 72 }}>
            <div className="tag" style={{ marginBottom: 20 }}>What we offer</div>
            <h2 style={{ fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 800, letterSpacing: "-1.5px", lineHeight: 1.1 }}>
              Three services.<br />One standard of excellence.
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
            {SERVICES.map(s => (
              <div key={s.title} className="svc-card">
                <div className="tag" style={{ marginBottom: 24 }}>{s.tag}</div>
                <h3 style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-0.5px", marginBottom: 14 }}>{s.title}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.75, color: "rgba(242,217,204,0.5)", marginBottom: 24 }}>{s.desc}</p>
                <div style={{ fontSize: 11, color: "rgba(242,217,204,0.3)", letterSpacing: "0.04em", marginBottom: 32, lineHeight: 1.9 }}>{s.detail}</div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                  <span style={{ fontSize: 13, color: "rgba(242,217,204,0.3)" }}>From</span>
                  <span style={{ fontSize: 40, fontWeight: 800, color: "var(--mint)", letterSpacing: "-1px" }}>{s.from}</span>
                  <span style={{ fontSize: 13, color: "rgba(242,217,204,0.3)" }}>/ 1 BR</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="divider" />

        {/* ═══ PRICING ═════════════════════════════════════ */}
        <section id="pricing" style={{ padding: "120px 48px", maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: 72 }}>
            <div className="tag" style={{ marginBottom: 20 }}>Transparent pricing</div>
            <h2 style={{ fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 800, letterSpacing: "-1.5px", lineHeight: 1.1 }}>
              No surprises.<br />Ever.
            </h2>
          </div>
          <div style={{ borderRadius: 20, border: "1px solid rgba(242,217,204,0.08)", overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", padding: "20px 32px", background: "rgba(242,217,204,0.04)", borderBottom: "1px solid rgba(242,217,204,0.08)" }}>
              {["Home size","Standard","Deep Clean","Move-Out"].map((h, i) => (
                <div key={h} style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" as const, color: i === 0 ? "rgba(242,217,204,0.3)" : "var(--mint)" }}>{h}</div>
              ))}
            </div>
            {PRICING.map((r, i) => (
              <div key={r.size} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", padding: "24px 32px", borderBottom: i < PRICING.length - 1 ? "1px solid rgba(242,217,204,0.05)" : "none" }}>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{r.size}</div>
                <div style={{ fontSize: 24, fontWeight: 800 }}>${r.s}</div>
                <div style={{ fontSize: 24, fontWeight: 800 }}>${r.d}</div>
                <div style={{ fontSize: 24, fontWeight: 800 }}>${r.m}</div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 13, color: "rgba(242,217,204,0.3)", marginTop: 20, lineHeight: 1.7 }}>
            All prices pre-tax. Texas sales tax (+8.25%) added at checkout.
          </p>
        </section>

        <div className="divider" />

        {/* ═══ AREAS ═══════════════════════════════════════ */}
        <section style={{ padding: "120px 48px", maxWidth: 1200, margin: "0 auto" }}>
          <div className="tag" style={{ marginBottom: 20 }}>Coverage</div>
          <h2 style={{ fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 800, letterSpacing: "-1.5px", marginBottom: 56, lineHeight: 1.1 }}>Serving Dallas.</h2>
          <div style={{ display: "flex", flexWrap: "wrap" as const, gap: 10 }}>
            {AREAS.map(a => <span key={a} className="area-pill">{a}</span>)}
            <span className="area-pill" style={{ borderStyle: "dashed", opacity: 0.4 }}>+ Expanding</span>
          </div>
        </section>

        <div className="divider" />

        {/* ═══ CTA ═════════════════════════════════════════ */}
        <section style={{ padding: "140px 48px", textAlign: "center" as const, maxWidth: 800, margin: "0 auto" }}>
          <div className="tag" style={{ marginBottom: 24 }}>Get started</div>
          <h2 style={{ fontSize: "clamp(44px, 6vw, 76px)", fontWeight: 800, letterSpacing: "-2px", lineHeight: 1.08, marginBottom: 24 }}>
            A cleaner home,<br /><span style={{ color: "var(--mint)" }}>this week.</span>
          </h2>
          <p style={{ fontSize: 17, color: "rgba(242,217,204,0.45)", lineHeight: 1.7, marginBottom: 48, maxWidth: 480, margin: "0 auto 48px" }}>
            Book online in under 2 minutes. Choose your date, your service, and your team.
          </p>
          <a href="/book" className="btn-primary" style={{ fontSize: 16, padding: "18px 44px", textDecoration: "none" }}>
            Book a clean →
          </a>
        </section>

        <div className="divider" />

        {/* ═══ FOR CLEANERS ════════════════════════════════ */}
        <section style={{
          margin: "0 48px 120px",
          borderRadius: 24,
          background: "rgba(196,136,106,0.05)",
          border: "1px solid rgba(196,136,106,0.12)",
          padding: "60px 64px",
          display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" as const, gap: 32,
        }}>
          <div>
            <div className="tag" style={{ marginBottom: 16 }}>For cleaners</div>
            <h3 style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.5px", marginBottom: 10 }}>Work on your terms.</h3>
            <p style={{ fontSize: 15, color: "rgba(242,217,204,0.45)", lineHeight: 1.7, maxWidth: 480 }}>
              Keep 70% per job. 100% of tips. Flexible schedule — you pick which jobs to accept.
            </p>
          </div>
          <a href="/apply" style={{ textDecoration: "none" }}>
            <button className="btn-ghost">Apply to join →</button>
          </a>
        </section>

        {/* ═══ FOOTER ══════════════════════════════════════ */}
        <footer style={{
          padding: "32px 48px",
          borderTop: "1px solid rgba(242,217,204,0.07)",
          display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" as const, gap: 16,
        }}>
          <Image src="/logo-nav.svg" alt="Shynly" width={90} height={30} style={{ objectFit: "contain", opacity: 0.5 }} />
          <span style={{ fontSize: 13, color: "rgba(242,217,204,0.2)" }}>© 2026 Shynly · Dallas, TX</span>
        </footer>
      </div>
    </>
  );
}
