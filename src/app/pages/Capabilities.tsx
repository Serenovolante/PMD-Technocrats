import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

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

const steps = [
  { n: "01", title: "Design", sub: "Collaborative product conceptualization", details: ["Customer requirement analysis", "3D modeling and DFM review", "Prototype development and validation"] },
  { n: "02", title: "Tooling", sub: "Custom die creation for complex geometries", details: ["Progressive die design", "Deep-draw tooling", "CNC tool making and trial"] },
  { n: "03", title: "Production", sub: "Advanced stamping and deep-draw forming", details: ["High-speed stamping presses", "Multi-stage progressive stamping", "Surface finishing and treatment"] },
  { n: "04", title: "Quality Control", sub: "Rigorous dimensional accuracy verification", details: ["Incoming material inspection", "In-process quality checks", "CMM measurement and dispatch inspection"] },
];

export function Capabilities() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: "#fff", color: NAVY }}>
      {/* Header */}
      <section className="pt-20 pb-16 border-b" style={{ borderColor: "#E5E7EB" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <SectionLabel>Manufacturing</SectionLabel>
            <h1 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(48px, 6vw, 80px)", color: NAVY, lineHeight: 1.1, letterSpacing: "-0.01em", maxWidth: "640px" }}>
              Manufacturing capabilities
            </h1>
            <p style={{ fontSize: "20px", color: "#475569", marginTop: "20px", maxWidth: "500px", lineHeight: 1.65 }}>
              Cutting-edge machinery. Deep industry expertise. Robust, accurate, durable sheet metal solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 4-step process */}
      <section className="py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <FadeUp className="mb-16">
            <SectionLabel>Our Process</SectionLabel>
            <h2 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(36px, 4.5vw, 56px)", color: NAVY, lineHeight: 1.15 }}>
              From concept to delivery
            </h2>
          </FadeUp>
          <div className="space-y-0">
            {steps.map((step, i) => (
              <FadeUp key={step.n} delay={i * 0.08}>
                <div className="grid md:grid-cols-4 gap-8 py-10" style={{ borderTop: "1px solid #E5E7EB" }}>
                  <div className="flex items-start gap-5">
                    <div style={{ fontSize: "48px", fontWeight: 900, color: "#F1F0EE", fontFamily: SANS, lineHeight: 1, flexShrink: 0, marginTop: "2px" }}>{step.n}</div>
                    <div>
                      <h3 style={{ fontSize: "24px", fontWeight: 700, color: NAVY, fontFamily: SANS }}>{step.title}</h3>
                    </div>
                  </div>
                  <div className="md:col-span-1">
                    <p style={{ fontSize: "17px", color: "#475569", lineHeight: 1.65 }}>{step.sub}</p>
                  </div>
                  <div className="md:col-span-2">
                    <ul className="space-y-2.5">
                      {step.details.map((d) => (
                        <li key={d} className="flex items-center gap-2.5" style={{ fontSize: "16px", color: "#6B7280" }}>
                          <span className="block w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: GOLD }} /> {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeUp>
            ))}
            <div style={{ borderTop: "1px solid #E5E7EB" }} />
          </div>
        </div>
      </section>

      {/* Machinery */}
      <section className="py-28" style={{ backgroundColor: "#F8F8F6" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <FadeUp className="mb-14">
            <SectionLabel>Equipment</SectionLabel>
            <h2 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(36px, 4.5vw, 56px)", color: NAVY, lineHeight: 1.15 }}>
              Manufacturing equipment
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-px" style={{ backgroundColor: "#E5E7EB" }}>
              {[
                "Power Press Machines", "Deep Draw Presses", "CNC Punching Machines",
                "Hydraulic Press Machines", "Sheet Metal Cutting Machines", "Welding Equipment",
                "Surface Finishing Lines", "Assembly Jigs & Fixtures",
              ].map((m) => (
                <div key={m} className="flex items-center justify-center px-5 py-7 text-center font-medium" style={{ backgroundColor: "#fff", color: NAVY, fontSize: "16px" }}>
                  {m}
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-28" style={{ backgroundColor: "#fff" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-2 gap-16 items-center">
          <FadeUp>
            <SectionLabel>Locations</SectionLabel>
            <h2 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(32px, 4vw, 50px)", color: NAVY, lineHeight: 1.2, marginBottom: "24px" }}>
              Dual manufacturing presence
            </h2>
            <p style={{ fontSize: "18px", color: "#475569", lineHeight: 1.7, marginBottom: "32px" }}>
              With our Head Office in Mumbai and manufacturing in Vadodara, PMD Technocrats is strategically positioned to serve clients across India.
            </p>
            <div className="space-y-4">
              {[
                { title: "Head Office — Mumbai", desc: "93, Vijaykarwadi, S.V. Road, Malad West, Mumbai, Maharashtra" },
                { title: "Manufacturing — Vadodara", desc: "Plot No: 48, Siddhi Infra Ind. Park, Waghodia, Vadodara, Gujarat" },
              ].map((loc) => (
                <div key={loc.title} className="p-5 rounded-xl" style={{ backgroundColor: "#F8F8F6", border: "1px solid #E5E7EB" }}>
                  <div style={{ fontSize: "17px", fontWeight: 600, color: NAVY, fontFamily: SANS, marginBottom: "4px" }}>{loc.title}</div>
                  <div style={{ fontSize: "15px", color: "#6B7280", lineHeight: 1.6 }}>{loc.desc}</div>
                </div>
              ))}
            </div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="rounded-2xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
              <img src="https://images.unsplash.com/photo-1738162837389-3b02d6dd507b?w=800&q=85" alt="Manufacturing" className="w-full h-full object-cover" />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t" style={{ borderColor: "#E5E7EB" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p style={{ fontSize: "22px", fontWeight: 700, color: NAVY, fontFamily: SANS }}>
            Ready to discuss your manufacturing requirements?
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 font-semibold rounded-md" style={{ backgroundColor: NAVY, color: "#fff", fontSize: "16px" }}>
            Contact Us <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </div>
  );
}
