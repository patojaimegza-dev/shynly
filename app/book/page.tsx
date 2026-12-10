"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const PRICES: Record<string, Record<string, number>> = {
  standard: { "1": 96,  "2": 128, "3": 160, "4": 200 },
  deep:     { "1": 144, "2": 192, "3": 240, "4": 300 },
  moveout:  { "1": 168, "2": 224, "3": 280, "4": 350 },
};

const INCLUDES: Record<string, string[]> = {
  standard: ["All rooms & bathrooms", "Kitchen cleaning", "Dusting surfaces", "Vacuuming & mopping"],
  deep:     ["Everything in Standard", "Inside oven & fridge", "Baseboards & blinds", "Deep bathroom scrub"],
  moveout:  ["Everything in Deep", "Inside all cabinets", "Wall spot-cleaning", "Window track cleaning"],
};

export default function BookPage() {
  const [form, setForm] = useState({
    fname: "", lname: "", email: "", phone: "",
    service: "standard", bedrooms: "2",
    date: "", address: "", notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const price = PRICES[form.service]?.[form.bedrooms] ?? 0;
  const tax   = +(price * 0.0825).toFixed(2);
  const total = +(price * 1.0825).toFixed(2);

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fname || !form.email || !form.date || !form.address) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center", padding: 48 }}>
        <div style={{ textAlign: "center", maxWidth: 480 }}>
          <div style={{ fontSize: 48, marginBottom: 24 }}>✦</div>
          <h1 style={{ fontSize: 40, fontWeight: 800, letterSpacing: "-1px", marginBottom: 16, color: "var(--white)" }}>
            You&apos;re booked!
          </h1>
          <p style={{ fontSize: 17, color: "rgba(242,217,204,0.5)", lineHeight: 1.7, marginBottom: 36 }}>
            We&apos;ll confirm within a few hours via email or WhatsApp.
            No payment needed until the day of your clean.
          </p>
          <div style={{
            background: "rgba(196,136,106,0.06)",
            border: "1px solid rgba(196,136,106,0.2)",
            borderRadius: 16,
            padding: "24px 32px",
            marginBottom: 36,
            textAlign: "left",
          }}>
            <div style={{ fontSize: 13, color: "rgba(242,217,204,0.4)", marginBottom: 12 }}>Booking summary</div>
            {[
              ["Service", form.service === "standard" ? "Standard Clean" : form.service === "deep" ? "Deep Clean" : "Move-Out Clean"],
              ["Bedrooms", `${form.bedrooms} BR`],
              ["Date", form.date],
              ["Address", form.address],
              ["Total", `$${total} (incl. 8.25% tax)`],
            ].map(([k,v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid rgba(242,217,204,0.05)", fontSize: 14 }}>
                <span style={{ color: "rgba(242,217,204,0.4)" }}>{k}</span>
                <span style={{ fontWeight: 600, color: "var(--white)" }}>{v}</span>
              </div>
            ))}
          </div>
          <Link href="/" className="btn-ghost" style={{ textDecoration: "none" }}>← Back to home</Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", flexDirection: "column" as const }}>
      {/* Nav */}
      <nav style={{
        padding: "20px 48px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        borderBottom: "1px solid rgba(242,217,204,0.06)",
      }}>
        <Link href="/">
          <Image src="/logo-nav.svg" alt="Shynly" width={120} height={40} style={{ objectFit: "contain" }} />
        </Link>
        <Link href="/" style={{ fontSize: 14, color: "rgba(242,217,204,0.4)", textDecoration: "none" }}>
          ← Back
        </Link>
      </nav>

      {/* Main */}
      <div style={{
        flex: 1,
        display: "grid",
        gridTemplateColumns: "1fr 420px",
        gap: 0,
        maxWidth: 1200,
        margin: "0 auto",
        width: "100%",
        padding: "60px 48px",
        alignItems: "start",
      }}>

        {/* LEFT: Form */}
        <form onSubmit={handleSubmit} style={{ paddingRight: 64 }}>
          <div style={{ marginBottom: 48 }}>
            <div className="tag" style={{ marginBottom: 16 }}>Book a clean</div>
            <h1 style={{ fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 800, letterSpacing: "-1.5px", lineHeight: 1.1, color: "var(--white)" }}>
              Schedule your clean.
            </h1>
          </div>

          {/* Contact */}
          <div style={{ marginBottom: 36 }}>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "rgba(242,217,204,0.3)", marginBottom: 16 }}>
              Contact
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
              <div>
                <label style={labelStyle}>First name *</label>
                <input style={inputStyle} value={form.fname} onChange={e => set("fname", e.target.value)} required placeholder="Maria" />
              </div>
              <div>
                <label style={labelStyle}>Last name</label>
                <input style={inputStyle} value={form.lname} onChange={e => set("lname", e.target.value)} placeholder="Garcia" />
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div>
                <label style={labelStyle}>Email *</label>
                <input style={inputStyle} type="email" value={form.email} onChange={e => set("email", e.target.value)} required placeholder="maria@email.com" />
              </div>
              <div>
                <label style={labelStyle}>Phone (WhatsApp OK)</label>
                <input style={inputStyle} type="tel" value={form.phone} onChange={e => set("phone", e.target.value)} placeholder="(214) 555-0100" />
              </div>
            </div>
          </div>

          {/* Service */}
          <div style={{ marginBottom: 36 }}>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "rgba(242,217,204,0.3)", marginBottom: 16 }}>
              Service type
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
              {[
                { id: "standard", label: "Standard", sub: "Regular maintenance" },
                { id: "deep",     label: "Deep Clean", sub: "Full reset" },
                { id: "moveout",  label: "Move-Out", sub: "Deposit ready" },
              ].map(opt => (
                <button key={opt.id} type="button"
                  onClick={() => set("service", opt.id)}
                  style={{
                    padding: "16px",
                    borderRadius: 12,
                    border: form.service === opt.id ? "1.5px solid var(--mint)" : "1px solid rgba(242,217,204,0.1)",
                    background: form.service === opt.id ? "rgba(196,136,106,0.08)" : "rgba(242,217,204,0.02)",
                    cursor: "pointer",
                    textAlign: "left" as const,
                    transition: "all 0.2s",
                  }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: form.service === opt.id ? "var(--mint)" : "var(--white)", marginBottom: 4 }}>{opt.label}</div>
                  <div style={{ fontSize: 12, color: "rgba(242,217,204,0.35)" }}>{opt.sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Bedrooms */}
          <div style={{ marginBottom: 36 }}>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "rgba(242,217,204,0.3)", marginBottom: 16 }}>
              Home size
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              {[["1","1 BR"],["2","2 BR"],["3","3 BR"],["4","4 BR+"]].map(([val, label]) => (
                <button key={val} type="button"
                  onClick={() => set("bedrooms", val)}
                  style={{
                    padding: "12px 20px",
                    borderRadius: 10,
                    border: form.bedrooms === val ? "1.5px solid var(--mint)" : "1px solid rgba(242,217,204,0.1)",
                    background: form.bedrooms === val ? "rgba(196,136,106,0.08)" : "rgba(242,217,204,0.02)",
                    color: form.bedrooms === val ? "var(--mint)" : "rgba(242,217,204,0.6)",
                    fontSize: 14, fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.2s",
                    fontFamily: "var(--sans)",
                  }}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Date & Address */}
          <div style={{ marginBottom: 36 }}>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "rgba(242,217,204,0.3)", marginBottom: 16 }}>
              Details
            </div>
            <div style={{ marginBottom: 12 }}>
              <label style={labelStyle}>Preferred date *</label>
              <input style={inputStyle} type="date" value={form.date} onChange={e => set("date", e.target.value)} required />
            </div>
            <div style={{ marginBottom: 12 }}>
              <label style={labelStyle}>Address or neighborhood *</label>
              <input style={inputStyle} value={form.address} onChange={e => set("address", e.target.value)} required placeholder="123 Main St, Dallas TX" />
            </div>
            <div>
              <label style={labelStyle}>Any notes? (optional)</label>
              <textarea style={{ ...inputStyle, resize: "none", height: 80 }} value={form.notes} onChange={e => set("notes", e.target.value)}
                placeholder="Pets at home, specific areas to focus on, access instructions…" />
            </div>
          </div>

          <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center", fontSize: 16, padding: "18px" }}>
            Request booking →
          </button>
          <p style={{ fontSize: 12, color: "rgba(242,217,204,0.25)", marginTop: 16, textAlign: "center" as const, lineHeight: 1.6 }}>
            No payment now. We confirm within a few hours via WhatsApp or email.
          </p>
        </form>

        {/* RIGHT: Summary */}
        <div style={{
          position: "sticky" as const, top: 32,
          background: "rgba(242,217,204,0.03)",
          border: "1px solid rgba(242,217,204,0.08)",
          borderRadius: 20,
          padding: 32,
        }}>
          <div style={{ fontSize: 12, color: "rgba(242,217,204,0.35)", letterSpacing: "0.06em", textTransform: "uppercase" as const, marginBottom: 24 }}>
            Your estimate
          </div>

          {/* Price display */}
          <div style={{ marginBottom: 24, padding: "24px", background: "rgba(196,136,106,0.05)", borderRadius: 14, border: "1px solid rgba(196,136,106,0.12)" }}>
            <div style={{ fontSize: 48, fontWeight: 900, color: "var(--mint)", letterSpacing: "-2px", lineHeight: 1 }}>
              ${price}
            </div>
            <div style={{ fontSize: 13, color: "rgba(242,217,204,0.35)", marginTop: 8 }}>
              + ${tax} Texas sales tax
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "rgba(242,217,204,0.8)", marginTop: 4 }}>
              = ${total} total
            </div>
          </div>

          {/* Service label */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: "var(--white)", marginBottom: 4 }}>
              {form.service === "standard" ? "Standard Clean" : form.service === "deep" ? "Deep Clean" : "Move-Out Clean"}
              {" · "}{form.bedrooms} BR
            </div>
            <div style={{ fontSize: 13, color: "rgba(242,217,204,0.35)" }}>
              Priced before tax
            </div>
          </div>

          {/* Includes */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "rgba(242,217,204,0.25)", marginBottom: 12 }}>
              Includes
            </div>
            {(INCLUDES[form.service] ?? []).map(item => (
              <div key={item} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <span style={{ color: "var(--mint)", fontSize: 14 }}>✓</span>
                <span style={{ fontSize: 14, color: "rgba(242,217,204,0.6)" }}>{item}</span>
              </div>
            ))}
          </div>

          {/* Trust */}
          <div style={{ borderTop: "1px solid rgba(242,217,204,0.07)", paddingTop: 20 }}>
            {[
              "100% vetted & background-checked",
              "No payment until day of clean",
              "Free reschedule up to 24h before",
              "Satisfaction guaranteed",
            ].map(t => (
              <div key={t} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 10 }}>
                <span style={{ color: "var(--mint)", fontSize: 12, marginTop: 2 }}>✦</span>
                <span style={{ fontSize: 13, color: "rgba(242,217,204,0.4)", lineHeight: 1.5 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: 12,
  fontWeight: 600,
  color: "rgba(242,217,204,0.4)",
  marginBottom: 8,
  letterSpacing: "0.02em",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "13px 16px",
  background: "rgba(242,217,204,0.04)",
  border: "1px solid rgba(242,217,204,0.1)",
  borderRadius: 10,
  color: "var(--white)",
  fontSize: 14,
  outline: "none",
  transition: "border-color 0.2s",
  fontFamily: "var(--sans)",
  boxSizing: "border-box" as const,
};
