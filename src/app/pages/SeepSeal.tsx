import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowRight, Check } from "lucide-react";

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

const variants = [
  { name: '6 x 6 inch Square Drain', mrp: "₹956", features: ["Compact square format", "Tile-insert design", "Full SS304 body", "Anti-cockroach trap"], featured: true },
  { name: '18 x 4 inch Linear Drain', mrp: "₹2,761", features: ["Linear drain format", "Wide coverage area", "Rib-guided smooth flow", "Extended PVC seat"], featured: false },
  { name: '18 / 24 inch Large Drain', mrp: "Custom", features: ["Large format option", "Maximum drainage area", "Full SS304 construction", "Custom length available"], featured: false },
];

const claims = [
  "100% SS304 stainless steel — all parts",
  "No welds — no seepage",
  "Anti-cockroach integrated trap",
  "Rib-guided smooth flow design",
  "Luxury tile finish look",
  "Easy installation",
  "Corrosion proof",
  "Zero seepage guarantee",
];

const comparison = [
  { feature: "Material", seepseal: "Full SS304 (all parts)", ordinary: "Mixed SS304 + SS202" },
  { feature: "Cockroach Trap", seepseal: "SS304 integrated", ordinary: "SS202 (lower grade)" },
  { feature: "Flow Design", seepseal: "Rib-guided smooth flow", ordinary: "Flat base / short seating" },
  { feature: "PVC Pipe Fit", seepseal: "Extended for deep seating", ordinary: "Loose / requires adjustment" },
  { feature: "Border / Bottom Ring", seepseal: "Precision engineered", ordinary: "No border / flat base" },
  { feature: "Corrosion Resistance", seepseal: "High", ordinary: "Medium to low" },
];

