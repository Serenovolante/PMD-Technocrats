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

export function About() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: "#fff", color: NAVY }}>
      {/* Page header */}
      <section className="pt-20 pb-16 border-b" style={{ borderColor: "#E5E7EB" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <SectionLabel>About Us</SectionLabel>
            <h1 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(48px, 6vw, 80px)", color: NAVY, lineHeight: 1.1, letterSpacing: "-0.01em" }}>
              PMD Technocrats
            </h1>
            <p style={{ fontSize: "20px", color: "#475569", marginTop: "20px", maxWidth: "520px", lineHeight: 1.65 }}>
              Four decades of precision. A legacy of trust built on engineering excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Heritage strip */}
      <div style={{ backgroundColor: NAVY }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-5 flex flex-wrap gap-x-10 gap-y-3 items-center">
          {["40+ Years of Expertise", "Precision Sheet Metal", "OEM Partnerships", "Make in India"].map((t, i) => (
            <div key={t} className="flex items-center gap-3">
              {i > 0 && <span className="hidden md:block w-px h-3 opacity-20 bg-white" />}
              <span style={{ fontSize: "14px", fontWeight: 500, color: "rgba(255,255,255,0.65)" }}>{t}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Our story */}
      <section className="py-28" style={{ backgroundColor: "#fff" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-2 gap-20 items-center">
          <FadeUp>
            <SectionLabel>Our Foundation</SectionLabel>
            <h2 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(36px, 4.5vw, 56px)", color: NAVY, lineHeight: 1.15, letterSpacing: "-0.01em", marginBottom: "28px" }}>
              Engineering excellence from the start
            </h2>
            <p style={{ fontSize: "18px", color: "#475569", lineHeight: 1.7, marginBottom: "18px" }}>
              PMD Technocrats was built on three pillars: quality, consistency, and trust. Over 40 years, these values have defined every product we manufacture and every relationship we cultivate.
            </p>
            <p style={{ fontSize: "18px", color: "#475569", lineHeight: 1.7 }}>
              With facilities in Mumbai and Vadodara, we serve OEMs across 15+ industrial verticals — from product conceptualization through to final delivery.
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="rounded-2xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
              <img src="https://images.unsplash.com/photo-1764114235916-74de69e6851f?w=900&q=85" alt="Manufacturing" className="w-full h-full object-cover" />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Director message */}
      <section className="py-28" style={{ backgroundColor: "#F8F8F6" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <FadeUp className="mb-14">
            <SectionLabel>Leadership</SectionLabel>
            <h2 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(36px, 4.5vw, 56px)", color: NAVY, lineHeight: 1.15 }}>
              Director's message
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="grid lg:grid-cols-5 gap-12 items-start">
              <div className="lg:col-span-2">
                <div className="rounded-2xl overflow-hidden" style={{ aspectRatio: "3/4", backgroundColor: "#E5E7EB" }}>
                  <img src="https://images.unsplash.com/photo-1738162837389-3b02d6dd507b?w=600&q=80" alt="Director" className="w-full h-full object-cover" />
                </div>
                <div className="mt-4">
                  <div style={{ fontSize: "16px", fontWeight: 600, color: NAVY, fontFamily: SANS }}>Founder & Director</div>
                  <div style={{ fontSize: "14px", color: "#9CA3AF", marginTop: "4px" }}>PMD Technocrats</div>
                </div>
              </div>
              <div className="lg:col-span-3">
                <div style={{ fontSize: "72px", fontWeight: 900, color: GOLD, fontFamily: "Georgia, serif", lineHeight: 1, marginBottom: "24px" }}>"</div>
                <div style={{ fontSize: "18px", color: "#374151", lineHeight: 1.75 }} className="space-y-5 mb-8">
                  <p>Our journey of 40+ years has been defined by three pillars: quality, consistency, and trust. These are not just words — they are the foundation on which every product we build and every relationship we nurture is based.</p>
                  <p>Ethics are paramount at PMD Technocrats. When a customer grows, we grow.</p>
                </div>
                <div style={{ borderTop: "1px solid #E5E7EB", paddingTop: "24px" }}>
                  <p style={{ fontSize: "20px", fontWeight: 700, fontStyle: "italic", color: NAVY, fontFamily: SANS }}>
                    "Customer's Growth is our Success"
                  </p>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Vision */}
      <section className="py-28" style={{ backgroundColor: "#fff" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-2 gap-20">
          <FadeUp>
            <SectionLabel>Our Vision</SectionLabel>
            <h2 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(36px, 4.5vw, 56px)", color: NAVY, lineHeight: 1.15, marginBottom: "40px" }}>
              Where we're headed
            </h2>
            <div className="space-y-6">
              {[
                { title: "German precision, Japanese discipline", desc: "Blending the world's best engineering traditions into every process." },
                { title: "Proudly Make in India", desc: "Advancing world-class manufacturing from India to global standards." },
                { title: "Supply on time. Every time.", desc: "Delivery reliability is a core commitment, not a metric." },
                { title: "Diversified expertise", desc: "Acquiring knowledge across segments to serve customers more completely." },
              ].map((item) => (
                <div key={item.title} className="flex gap-4" style={{ borderLeft: `2px solid ${GOLD}`, paddingLeft: "18px" }}>
                  <div>
                    <div style={{ fontSize: "17px", fontWeight: 600, color: NAVY, fontFamily: SANS, marginBottom: "4px" }}>{item.title}</div>
                    <div style={{ fontSize: "16px", color: "#6B7280", lineHeight: 1.6 }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <SectionLabel>Business Strategy</SectionLabel>
            <h2 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(36px, 4.5vw, 56px)", color: NAVY, lineHeight: 1.15, marginBottom: "40px" }}>
              How we operate
            </h2>
            <div className="space-y-5">
              {[
                "Deliver the best and fulfil the stated needs of all valued customers.",
                "Manufacture sheet metal products using advanced machinery with dimensional accuracy.",
                "Engage with OEMs from product conceptualization through to final delivery.",
                "Advance manufacturing techniques through continuous improvement.",
              ].map((point, i) => (
                <div key={i} className="flex items-start gap-4">
                  <span style={{ fontSize: "13px", fontWeight: 700, marginTop: "2px", flexShrink: 0, color: GOLD, fontFamily: SANS }}>0{i + 1}</span>
                  <p style={{ fontSize: "17px", color: "#475569", lineHeight: 1.65 }}>{point}</p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Core strengths */}
      <section className="py-28" style={{ backgroundColor: "#F8F8F6" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <FadeUp className="mb-14">
            <SectionLabel>Core Strengths</SectionLabel>
            <h2 style={{ fontFamily: DISPLAY, fontWeight: 400, fontSize: "clamp(36px, 4.5vw, 56px)", color: NAVY, lineHeight: 1.15 }}>
              What sets us apart
            </h2>
          </FadeUp>
          <div className="grid md:grid-cols-4 gap-8 pt-8" style={{ borderTop: "1px solid #E5E7EB" }}>
            {[
              { n: "01", title: "Ethical Business", desc: "Uncompromising integrity in every customer engagement." },
              { n: "02", title: "Long-Term Relationships", desc: "Partnerships spanning decades built on consistent delivery." },
              { n: "03", title: "Technical Expertise", desc: "40+ years of sheet metal engineering depth." },
              { n: "04", title: "Diversified Portfolio", desc: "Comprehensive solutions across 15+ industries." },
            ].map((item, i) => (
              <FadeUp key={item.n} delay={i * 0.08}>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: GOLD, marginBottom: "16px", fontFamily: SANS }}>{item.n}</div>
                  <h3 style={{ fontSize: "20px", fontWeight: 600, color: NAVY, fontFamily: SANS, marginBottom: "10px" }}>{item.title}</h3>
                  <p style={{ fontSize: "16px", color: "#6B7280", lineHeight: 1.65 }}>{item.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t" style={{ borderColor: "#E5E7EB" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p style={{ fontSize: "22px", fontWeight: 700, color: NAVY, fontFamily: SANS }}>
            Ready to work with PMD Technocrats?
          </p>
          <div className="flex gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3 font-semibold rounded-md" style={{ backgroundColor: NAVY, color: "#fff", fontSize: "16px" }}>
              Get a Quote <ArrowRight size={15} />
            </Link>
            <Link to="/products/deep-drawn" className="inline-flex items-center gap-2 px-7 py-3 font-semibold rounded-md border" style={{ borderColor: "#D1D5DB", color: NAVY, fontSize: "16px" }}>
              Explore Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
