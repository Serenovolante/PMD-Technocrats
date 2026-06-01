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

const productFamilies = [
  {
    title: "Automotive Components",
    items: ["Body Panels", "Fuel Tanks", "Silencer Parts"],
    img: "https://images.unsplash.com/photo-1527383418406-f85a3b146499?w=700&q=85",
  },
  {
    title: "Electrical Solutions",
    items: ["Motor Fan Covers", "Transformer Enclosures", "Battery / DB Boxes"],
    img: "https://images.unsplash.com/photo-1563456020978-5a5eb63ce380?w=700&q=85",
  },
  {
    title: "Infrastructure Products",
    items: ["Bathroom Drains", "Cable Tray Systems"],
    img: "https://images.unsplash.com/photo-1518276780006-c85b06fa3c11?w=700&q=85",
  },
  {
    title: "Specialised Components",
    items: ["Pressure Gauge Casings", "Pharma Equipment", "Kitchenware"],
    img: "https://images.unsplash.com/photo-1701788607416-f1b5dd5a09ec?w=700&q=85",
  },
];

const capabilities = [
  { n: "01", title: "Advanced Engineering", desc: "State-of-the-art tooling for complex, multi-stage geometries." },
  { n: "02", title: "Superior Quality", desc: "Stringent in-process and final quality control at every stage." },
  { n: "03", title: "OEM Collaboration", desc: "Engagement from product conceptualization to production." },
  { n: "04", title: "Dimensional Accuracy", desc: "Tight tolerances maintained throughout deep-draw forming." },
  { n: "05", title: "Complex Manufacturing", desc: "Multi-step progressive and deep-draw forming capability." },
  { n: "06", title: "Continuous Improvement", desc: "Kaizen-driven processes for ongoing quality enhancement." },
];

const industries = [
  "Submersible Pumps", "Luminaire", "Measuring Instruments", "Automotive",
  "Railway", "Aerospace", "Medical", "Electric Motor",
  "Transformer & Generators", "Pharma", "Battery Box", "Control Panel",
  "Electrical Enclosures", "Air Conditioner", "Kitchenware",
];

export function DeepDrawn() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: "#fff", color: NAVY }}>
      {/* Header */}
      <section className="pt-20 pb-16 border-b" style={{ borderColor: "#E5E7EB" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-2 gap-16 items-end">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <SectionLabel>Precision Engineering</SectionLabel>
            <h1 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(48px, 6vw, 80px)", color: NAVY, lineHeight: 1.1, letterSpacing: "-0.01em" }}>
              Deep Drawn<br />Components
            </h1>
            <p style={{ fontSize: "20px", color: "#475569", marginTop: "20px", maxWidth: "500px", lineHeight: 1.65 }}>
              Precision metal components for demanding industrial applications — consistent quality, dimensional accuracy.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }} className="flex flex-wrap gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 font-semibold rounded-md" style={{ backgroundColor: NAVY, color: "#fff", fontSize: "16px" }}>
              Talk to an Engineer <ArrowRight size={15} />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 font-semibold rounded-md border" style={{ borderColor: "#D1D5DB", color: NAVY, fontSize: "16px" }}>
              Request a Quote
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Product Families */}
      <section className="py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <FadeUp className="mb-14">
            <SectionLabel>Application Groups</SectionLabel>
            <h2 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(36px, 4.5vw, 56px)", color: NAVY, lineHeight: 1.15 }}>
              Product families
            </h2>
          </FadeUp>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {productFamilies.map((family, i) => (
              <FadeUp key={family.title} delay={i * 0.08}>
                <div className="rounded-xl overflow-hidden border group" style={{ borderColor: "#E5E7EB" }}>
                  <div className="overflow-hidden" style={{ aspectRatio: "16/9" }}>
                    <img src={family.img} alt={family.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <h3 style={{ fontSize: "17px", fontWeight: 600, color: NAVY, fontFamily: SANS, marginBottom: "12px" }}>{family.title}</h3>
                    <ul className="space-y-2">
                      {family.items.map((item) => (
                        <li key={item} className="flex items-center gap-2.5" style={{ fontSize: "15px", color: "#6B7280" }}>
                          <span className="block w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: GOLD }} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-28" style={{ backgroundColor: "#F8F8F6" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <FadeUp className="mb-14">
            <SectionLabel>Capabilities</SectionLabel>
            <h2 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(36px, 4.5vw, 56px)", color: NAVY, lineHeight: 1.15 }}>
              What we deliver
            </h2>
          </FadeUp>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 pt-8" style={{ borderTop: "1px solid #E5E7EB" }}>
            {capabilities.map((cap, i) => (
              <FadeUp key={cap.n} delay={i * 0.06}>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: GOLD, marginBottom: "12px", fontFamily: SANS }}>{cap.n}</div>
                  <h3 style={{ fontSize: "20px", fontWeight: 600, color: NAVY, fontFamily: SANS, marginBottom: "8px" }}>{cap.title}</h3>
                  <p style={{ fontSize: "16px", color: "#6B7280", lineHeight: 1.65 }}>{cap.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-28" style={{ backgroundColor: "#fff" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="grid lg:grid-cols-3 gap-16 items-start">
            <FadeUp>
              <SectionLabel>Coverage</SectionLabel>
              <h2 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(36px, 4.5vw, 56px)", color: NAVY, lineHeight: 1.15 }}>
                Industries served
              </h2>
            </FadeUp>
            <FadeUp delay={0.1} className="lg:col-span-2">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-3">
                {industries.map((ind) => (
                  <div key={ind} className="flex items-center gap-2.5 py-2.5" style={{ borderBottom: "1px solid #F3F4F6" }}>
                    <span className="block w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: GOLD }} />
                    <span style={{ fontSize: "16px", color: "#374151" }}>{ind}</span>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Director quote */}
      <section className="py-20" style={{ backgroundColor: "#F8F8F6", borderTop: "1px solid #E5E7EB" }}>
        <div className="max-w-4xl mx-auto px-5 md:px-10">
          <FadeUp>
            <div style={{ fontSize: "72px", fontWeight: 900, color: GOLD, fontFamily: "Georgia, serif", lineHeight: 1, marginBottom: "24px" }}>"</div>
            <p style={{ fontSize: "20px", color: "#374151", lineHeight: 1.75, marginBottom: "24px" }}>
              40+ years of expertise in precision sheet metal components through quality, consistency, and trust. Ethics are paramount — they define how we operate. Our diversified portfolio and long-standing customer relationships reflect a continuous focus on excellence with integrity.
            </p>
            <div>
              <div style={{ fontSize: "16px", fontWeight: 600, color: NAVY, fontFamily: SANS }}>Founder & Director</div>
              <div style={{ fontSize: "14px", color: "#9CA3AF", marginTop: "4px" }}>PMD Technocrats</div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t" style={{ borderColor: "#E5E7EB" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p style={{ fontSize: "22px", fontWeight: 700, color: NAVY, fontFamily: SANS }}>
            Talk to an engineering expert
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 font-semibold rounded-md" style={{ backgroundColor: NAVY, color: "#fff", fontSize: "16px" }}>
            Contact Our Team <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </div>
  );
}
