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

const clients = [
  { name: "Bajaj Electricals Ltd.", tag: "Sub Vendor" },
  { name: "Hero", tag: "Sub Vendor" },
  { name: "MG", tag: "Sub Vendor" },
  { name: "Polycab Wires & Cables", tag: "Sub Vendor" },
  { name: "Raychem", tag: "Sub Vendor" },
  { name: "Arco", tag: "" },
  { name: "Shakti Fixtures Pvt. Ltd.", tag: "" },
  { name: "Siemens Motors", tag: "Sub Vendor" },
  { name: "Hindustan Electric Motors", tag: "" },
  { name: "Quadralumen", tag: "" },
];

const testimonials = [
  {
    text: "We value PMD Technocrats for delivering components with excellent fit, finish, and adherence to strict quality standards, ensuring reliable performance in our product development.",
    role: "President — Projects",
    company: "Polycab India Limited",
  },
  {
    text: "PMD Technocrats has consistently supported our operations with reliable manufacturing and on-time delivery, maintaining strong production performance.",
    role: "Plant Head",
    company: "Munjal Auto Industries Limited",
  },
  {
    text: "A trusted vendor providing reliable components at competitive prices, while maintaining strong quality and delivery commitments.",
    role: "Director",
    company: "Gujarat Plug-In Devices Pvt. Ltd.",
  },
];

export function Clients() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: "#fff", color: NAVY }}>
      {/* Header */}
      <section className="pt-20 pb-16 border-b" style={{ borderColor: "#E5E7EB" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <SectionLabel>Our Partners</SectionLabel>
            <h1 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(48px, 6vw, 80px)", color: NAVY, lineHeight: 1.1, letterSpacing: "-0.01em" }}>
              Clients &<br />Testimonials
            </h1>
            <p style={{ fontSize: "20px", color: "#475569", marginTop: "20px", maxWidth: "520px", lineHeight: 1.65 }}>
              Trusted by India's leading OEMs and industrial brands for over four decades.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Trust strip */}
      <div style={{ backgroundColor: NAVY }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-4 flex flex-wrap gap-x-10 gap-y-2">
          {["Quality Assured", "On-Time Delivery", "Competitive Pricing"].map((b, i) => (
            <div key={b} className="flex items-center gap-2.5">
              {i > 0 && <span className="block w-px h-3 opacity-20 bg-white" />}
              <span style={{ fontSize: "14px", fontWeight: 500, color: "rgba(255,255,255,0.7)" }}>{b}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Client grid */}
      <section className="py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <FadeUp className="mb-14">
            <SectionLabel>Brand Partnerships</SectionLabel>
            <h2 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(36px, 4.5vw, 56px)", color: NAVY, lineHeight: 1.15 }}>
              Clients & partners
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-px" style={{ backgroundColor: "#E5E7EB" }}>
              {clients.map((client) => (
                <div key={client.name} className="flex flex-col items-center justify-center py-9 px-5 text-center" style={{ backgroundColor: "#fff" }}>
                  <div style={{ fontSize: "16px", fontWeight: 600, color: NAVY, fontFamily: SANS, marginBottom: "4px" }}>{client.name}</div>
                  {client.tag && <div style={{ fontSize: "12px", color: "#9CA3AF" }}>{client.tag}</div>}
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-28" style={{ backgroundColor: "#F8F8F6" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <FadeUp className="mb-14">
            <SectionLabel>What They Say</SectionLabel>
            <h2 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(36px, 4.5vw, 56px)", color: NAVY, lineHeight: 1.15 }}>
              Client testimonials
            </h2>
          </FadeUp>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <FadeUp key={t.company} delay={i * 0.08}>
                <div className="p-8 rounded-xl h-full flex flex-col" style={{ backgroundColor: "#fff", border: "1px solid #E5E7EB" }}>
                  <div style={{ fontSize: "56px", fontWeight: 900, color: GOLD, fontFamily: "Georgia, serif", lineHeight: 1, marginBottom: "20px" }}>"</div>
                  <p style={{ fontSize: "17px", color: "#374151", lineHeight: 1.75, flex: 1, marginBottom: "24px" }}>{t.text}</p>
                  <div style={{ borderTop: "1px solid #F3F4F6", paddingTop: "16px" }}>
                    <div style={{ fontSize: "15px", fontWeight: 600, color: NAVY, fontFamily: SANS }}>{t.role}</div>
                    <div style={{ fontSize: "14px", color: "#9CA3AF", marginTop: "2px" }}>{t.company}</div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-28" style={{ backgroundColor: "#fff" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="grid lg:grid-cols-3 gap-16">
            <FadeUp>
              <SectionLabel>Sector Reach</SectionLabel>
              <h2 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(36px, 4.5vw, 56px)", color: NAVY, lineHeight: 1.15 }}>
                Industries we serve
              </h2>
            </FadeUp>
            <FadeUp delay={0.1} className="lg:col-span-2">
              <div className="flex flex-wrap gap-2.5">
                {["Automotive", "Electrical", "Aerospace", "Railway", "Medical", "Pharma", "Infrastructure", "Kitchenware", "Luminaire", "Control Panels", "Battery Systems", "Measuring Instruments"].map((ind) => (
                  <span key={ind} className="px-4 py-2.5 rounded-md" style={{ backgroundColor: "#F8F8F6", border: "1px solid #E5E7EB", color: "#374151", fontSize: "16px" }}>
                    {ind}
                  </span>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t" style={{ borderColor: "#E5E7EB" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p style={{ fontSize: "22px", fontWeight: 700, color: NAVY, fontFamily: SANS }}>
            Join our client roster
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 font-semibold rounded-md" style={{ backgroundColor: NAVY, color: "#fff", fontSize: "16px" }}>
            Get in Touch <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </div>
  );
}
