"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import BookingModal from "@/components/BookingModal";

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
  const [visible, setVisible] = useState(false);
  const [modal, setModal]     = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "20px 48px",
        background: "linear-gradient(to bottom, rgba(5,15,9,0.95) 0%, transparent 100%)",
        opacity: visible ? 1 : 0,
        transition: "opacity 1s ease 0.3s",
      }}>
        <Image src="/logo-oscuro.png" alt="Shynly" width={110} height={34}
          style={{ objectFit: "contain", filter: "brightness(0) invert(1)", opacity: 0.9 }} />
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <a href="#services" style={{ fontSize: 14, color: "rgba(245,245,240,0.5)", textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#F5F5F0"}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "rgba(245,245,240,0.5)"}>Services</a>
          <a href="#pricing" style={{ fontSize: 14, color: "rgba(245,245,240,0.5)", textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#F5F5F0"}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "rgba(245,245,240,0.5)"}>Pricing</a>
          <button className="btn-primary" onClick={() => setModal(true)}
            style={{ padding: "11px 24px", fontSize: 14 }}>
            Book a clean
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        position: "relative",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        background: "radial-gradient(ellipse 100% 90% at 65% 50%, #0A3D2A 0%, #050F09 65%)",
      }}>
        {/* Background photo: clean home */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          opacity: visible ? 0.18 : 0,
          transition: "opacity 2s ease 0.5s",
        }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80&fit=crop"
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
          />
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to right, rgba(5,15,9,0.95) 40%, rgba(5,15,9,0.4) 100%)",
          }} />
        </div>

        {/* Left text */}
        <div style={{
          position: "relative", zIndex: 10,
          padding: "0 80px",
          maxWidth: 680,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(32px)",
          transition: "opacity 1s ease 0.4s, transform 1s ease 0.4s",
        }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            marginBottom: 28,
            background: "rgba(61,214,140,0.1)",
            border: "1px solid rgba(61,214,140,0.2)",
            borderRadius: 100,
            padding: "6px 16px",
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: "0.06em",
            color: "var(--mint)",
            textTransform: "uppercase" as const,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--mint)", display: "inline-block" }} />
            Now booking in Dallas, TX
          </div>

          <h1 style={{
            fontSize: "clamp(52px, 7vw, 88px)",
            fontWeight: 800,
            lineHeight: 1.03,
            letterSpacing: "-2px",
            color: "var(--white)",
            marginBottom: 28,
          }}>
            Your home,<br />
            <span style={{ color: "var(--mint)" }}>spotless.</span>
          </h1>

          <p style={{
            fontSize: 18,
            lineHeight: 1.7,
            color: "rgba(245,245,240,0.55)",
            marginBottom: 44,
            fontWeight: 400,
            maxWidth: 480,
          }}>
            Vetted, experienced cleaners. Transparent pricing.
            Instant booking. No contracts — just a consistently clean home.
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" as const }}>
            <button className="btn-primary" onClick={() => setModal(true)}>
              Book a clean <span>→</span>
            </button>
            <a href="#services" className="btn-ghost">See services</a>
          </div>

          {/* Trust signals */}
          <div style={{
            display: "flex", gap: 32, marginTop: 52,
            paddingTop: 36,
            borderTop: "1px solid rgba(245,245,240,0.08)",
          }}>
            {[
              { n: "100%", label: "Vetted cleaners" },
              { n: "5★",   label: "Average rating" },
              { n: "$0",   label: "Booking fee" },
            ].map(item => (
              <div key={item.n}>
                <div style={{ fontSize: 24, fontWeight: 700, color: "var(--white)", marginBottom: 4 }}>{item.n}</div>
                <div style={{ fontSize: 13, color: "rgba(245,245,240,0.4)" }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: product photo */}
        <div style={{
          position: "absolute",
          right: "5%",
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 5,
          opacity: visible ? 1 : 0,
          transition: "opacity 1.4s ease 0.8s",
          pointerEvents: "none",
        }}>
          <div className="float-anim" style={{
            position: "relative",
            width: "clamp(260px, 26vw, 400px)",
          }}>
            <div style={{
              position: "absolute", inset: "-20%",
              background: "radial-gradient(circle, rgba(61,214,140,0.18) 0%, transparent 65%)",
              borderRadius: "50%",
              filter: "blur(50px)",
              zIndex: 0,
            }} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1584736328868-50a5d2a2a6e4?w=800&q=90&fit=crop"
              alt="Cleaning product"
              style={{
                position: "relative", zIndex: 1,
                width: "100%",
                borderRadius: 24,
                objectFit: "cover",
                height: "clamp(360px, 36vw, 540px)",
                filter: "contrast(1.05) saturate(0.85)",
                maskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
              }}
            />
          </div>
        </div>

        {/* Scroll hint */}
        <div style={{
          position: "absolute", bottom: 36, left: "50%", transform: "translateX(-50%)",
          zIndex: 10, display: "flex", flexDirection: "column" as const, alignItems: "center", gap: 8,
          opacity: visible ? 0.3 : 0,
          transition: "opacity 1s ease 1.5s",
        }}>
          <div style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "var(--white)" }}>Scroll</div>
          <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, rgba(245,245,240,0.4), transparent)" }} />
        </div>
      </section>

      {/* SERVICES */}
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
              <p style={{ fontSize: 15, lineHeight: 1.75, color: "rgba(245,245,240,0.5)", marginBottom: 24 }}>{s.desc}</p>
              <div style={{ fontSize: 11, color: "rgba(245,245,240,0.3)", letterSpacing: "0.04em", marginBottom: 32, lineHeight: 1.9 }}>
                {s.detail}
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                <span style={{ fontSize: 13, color: "rgba(245,245,240,0.3)" }}>From</span>
                <span style={{ fontSize: 40, fontWeight: 800, color: "var(--mint)", letterSpacing: "-1px" }}>{s.from}</span>
                <span style={{ fontSize: 13, color: "rgba(245,245,240,0.3)" }}>/ 1 BR</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* PRICING */}
      <section id="pricing" style={{ padding: "120px 48px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ marginBottom: 72 }}>
          <div className="tag" style={{ marginBottom: 20 }}>Transparent pricing</div>
          <h2 style={{ fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 800, letterSpacing: "-1.5px", lineHeight: 1.1 }}>
            No surprises.<br />Ever.
          </h2>
        </div>
        <div style={{ borderRadius: 20, border: "1px solid rgba(245,245,240,0.08)", overflow: "hidden" }}>
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr",
            padding: "20px 32px",
            background: "rgba(245,245,240,0.04)",
            borderBottom: "1px solid rgba(245,245,240,0.08)",
          }}>
            {["Home size","Standard","Deep Clean","Move-Out"].map((h, i) => (
              <div key={h} style={{
                fontSize: 12, fontWeight: 600, letterSpacing: "0.06em",
                textTransform: "uppercase" as const,
                color: i === 0 ? "rgba(245,245,240,0.3)" : "var(--mint)",
              }}>{h}</div>
            ))}
          </div>
          {PRICING.map((r, i) => (
            <div key={r.size} style={{
              display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr",
              padding: "24px 32px",
              borderBottom: i < PRICING.length - 1 ? "1px solid rgba(245,245,240,0.05)" : "none",
              transition: "background 0.2s",
            }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(245,245,240,0.02)"}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}>
              <div style={{ fontSize: 15, fontWeight: 600 }}>{r.size}</div>
              <div style={{ fontSize: 24, fontWeight: 800 }}>${r.s}</div>
              <div style={{ fontSize: 24, fontWeight: 800 }}>${r.d}</div>
              <div style={{ fontSize: 24, fontWeight: 800 }}>${r.m}</div>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 13, color: "rgba(245,245,240,0.3)", marginTop: 20, lineHeight: 1.7 }}>
          All prices pre-tax. Texas sales tax (+8.25%) added at checkout.
        </p>
      </section>

      <div className="divider" />

      {/* AREAS */}
      <section style={{ padding: "120px 48px", maxWidth: 1200, margin: "0 auto" }}>
        <div className="tag" style={{ marginBottom: 20 }}>Coverage</div>
        <h2 style={{ fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 800, letterSpacing: "-1.5px", marginBottom: 56, lineHeight: 1.1 }}>
          Serving Dallas.
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap" as const, gap: 10 }}>
          {AREAS.map(a => <span key={a} className="area-pill">{a}</span>)}
          <span className="area-pill" style={{ borderStyle: "dashed", opacity: 0.4 }}>+ Expanding</span>
        </div>
      </section>

      <div className="divider" />

      {/* CTA */}
      <section style={{ padding: "140px 48px", textAlign: "center" as const, maxWidth: 800, margin: "0 auto" }}>
        <div className="tag" style={{ marginBottom: 24 }}>Get started</div>
        <h2 style={{ fontSize: "clamp(44px, 6vw, 76px)", fontWeight: 800, letterSpacing: "-2px", lineHeight: 1.08, marginBottom: 24 }}>
          A cleaner home,<br /><span style={{ color: "var(--mint)" }}>this week.</span>
        </h2>
        <p style={{ fontSize: 17, color: "rgba(245,245,240,0.45)", lineHeight: 1.7, marginBottom: 48, maxWidth: 480, margin: "0 auto 48px" }}>
          Book online in under 2 minutes. Choose your date, your service, and your team.
        </p>
        <button className="btn-primary" onClick={() => setModal(true)}
          style={{ fontSize: 16, padding: "18px 44px" }}>
          Book a clean →
        </button>
      </section>

      <div className="divider" />

      {/* FOR CLEANERS */}
      <section style={{
        margin: "0 48px 120px",
        borderRadius: 24,
        background: "rgba(61,214,140,0.05)",
        border: "1px solid rgba(61,214,140,0.12)",
        padding: "60px 64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap" as const,
        gap: 32,
      }}>
        <div>
          <div className="tag" style={{ marginBottom: 16 }}>For cleaners</div>
          <h3 style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.5px", marginBottom: 10 }}>Work on your terms.</h3>
          <p style={{ fontSize: 15, color: "rgba(245,245,240,0.45)", lineHeight: 1.7, maxWidth: 480 }}>
            Keep 70% per job. 100% of tips. Flexible schedule — you pick which jobs to accept.
          </p>
        </div>
        <a href="/apply" style={{ textDecoration: "none" }}>
          <button className="btn-ghost">Apply to join →</button>
        </a>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: "32px 48px",
        borderTop: "1px solid rgba(245,245,240,0.07)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap" as const,
        gap: 16,
      }}>
        <Image src="/logo-oscuro.png" alt="Shynly" width={80} height={26}
          style={{ objectFit: "contain", filter: "brightness(0) invert(1)", opacity: 0.25 }} />
        <span style={{ fontSize: 13, color: "rgba(245,245,240,0.2)" }}>© 2026 Shynly · Dallas, TX</span>
      </footer>

      <BookingModal open={modal} onClose={() => setModal(false)} />
    </>
  );
}
