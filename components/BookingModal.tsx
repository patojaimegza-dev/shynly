"use client";

import { useState, useEffect } from "react";

const prices: Record<string, Record<string, number>> = {
  standard: { "1": 96, "2": 128, "3": 160, "4": 200 },
  deep:     { "1": 144, "2": 192, "3": 240, "4": 300 },
  moveout:  { "1": 168, "2": 224, "3": 280, "4": 350 },
};

export default function BookingModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [service, setService] = useState("standard");
  const [bedrooms, setBedrooms] = useState("3");
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [address, setAddress] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const price = prices[service][bedrooms];
  const tax = (price * 0.0825).toFixed(2);
  const total = (price * 1.0825).toFixed(2);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  function handleSubmit() {
    if (!fname.trim() || !email.trim()) {
      setError("Please enter your name and email.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  function handleClose() {
    onClose();
    setTimeout(() => setSubmitted(false), 300);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-5"
      style={{ background: "rgba(0,0,0,0.6)" }}
      onClick={e => { if (e.target === e.currentTarget) handleClose(); }}
    >
      <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between px-7 py-5 border-b border-gray-200">
          <h2 className="text-xl font-bold" style={{ color: "var(--navy)" }}>Get your quote</h2>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 text-lg transition-colors"
          >
            ✕
          </button>
        </div>

        {submitted ? (
          <div className="px-7 py-16 text-center">
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="text-2xl font-bold mb-2" style={{ color: "var(--navy)" }}>Request received!</h3>
            <p className="text-gray-500">We'll reach out within a few hours to confirm your cleaner and finalize the details.</p>
            <p className="text-gray-500 mt-3">Questions? Text us on WhatsApp.</p>
          </div>
        ) : (
          <div className="px-7 py-6">
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">First name</label>
                <input
                  type="text" placeholder="Alex" value={fname}
                  onChange={e => setFname(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-[var(--teal)]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Last name</label>
                <input
                  type="text" placeholder="Smith" value={lname}
                  onChange={e => setLname(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-[var(--teal)]"
                />
              </div>
            </div>
            <div className="mb-3">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
              <input
                type="email" placeholder="alex@example.com" value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-[var(--teal)]"
              />
            </div>
            <div className="mb-3">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone (WhatsApp OK)</label>
              <input
                type="tel" placeholder="(214) 555-0100" value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-[var(--teal)]"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Service type</label>
                <select
                  value={service} onChange={e => setService(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-[var(--teal)]"
                >
                  <option value="standard">Standard clean</option>
                  <option value="deep">Deep clean</option>
                  <option value="moveout">Move-out clean</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Bedrooms</label>
                <select
                  value={bedrooms} onChange={e => setBedrooms(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-[var(--teal)]"
                >
                  <option value="1">1 bedroom</option>
                  <option value="2">2 bedrooms</option>
                  <option value="3">3 bedrooms</option>
                  <option value="4">4+ bedrooms</option>
                </select>
              </div>
            </div>
            <div className="mb-3">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Preferred date</label>
              <input
                type="date" value={date} onChange={e => setDate(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-[var(--teal)]"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Address or neighborhood</label>
              <input
                type="text" placeholder="Lower Greenville, 75206" value={address}
                onChange={e => setAddress(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-[var(--teal)]"
              />
            </div>

            <div
              className="flex items-center justify-between p-4 rounded-lg mb-1"
              style={{ background: "var(--teal-light)", border: "1px solid #C8EDE9" }}
            >
              <div>
                <div className="text-sm font-medium" style={{ color: "var(--teal-dark)" }}>Estimated price</div>
                <div className="text-xs text-gray-500 mt-0.5">+${tax} Texas sales tax (8.25%)</div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold" style={{ color: "var(--teal-dark)" }}>${price}</div>
                <div className="text-xs text-gray-500">~${total} with tax</div>
              </div>
            </div>

            {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

            <button
              onClick={handleSubmit}
              className="w-full py-3.5 rounded-lg text-white font-semibold text-base transition-colors mt-4"
              style={{ background: "var(--teal)" }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = "var(--teal-dark)")}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = "var(--teal)")}
            >
              Request this booking →
            </button>
            <p className="text-xs text-gray-400 text-center mt-3">
              We'll confirm within a few hours via WhatsApp or email. No payment required now.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
