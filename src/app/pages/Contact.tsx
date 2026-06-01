import { useState } from "react";
import { motion } from "motion/react";
import { MapPin, Phone, Globe, Send, CheckCircle2 } from "lucide-react";

const NAVY = "#0F2040";
const GOLD = "#C8973A";
const DISPLAY = "'DM Serif Display', Georgia, serif";
const SANS = "'Space Grotesk', system-ui, sans-serif";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="block w-6 h-px" style={{ backgroundColor: GOLD }} />
      <span style={{ fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600, color: GOLD }}>{children}</span>
    </div>
  );
}

function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const productOptions = [
  "Deep Drawn Components", "Automotive Components", "Electrical Components",
  "SeepSeal Bathroom Drains", "Cable Tray Systems", "Other / General Enquiry",
];

export function Contact() {
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", product: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1400);
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: "#fff", color: NAVY }}>
      {/* Header */}
      <section className="pt-20 pb-16 border-b" style={{ borderColor: "#E5E7EB" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <SectionLabel>Get in Touch</SectionLabel>
            <h1 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(48px, 6vw, 80px)", color: NAVY, lineHeight: 1.1, letterSpacing: "-0.01em" }}>
              Let's build precision<br />together
            </h1>
            <p style={{ fontSize: "20px", color: "#475569", marginTop: "20px", maxWidth: "520px", lineHeight: 1.65 }}>
              Connect with our engineering and sales team to discuss requirements, request a quote, or learn more about our capabilities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main contact area */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-5 gap-16">
          {/* Left: info */}
          <FadeUp className="lg:col-span-2 space-y-8">
            <div>
              <div style={{ fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 600, color: GOLD, marginBottom: "12px" }}>Head Office</div>
              <div className="flex gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0" style={{ color: GOLD }} />
                <p style={{ fontSize: "17px", color: "#475569", lineHeight: 1.7 }}>
                  93, Vijaykarwadi, Near Babuline Jn.,<br />
                  S.V. Road, Malad West,<br />
                  Mumbai, Maharashtra, India
                </p>
              </div>
            </div>
            <div style={{ borderTop: "1px solid #E5E7EB", paddingTop: "28px" }}>
              <div style={{ fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 600, color: GOLD, marginBottom: "12px" }}>Manufacturing Facility</div>
              <div className="flex gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0" style={{ color: GOLD }} />
                <p style={{ fontSize: "17px", color: "#475569", lineHeight: 1.7 }}>
                  Plot No: 48, Siddhi Infra Ind. Park,<br />
                  Waghodia, Vadodara,<br />
                  Gujarat, India
                </p>
              </div>
            </div>
            <div style={{ borderTop: "1px solid #E5E7EB", paddingTop: "28px" }} className="space-y-4">
              <a href="tel:+918879287073" className="flex items-center gap-3 transition-colors hover:text-[#C8973A]" style={{ fontSize: "17px", color: "#374151" }}>
                <Phone size={16} style={{ color: GOLD, flexShrink: 0 }} />
                +91 88792 87073
              </a>
              <a href="http://www.pmdtechnocrats.com" className="flex items-center gap-3 transition-colors hover:text-[#C8973A]" style={{ fontSize: "17px", color: "#374151" }}>
                <Globe size={16} style={{ color: GOLD, flexShrink: 0 }} />
                www.pmdtechnocrats.com
              </a>
            </div>

            {/* Map placeholders */}
            <div style={{ borderTop: "1px solid #E5E7EB", paddingTop: "28px" }} className="space-y-3">
              {[
                { city: "Mumbai", area: "Malad West, Maharashtra" },
                { city: "Vadodara", area: "Waghodia, Gujarat" },
              ].map((loc) => (
                <div key={loc.city} className="rounded-xl overflow-hidden border" style={{ borderColor: "#E5E7EB" }}>
                  <div className="px-4 py-2 font-semibold uppercase tracking-wider" style={{ backgroundColor: "#F8F8F6", color: NAVY, fontSize: "12px" }}>
                    {loc.city} — {loc.area}
                  </div>
                  <div className="h-28 relative" style={{ backgroundColor: "#EEF2F7" }}>
                    <div
                      className="absolute inset-0 opacity-30"
                      style={{
                        backgroundImage: `repeating-linear-gradient(0deg, rgba(15,32,64,0.12) 0, rgba(15,32,64,0.12) 1px, transparent 1px, transparent 28px), repeating-linear-gradient(90deg, rgba(15,32,64,0.12) 0, rgba(15,32,64,0.12) 1px, transparent 1px, transparent 28px)`,
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <MapPin size={22} style={{ color: GOLD }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>

          {/* Right: form */}
          <FadeUp delay={0.1} className="lg:col-span-3">
            <div className="rounded-2xl p-8" style={{ backgroundColor: "#F8F8F6", border: "1px solid #E5E7EB" }}>
              <h2 style={{ fontSize: "24px", fontWeight: 700, color: NAVY, fontFamily: SANS, marginBottom: "28px" }}>
                Send us a message
              </h2>

              {submitted ? (
                <div className="text-center py-16">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5" style={{ backgroundColor: "#DCFCE7" }}>
                    <CheckCircle2 size={28} className="text-green-600" />
                  </div>
                  <h3 style={{ fontSize: "22px", fontWeight: 700, color: NAVY, fontFamily: SANS, marginBottom: "8px" }}>Message received</h3>
                  <p style={{ fontSize: "17px", color: "#6B7280", marginBottom: "24px" }}>Our team will respond within 24 hours.</p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", company: "", email: "", phone: "", product: "", message: "" }); }}
                    className="font-semibold underline"
                    style={{ color: NAVY, fontSize: "16px" }}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { name: "name", label: "Name *", placeholder: "Your full name", type: "text", required: true },
                      { name: "company", label: "Company *", placeholder: "Company name", type: "text", required: true },
                    ].map((field) => (
                      <div key={field.name}>
                        <label className="block uppercase tracking-wider mb-2" style={{ fontSize: "12px", fontWeight: 600, color: NAVY }}>
                          {field.label}
                        </label>
                        <input
                          type={field.type}
                          name={field.name}
                          value={(form as any)[field.name]}
                          onChange={handle}
                          required={field.required}
                          placeholder={field.placeholder}
                          className="w-full px-4 py-3.5 rounded-md outline-none bg-white"
                          style={{ border: "1px solid #E5E7EB", color: NAVY, fontSize: "16px" }}
                          onFocus={(e) => { e.currentTarget.style.borderColor = GOLD; }}
                          onBlur={(e) => { e.currentTarget.style.borderColor = "#E5E7EB"; }}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { name: "email", label: "Email *", placeholder: "your@email.com", type: "email", required: true },
                      { name: "phone", label: "Phone", placeholder: "+91 XXXXX XXXXX", type: "tel", required: false },
                    ].map((field) => (
                      <div key={field.name}>
                        <label className="block uppercase tracking-wider mb-2" style={{ fontSize: "12px", fontWeight: 600, color: NAVY }}>
                          {field.label}
                        </label>
                        <input
                          type={field.type}
                          name={field.name}
                          value={(form as any)[field.name]}
                          onChange={handle}
                          required={field.required}
                          placeholder={field.placeholder}
                          className="w-full px-4 py-3.5 rounded-md outline-none bg-white"
                          style={{ border: "1px solid #E5E7EB", color: NAVY, fontSize: "16px" }}
                          onFocus={(e) => { e.currentTarget.style.borderColor = GOLD; }}
                          onBlur={(e) => { e.currentTarget.style.borderColor = "#E5E7EB"; }}
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="block uppercase tracking-wider mb-2" style={{ fontSize: "12px", fontWeight: 600, color: NAVY }}>
                      Product Interest
                    </label>
                    <select
                      name="product"
                      value={form.product}
                      onChange={handle}
                      className="w-full px-4 py-3.5 rounded-md outline-none bg-white appearance-none"
                      style={{ border: "1px solid #E5E7EB", color: form.product ? NAVY : "#9CA3AF", fontSize: "16px" }}
                      onFocus={(e) => { e.currentTarget.style.borderColor = GOLD; }}
                      onBlur={(e) => { e.currentTarget.style.borderColor = "#E5E7EB"; }}
                    >
                      <option value="">Select a product or service</option>
                      {productOptions.map((opt) => <option key={opt} value={opt} style={{ color: NAVY }}>{opt}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block uppercase tracking-wider mb-2" style={{ fontSize: "12px", fontWeight: 600, color: NAVY }}>
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handle}
                      required
                      rows={5}
                      placeholder="Tell us about your project requirements, quantities, specifications..."
                      className="w-full px-4 py-3.5 rounded-md outline-none bg-white resize-none"
                      style={{ border: "1px solid #E5E7EB", color: NAVY, fontSize: "16px" }}
                      onFocus={(e) => { e.currentTarget.style.borderColor = GOLD; }}
                      onBlur={(e) => { e.currentTarget.style.borderColor = "#E5E7EB"; }}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 py-4 font-semibold rounded-md transition-all hover:opacity-90 disabled:opacity-60"
                    style={{ backgroundColor: NAVY, color: "#fff", fontSize: "17px" }}
                  >
                    {loading ? (
                      <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Sending...</>
                    ) : (
                      <><Send size={16} /> Send Message</>
                    )}
                  </button>
                  <p className="text-center" style={{ color: "#9CA3AF", fontSize: "14px" }}>We respond within 24 hours during business days.</p>
                </form>
              )}
            </div>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
