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

const valuePoints = [
  { n: "01", title: "Dimensional Accuracy", desc: "Precise tolerances in width, height, and length for seamless installation." },
  { n: "02", title: "Rust Resistance", desc: "Anti-corrosion treatments for reliable long-term performance." },
  { n: "03", title: "Superior Quality", desc: "Manufactured to the highest standards for dependable cable management." },
  { n: "04", title: "Exceptional Strength", desc: "High load-bearing capacity for demanding infrastructure environments." },
  { n: "05", title: "Perforated Design", desc: "Ventilation-optimized structure for effective heat management." },
  { n: "06", title: "Customizable Range", desc: "Widths from 50 mm to 750 mm — scalable to every project." },
];

export function CableTray() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: "#fff", color: NAVY }}>
      {/* Header */}
      <section className="pt-20 pb-16 border-b" style={{ borderColor: "#E5E7EB" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-2 gap-16 items-end">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <SectionLabel>Cable Management Systems</SectionLabel>
            <h1 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(48px, 6vw, 80px)", color: NAVY, lineHeight: 1.1, letterSpacing: "-0.01em" }}>
              Cable Tray<br />Systems
            </h1>
            <p style={{ fontSize: "20px", color: "#475569", marginTop: "20px", maxWidth: "500px", lineHeight: 1.65 }}>
              High-performance perforated cable trays in Mild Steel, Stainless Steel, and Aluminium.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
            <div className="overflow-hidden rounded-2xl" style={{ aspectRatio: "4/3" }}>
              <img src="https://images.unsplash.com/photo-1518276780006-c85b06fa3c11?w=800&q=85" alt="Cable tray" className="w-full h-full object-cover" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Materials bar */}
      <div style={{ backgroundColor: NAVY }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-4 flex flex-wrap gap-x-10 gap-y-2">
          {["Available in Mild Steel", "Stainless Steel", "Aluminium"].map((m, i) => (
            <div key={m} className="flex items-center gap-3">
              {i > 0 && <span className="block w-px h-3 opacity-20 bg-white" />}
              <span style={{ fontSize: "14px", fontWeight: 500, color: "rgba(255,255,255,0.7)" }}>{m}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Why PMD */}
      <section className="py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <FadeUp className="mb-14">
            <SectionLabel>Advantages</SectionLabel>
            <h2 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(36px, 4.5vw, 56px)", color: NAVY, lineHeight: 1.15 }}>
              Why PMD cable trays?
            </h2>
          </FadeUp>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 pt-8" style={{ borderTop: "1px solid #E5E7EB" }}>
            {valuePoints.map((vp, i) => (
              <FadeUp key={vp.n} delay={i * 0.06}>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: GOLD, marginBottom: "12px", fontFamily: SANS }}>{vp.n}</div>
                  <h3 style={{ fontSize: "20px", fontWeight: 600, color: NAVY, fontFamily: SANS, marginBottom: "8px" }}>{vp.title}</h3>
                  <p style={{ fontSize: "16px", color: "#6B7280", lineHeight: 1.65 }}>{vp.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-28" style={{ backgroundColor: "#F8F8F6" }}>
        <div className="max-w-5xl mx-auto px-5 md:px-10">
          <FadeUp className="mb-14">
            <SectionLabel>Technical Specifications</SectionLabel>
            <h2 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(36px, 4.5vw, 56px)", color: NAVY, lineHeight: 1.15 }}>
              Dimensions & specifications
            </h2>
          </FadeUp>
          <FadeUp delay={0.1} className="space-y-6">
            {[
              {
                title: "Cable Tray",
                rows: [
                  ["Width", "50 mm to 750 mm"],
                  ["Thickness", "1.2 mm to 3 mm"],
                  ["Height", "25 / 50 / 75 / 100 mm"],
                  ["Length", "2500 mm / 3000 mm"],
                ],
              },
              {
                title: "Cover",
                rows: [
                  ["Width", "55 mm to 755 mm"],
                  ["Thickness", "1.2 mm to 3 mm"],
                  ["Height", "12 mm"],
                  ["Length", "2500 mm / 3000 mm"],
                ],
              },
              {
                title: "Accessories",
                rows: [
                  ["C Channel", "35 × 15 mm"],
                  ["L Channel", "40 × 40 mm"],
                  ["Z Channel", "30 × 35 × 30 mm"],
                  ["Full Threaded Rod", "6 mm / 8 mm / 10 mm"],
                ],
                note: "All accessories are manufactured to match tray specifications for seamless installation.",
              },
            ].map((table) => (
              <div key={table.title} className="overflow-hidden rounded-xl border" style={{ borderColor: "#E5E7EB" }}>
                <div className="px-6 py-4 font-semibold" style={{ backgroundColor: NAVY, color: GOLD, fontFamily: SANS, fontSize: "16px" }}>
                  {table.title}
                </div>
                <table className="w-full">
                  <tbody>
                    {table.rows.map((row, i) => (
                      <tr key={row[0]} style={{ backgroundColor: i % 2 === 0 ? "#fff" : "#FAFAFA" }}>
                        <td className="px-6 py-4 font-medium w-1/2" style={{ color: NAVY, fontSize: "16px" }}>{row[0]}</td>
                        <td className="px-6 py-4" style={{ color: "#475569", fontSize: "16px" }}>{row[1]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {table.note && (
                  <div className="px-6 py-3 border-t" style={{ color: "#9CA3AF", borderColor: "#E5E7EB", fontSize: "14px" }}>
                    {table.note}
                  </div>
                )}
              </div>
            ))}
          </FadeUp>
        </div>
      </section>

      {/* Image + features */}
      <section className="py-28" style={{ backgroundColor: "#fff" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-2 gap-16 items-center">
          <FadeUp>
            <div className="rounded-2xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
              <img src="https://images.unsplash.com/photo-1563456020978-5a5eb63ce380?w=800&q=85" alt="Cable infrastructure" className="w-full h-full object-cover" />
            </div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <SectionLabel>Built to Last</SectionLabel>
            <h2 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(32px, 4vw, 50px)", color: NAVY, lineHeight: 1.2, marginBottom: "20px" }}>
              Engineering grade cable management
            </h2>
            <p style={{ fontSize: "18px", color: "#475569", lineHeight: 1.7, marginBottom: "24px" }}>
              Every PMD cable tray is manufactured with precision, tested for dimensional accuracy, and treated for corrosion resistance.
            </p>
            <ul className="space-y-3.5">
              {[
                "Available in MS, SS, and Aluminium",
                "Widths 50 mm to 750 mm for full scalability",
                "Matching covers and accessories included",
                "Custom lengths and surface finishes on request",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5" style={{ fontSize: "17px", color: "#374151" }}>
                  <Check size={15} style={{ color: GOLD, flexShrink: 0 }} /> {item}
                </li>
              ))}
            </ul>
          </FadeUp>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t" style={{ borderColor: "#E5E7EB" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p style={{ fontSize: "22px", fontWeight: 700, color: NAVY, fontFamily: SANS }}>
            Specify PMD cable trays for your next project
          </p>
          <div className="flex gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3 font-semibold rounded-md" style={{ backgroundColor: NAVY, color: "#fff", fontSize: "16px" }}>
              Request a Quote <ArrowRight size={14} />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3 font-semibold rounded-md border" style={{ borderColor: "#D1D5DB", color: NAVY, fontSize: "16px" }}>
              Talk to Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
