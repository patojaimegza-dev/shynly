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
        @keyframes scrub {
          0%   { transform: translateX(-72px) rotate(-4deg); }
          20%  { transform: translateX(-8px)  rotate(-1deg); }
          25%  { transform: translateX(0px)   rotate(0deg) scaleY(0.93); }
          30%  { transform: translateX(8px)   rotate(1deg); }
          50%  { transform: translateX(72px)  rotate(4deg); }
          70%  { transform: translateX(8px)   rotate(1deg); }
          75%  { transform: translateX(0px)   rotate(0deg) scaleY(0.93); }
          80%  { transform: translateX(-8px)  rotate(-1deg); }
          100% { transform: translateX(-72px) rotate(-4deg); }
        }
        @keyframes shimmer {
          from { transform: translateX(-220px); opacity: 0; }
          20%  { opacity: 0.8; }
          80%  { opacity: 0.8; }
          to   { transform: translateX(220px); opacity: 0; }
        }
        @keyframes foam-spread {
          0%,100% { transform: scaleX(0.6) scaleY(0.8); opacity: 0.15; }
          40%     { transform: scaleX(1.1) scaleY(1.2); opacity: 0.35; }
        }
        @keyframes glow-pulse {
          0%, 100% { opacity: 0.3; }
          50%       { opacity: 0.6; }
        }
        @keyframes bubble-rise {
          0%   { transform: translateY(0) scale(1); opacity: 0.7; }
          100% { transform: translateY(-60px) scale(0.4); opacity: 0; }
        }
        .sponge-anim  { animation: scrub 2.4s cubic-bezier(0.45,0.05,0.55,0.95) infinite; transform-origin: center bottom; }
        .shimmer-anim { animation: shimmer 2.4s cubic-bezier(0.45,0.05,0.55,0.95) infinite; }
        .foam-anim    { animation: foam-spread 2.4s ease-in-out infinite; }
        .glow-anim    { animation: glow-pulse 2.4s ease-in-out infinite; }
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
              fontSize: "clamp(48px, 4.6vw, 76px)",
              fontWeight: 300,
              lineHeight: 0.92,
              letterSpacing: "-1px",
              color: "var(--white)",
              marginBottom: 6,
              fontFamily: "var(--serif)",
              fontStyle: "italic",
            }}>
              We are
            </div>
            <div style={{
              fontSize: "clamp(48px, 4.6vw, 76px)",
              fontWeight: 600,
              lineHeight: 0.92,
              letterSpacing: "-1px",
              color: "var(--mint)",
              marginBottom: 32,
              fontFamily: "var(--serif)",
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

            {/* Scene — marble table + real sponge photo */}
            <div style={{ position: "relative", width: 320, height: 380, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", paddingBottom: 20 }}>

              {/* Marble table surface */}
              <div style={{
                position: "absolute",
                bottom: 0, left: -20, right: -20,
                height: 160,
                borderRadius: "16px 16px 0 0",
                overflow: "hidden",
              }}>
                {/* Marble base */}
                <div style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(170deg, #F8F5F2 0%, #EDE8E3 30%, #F5F1EC 55%, #E8E2DB 80%, #F2EDE8 100%)",
                }} />
                {/* Marble veins */}
                <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} viewBox="0 0 360 160" preserveAspectRatio="none">
                  <path d="M20 10 Q80 40 120 25 Q180 5 220 35 Q270 60 320 20" fill="none" stroke="rgba(180,165,150,0.35)" strokeWidth="1.5" />
                  <path d="M0 70 Q60 50 100 80 Q160 110 200 70 Q250 40 310 75 Q340 90 360 65" fill="none" stroke="rgba(180,165,150,0.25)" strokeWidth="1" />
                  <path d="M40 130 Q100 100 150 125 Q210 145 260 115 Q300 95 360 130" fill="none" stroke="rgba(180,165,150,0.2)" strokeWidth="0.8" />
                  <path d="M0 40 Q50 60 90 45 Q130 30 160 55" fill="none" stroke="rgba(160,145,130,0.18)" strokeWidth="1" />
                  <path d="M200 90 Q240 70 280 95 Q310 112 360 85" fill="none" stroke="rgba(160,145,130,0.15)" strokeWidth="0.8" />
                </svg>
                {/* Table edge highlight */}
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0,
                  height: 3,
                  background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.8) 30%, rgba(255,255,255,0.9) 50%, rgba(255,255,255,0.8) 70%, transparent)",
                  borderRadius: "16px 16px 0 0",
                }} />
                {/* Wet trail left by sponge */}
                <div className="shimmer-anim" style={{
                  position: "absolute",
                  top: 20, bottom: 20,
                  width: 140,
                  background: "linear-gradient(90deg, transparent, rgba(200,230,240,0.45), transparent)",
                  borderRadius: 4,
                }} />
                {/* Foam bubbles on surface */}
                {[
                  { l: "28%", t: "35%", s: 7, del: "0s", dur: "1.8s" },
                  { l: "42%", t: "55%", s: 5, del: "0.6s", dur: "2.1s" },
                  { l: "58%", t: "30%", s: 9, del: "1.2s", dur: "1.6s" },
                  { l: "70%", t: "50%", s: 4, del: "0.3s", dur: "2.3s" },
                  { l: "35%", t: "70%", s: 6, del: "0.9s", dur: "1.9s" },
                ].map((b, i) => (
                  <div key={i} style={{
                    position: "absolute",
                    left: b.l, top: b.t,
                    width: b.s, height: b.s,
                    borderRadius: "50%",
                    border: "1px solid rgba(180,220,235,0.7)",
                    background: "rgba(255,255,255,0.4)",
                    animation: `bubble-rise ${b.dur} ease-out infinite ${b.del}`,
                  }} />
                ))}
              </div>

              {/* Sponge photo */}
              <div className="sponge-anim" style={{
                position: "absolute",
                bottom: 90,
                left: "50%",
                marginLeft: -88,
                filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.5)) drop-shadow(0 4px 8px rgba(0,0,0,0.3))",
              }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/sponge.jpg"
                  alt=""
                  width={176}
                  style={{
                    width: 176,
                    display: "block",
                    borderRadius: 6,
                  }}
                />
              </div>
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
              fontSize: "clamp(48px, 4.6vw, 76px)",
              fontWeight: 300,
              lineHeight: 0.92,
              letterSpacing: "-1px",
              color: "var(--white)",
              marginBottom: 6,
              fontFamily: "var(--serif)",
              fontStyle: "italic",
            }}>
              We are
            </div>
            <div style={{
              fontSize: "clamp(48px, 4.6vw, 76px)",
              fontWeight: 600,
              lineHeight: 0.92,
              letterSpacing: "-1px",
              color: "var(--mint)",
              marginBottom: 32,
              fontFamily: "var(--serif)",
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
            <h2 style={{ fontSize: "clamp(38px, 5vw, 64px)", fontWeight: 400, letterSpacing: "-0.5px", lineHeight: 1.1, fontFamily: "var(--serif)" }}>
              Three services.<br /><em>One standard of excellence.</em>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
            {SERVICES.map(s => (
              <div key={s.title} className="svc-card">
                <div className="tag" style={{ marginBottom: 24 }}>{s.tag}</div>
                <h3 style={{ fontSize: 26, fontWeight: 400, letterSpacing: "-0.2px", marginBottom: 14, fontFamily: "var(--serif)" }}>{s.title}</h3>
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
            <h2 style={{ fontSize: "clamp(38px, 5vw, 64px)", fontWeight: 400, letterSpacing: "-0.5px", lineHeight: 1.1, fontFamily: "var(--serif)" }}>
              No surprises.<br /><em>Ever.</em>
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
          <h2 style={{ fontSize: "clamp(38px, 5vw, 64px)", fontWeight: 400, letterSpacing: "-0.5px", marginBottom: 56, lineHeight: 1.1, fontFamily: "var(--serif)" }}><em>Serving</em> Dallas.</h2>
          <div style={{ display: "flex", flexWrap: "wrap" as const, gap: 10 }}>
            {AREAS.map(a => <span key={a} className="area-pill">{a}</span>)}
            <span className="area-pill" style={{ borderStyle: "dashed", opacity: 0.4 }}>+ Expanding</span>
          </div>
        </section>

        <div className="divider" />

        {/* ═══ CTA ═════════════════════════════════════════ */}
        <section style={{ padding: "140px 48px", textAlign: "center" as const, maxWidth: 800, margin: "0 auto" }}>
          <div className="tag" style={{ marginBottom: 24 }}>Get started</div>
          <h2 style={{ fontSize: "clamp(44px, 6vw, 80px)", fontWeight: 400, letterSpacing: "-0.5px", lineHeight: 1.08, marginBottom: 24, fontFamily: "var(--serif)" }}>
            A cleaner home,<br /><em style={{ color: "var(--mint)" }}>this week.</em>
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
            <h3 style={{ fontSize: 34, fontWeight: 400, letterSpacing: "-0.3px", marginBottom: 10, fontFamily: "var(--serif)" }}>Work on your terms.</h3>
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