export function SeepSeal() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: "#fff", color: NAVY }}>
      {/* Header */}
      <section className="pt-20 pb-16 border-b" style={{ borderColor: "#E5E7EB" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-2 gap-16 items-end">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <SectionLabel>SeepSeal™ by PMD Technocrats</SectionLabel>
            <h1 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(48px, 6vw, 80px)", color: NAVY, lineHeight: 1.1, letterSpacing: "-0.01em" }}>
              Luxury Finish.<br />Leakless Performance.
            </h1>
            <p style={{ fontSize: "20px", color: "#475569", marginTop: "20px", maxWidth: "500px", lineHeight: 1.65 }}>
              Premium stainless steel tile-insert drain solutions. Zero-weld construction. Anti-cockroach trap. Engineered precision.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
            <div className="overflow-hidden rounded-2xl" style={{ aspectRatio: "4/3" }}>
              <img src="https://images.unsplash.com/photo-1758832505443-26bfecea4669?w=800&q=85" alt="SeepSeal drain" className="w-full h-full object-cover" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust badges */}
      <div style={{ backgroundColor: NAVY }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-4 flex flex-wrap gap-x-10 gap-y-2">
          {["10 Years Warranty", "Rust Proof", "ISO 9001:2015", "304 Stainless Steel"].map((b, i) => (
            <div key={b} className="flex items-center gap-2.5">
              {i > 0 && <span className="hidden md:block w-px h-3 opacity-20 bg-white" />}
              <Check size={13} style={{ color: GOLD }} />
              <span style={{ fontSize: "14px", fontWeight: 500, color: "rgba(255,255,255,0.7)" }}>{b}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Product claims */}
      <section className="py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-3 gap-16">
          <FadeUp>
            <SectionLabel>Why SeepSeal</SectionLabel>
            <h2 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(36px, 4.5vw, 56px)", color: NAVY, lineHeight: 1.15 }}>
              Engineered for<br />zero seepage
            </h2>
          </FadeUp>
          <FadeUp delay={0.1} className="lg:col-span-2">
            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-3">
              {claims.map((claim) => (
                <div key={claim} className="flex items-center gap-3 py-3" style={{ borderBottom: "1px solid #F3F4F6" }}>
                  <span className="block w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: GOLD }} />
                  <span style={{ fontSize: "17px", color: "#374151" }}>{claim}</span>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Product variants */}
      <section className="py-28" style={{ backgroundColor: "#F8F8F6" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <FadeUp className="mb-14">
            <SectionLabel>Product Range</SectionLabel>
            <h2 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(36px, 4.5vw, 56px)", color: NAVY, lineHeight: 1.15 }}>
              Product variants
            </h2>
            <p style={{ fontSize: "14px", color: "#9CA3AF", marginTop: "10px" }}>MRP shown is brochure reference pricing</p>
          </FadeUp>
          <div className="grid md:grid-cols-3 gap-6">
            {variants.map((v, i) => (
              <FadeUp key={v.name} delay={i * 0.08}>
                <div
                  className="rounded-xl p-7 h-full flex flex-col"
                  style={{
                    backgroundColor: v.featured ? NAVY : "#fff",
                    border: `1px solid ${v.featured ? NAVY : "#E5E7EB"}`,
                  }}
                >
                  {v.featured && (
                    <div style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 600, color: GOLD, marginBottom: "16px" }}>Most Popular</div>
                  )}
                  <h3 style={{ fontSize: "20px", fontWeight: 700, color: v.featured ? "#fff" : NAVY, fontFamily: SANS, marginBottom: "8px" }}>{v.name}</h3>
                  <div style={{ fontSize: "28px", fontWeight: 700, color: GOLD, marginBottom: "24px" }}>{v.mrp}</div>
                  <ul className="space-y-3 flex-1 mb-6">
                    {v.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5" style={{ fontSize: "16px", color: v.featured ? "rgba(255,255,255,0.7)" : "#6B7280" }}>
                        <Check size={14} style={{ color: GOLD, flexShrink: 0 }} /> {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className="block text-center py-3.5 rounded-md font-semibold transition-all" style={{ backgroundColor: GOLD, color: "#fff", fontSize: "16px" }}>
                    Get Specifications
                  </Link>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Installation */}
      <section className="py-28" style={{ backgroundColor: "#fff" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <FadeUp className="mb-14">
            <SectionLabel>Installation</SectionLabel>
            <h2 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(36px, 4.5vw, 56px)", color: NAVY, lineHeight: 1.15 }}>
              Simple setup
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { n: "1", label: "Floor Tile", desc: "Lay tiles with proper slope for drainage." },
                { n: "2", label: "Tile Adhesive", desc: "Apply adhesive or mortar bed evenly." },
                { n: "3", label: "SeepSeal Drain", desc: "Set tile-insert drain securely in position." },
                { n: "4", label: "PVC Outlet", desc: "Connect the extended outlet to PVC drain pipe." },
              ].map((step) => (
                <div key={step.n}>
                  <div style={{ fontSize: "48px", fontWeight: 900, color: "#F1F0EE", fontFamily: SANS, lineHeight: 1, marginBottom: "16px" }}>{step.n}</div>
                  <div className="w-6 h-px mb-3" style={{ backgroundColor: GOLD }} />
                  <div style={{ fontSize: "17px", fontWeight: 600, color: NAVY, fontFamily: SANS, marginBottom: "6px" }}>{step.label}</div>
                  <div style={{ fontSize: "15px", color: "#6B7280", lineHeight: 1.6 }}>{step.desc}</div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-28" style={{ backgroundColor: "#F8F8F6" }}>
        <div className="max-w-5xl mx-auto px-5 md:px-10">
          <FadeUp className="mb-14">
            <SectionLabel>Comparison</SectionLabel>
            <h2 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(36px, 4.5vw, 56px)", color: NAVY, lineHeight: 1.15 }}>
              SeepSeal vs ordinary drain
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="overflow-hidden rounded-xl border" style={{ borderColor: "#E5E7EB" }}>
              <table className="w-full">
                <thead>
                  <tr style={{ backgroundColor: NAVY }}>
                    <th className="text-left px-6 py-4 font-semibold text-white" style={{ fontSize: "15px" }}>Feature</th>
                    <th className="px-6 py-4 text-center font-semibold" style={{ color: GOLD, fontSize: "15px" }}>SeepSeal™</th>
                    <th className="px-6 py-4 text-center font-medium text-white opacity-50" style={{ fontSize: "15px" }}>Ordinary Drain</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row, i) => (
                    <tr key={row.feature} style={{ backgroundColor: i % 2 === 0 ? "#fff" : "#FAFAFA" }}>
                      <td className="px-6 py-4 font-medium" style={{ color: NAVY, fontSize: "15px" }}>{row.feature}</td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center gap-1.5 text-green-700 font-medium" style={{ fontSize: "14px" }}>
                          <Check size={13} className="text-green-600" /> {row.seepseal}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center" style={{ color: "#9CA3AF", fontSize: "14px" }}>{row.ordinary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t" style={{ borderColor: "#E5E7EB" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p style={{ fontSize: "22px", fontWeight: 700, color: NAVY, fontFamily: SANS }}>
            Upgrade your bathroom with SeepSeal™
          </p>
          <div className="flex gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3 font-semibold rounded-md" style={{ backgroundColor: NAVY, color: "#fff", fontSize: "16px" }}>
              Request Pricing <ArrowRight size={14} />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3 font-semibold rounded-md border" style={{ borderColor: "#D1D5DB", color: NAVY, fontSize: "16px" }}>
              Download Brochure
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
