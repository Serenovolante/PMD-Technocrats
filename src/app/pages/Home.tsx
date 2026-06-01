import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const NAVY = "#0F2040";
const GOLD = "#C8973A";
const DISPLAY = "'DM Serif Display', Georgia, serif";
const SANS = "'Space Grotesk', system-ui, sans-serif";

function Label({ children }: { children: React.ReactNode }) {
  return (
    null
  );
}

function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const step = (ts: number) => {
          if (!start) start = ts;
          const progress = Math.min((ts - start) / 1800, 1);
          setCount(Math.floor(progress * target));
          if (progress < 1) requestAnimationFrame(step);
          else setCount(target);
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);
  return <span ref={ref}>{count}{suffix}</span>;
}

const industries = [
  "Submersible Pumps", "Luminaire", "Measuring Instruments", "Automotive",
  "Railway", "Aerospace", "Medical", "Electric Motor",
  "Transformer & Generators", "Pharma", "Battery Box", "Control Panel",
  "Electrical Enclosures", "Air Conditioner", "Kitchenware",
];

const products = [
  {
    label: "Deep Drawn Components",
    headline: "Automotive & Electrical",
    desc: "Body panels, fuel tanks, motor fan covers, transformer enclosures — engineered to exacting tolerances.",
    to: "/products/deep-drawn",
    img: "https://images.unsplash.com/photo-1552656967-7a0991a13906?w=800&q=80",
  },
  {
    label: "SeepSeal™",
    headline: "Bathroom Drain Systems",
    desc: "Premium SS304 tile-insert drains. Zero-weld construction. Leakless performance.",
    to: "/products/seepseal",
    img: "https://images.unsplash.com/photo-1758832505443-26bfecea4669?w=800&q=80",
  },
  {
    label: "Cable Tray Systems",
    headline: "Infrastructure & Cabling",
    desc: "Perforated cable trays in mild steel, stainless steel, and aluminium.",
    to: "/products/cable-tray",
    img: "https://images.unsplash.com/photo-1518276780006-c85b06fa3c11?w=800&q=80",
  },
];

const testimonials = [
  { text: "Excellent fit, finish, and strict quality standards — ensuring reliable performance in our product development.", role: "President — Projects", company: "Polycab India Limited" },
  { text: "Consistently reliable manufacturing and on-time delivery, maintaining strong production performance.", role: "Plant Head", company: "Munjal Auto Industries Limited" },
  { text: "Reliable components at competitive prices, with strong quality and delivery commitments.", role: "Director", company: "Gujarat Plug-In Devices Pvt. Ltd." },
];

export function Home() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: "#fff", color: NAVY }}>

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "#fff" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 pt-16 pb-24 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}>
            <Label>Precision Sheet Metal Manufacturing</Label>
            <h1 style={{
              fontFamily: DISPLAY,
              fontSize: "clamp(52px, 7vw, 88px)",
              lineHeight: 1.03,
              letterSpacing: "-0.01em",
              color: NAVY,
              marginBottom: "28px",
              fontWeight: 400,
            }}>
              Precision in<br />Every<br />Dimension
            </h1>
            <p style={{ fontSize: "19px", lineHeight: 1.7, color: "#4B5563", marginBottom: "36px", maxWidth: "480px" }}>
              40 years of engineering expertise. Trusted by India's leading OEMs.
            </p>
            <div className="flex flex-wrap gap-4 mb-14">
              <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 font-semibold rounded-md transition-all hover:opacity-90" style={{ backgroundColor: NAVY, color: "#fff", fontSize: "15px" }}>
                Request a Quote <ArrowRight size={16} />
              </Link>
              <Link to="/products/deep-drawn" className="inline-flex items-center gap-2 px-8 py-4 font-semibold rounded-md border transition-all hover:border-gray-400" style={{ borderColor: "#D1D5DB", color: NAVY, fontSize: "15px" }}>
                Explore Products
              </Link>
            </div>
            <div className="flex flex-wrap gap-12 pt-10" style={{ borderTop: "1px solid #E5E7EB" }}>
              {[
                { value: 40, suffix: "+", label: "Years of expertise" },
                { value: 15, suffix: "+", label: "Industry verticals" },
                { value: 10, suffix: "+", label: "Trusted OEM clients" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="tabular-nums mb-1" style={{ fontSize: "42px", fontWeight: 700, color: NAVY, fontFamily: SANS, lineHeight: 1 }}>
                    <AnimatedCounter target={s.value} suffix={s.suffix} />
                  </div>
                  <div style={{ fontSize: "14px", color: "#94A3B8", fontWeight: 500 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="hidden lg:block relative">
            <div className="rounded-2xl overflow-hidden" style={{ aspectRatio: "4/5" }}>
              <img src="https://images.unsplash.com/photo-1738162837438-92ff852619a1?w=900&q=85" alt="Precision metal manufacturing" className="w-full h-full object-cover" />
            </div>
            <div className="absolute bottom-8 -left-8 rounded-xl p-6" style={{ backgroundColor: "#fff", boxShadow: "0 20px 60px rgba(0,0,0,0.12)", border: "1px solid #F3F4F6" }}>
              <div style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.14em", color: "#94A3B8", marginBottom: "6px" }}>Delivery commitment</div>
              <div style={{ fontSize: "18px", fontWeight: 700, color: NAVY, fontFamily: SANS }}>On-Time. Every Time.</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── BRAND BAR ──────────────────────────────────────── */}
      <div style={{ backgroundColor: NAVY }}>
        
      </div>

      {/* ── ABOUT ───────────────────────────────────────────── */}
      <section className="py-32" style={{ backgroundColor: "#fff" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-2 gap-20 items-center">
          <FadeUp>
            <Label>About PMD Technocrats</Label>
            <h2 style={{ fontFamily: DISPLAY, fontSize: "clamp(40px, 5vw, 60px)", lineHeight: 1.1, color: NAVY, marginBottom: "24px", fontWeight: 400 }}>
              Built on quality.<br />Guided by ethics.
            </h2>
            <p style={{ fontSize: "18px", lineHeight: 1.75, color: "#475569", marginBottom: "16px" }}>
              PMD Technocrats has over 40 years of expertise in precision sheet metal components. Quality, consistency, trust, and ethics define every product we deliver.
            </p>
            <p style={{ fontSize: "18px", lineHeight: 1.75, color: "#475569", marginBottom: "36px" }}>
              We engage with OEMs from product conceptualization through to delivery — because when customers grow, we grow.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 font-semibold group" style={{ color: NAVY, fontSize: "16px" }}>
              Read our story <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <img src="https://images.unsplash.com/photo-1738162837369-a2beec3a1d47?w=900&q=85" alt="Manufacturing" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-6 rounded-xl px-7 py-5" style={{ backgroundColor: GOLD }}>
                <div style={{ fontSize: "38px", fontWeight: 700, color: "#fff", fontFamily: SANS, lineHeight: 1 }}>40+</div>
                <div style={{ fontSize: "14px", color: "rgba(255,255,255,0.85)", marginTop: "4px" }}>Years of expertise</div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── PRODUCTS ────────────────────────────────────────── */}
      <section className="py-32" style={{ backgroundColor: "#F8F8F6" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <FadeUp className="mb-16 flex items-end justify-between flex-wrap gap-6">
            <div>
              <Label>Products</Label>
              <h2 style={{ fontFamily: DISPLAY, fontSize: "clamp(40px, 5vw, 60px)", lineHeight: 1.1, color: NAVY, fontWeight: 400 }}>
                Our product range
              </h2>
            </div>
            <Link to="/products/deep-drawn" className="font-semibold flex items-center gap-1.5 group" style={{ color: NAVY, fontSize: "16px" }}>
              All products <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </FadeUp>
          <div className="grid md:grid-cols-3 gap-6">
            {products.map((p, i) => (
              <FadeUp key={p.label} delay={i * 0.1}>
                <Link to={p.to} className="group block rounded-2xl overflow-hidden h-full" style={{ backgroundColor: "#fff", border: "1px solid #E5E7EB" }}>
                  <div className="overflow-hidden" style={{ aspectRatio: "16/10" }}>
                    <img src={p.img} alt={p.headline} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-7">
                    <div style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 600, color: GOLD, marginBottom: "10px", fontFamily: SANS }}>{p.label}</div>
                    <h3 style={{ fontSize: "22px", fontWeight: 700, color: NAVY, fontFamily: SANS, marginBottom: "10px" }}>{p.headline}</h3>
                    <p style={{ fontSize: "16px", lineHeight: 1.65, color: "#6B7280", marginBottom: "20px" }}>{p.desc}</p>
                    <span className="inline-flex items-center gap-1.5 font-semibold group-hover:gap-3 transition-all" style={{ color: NAVY, fontSize: "15px" }}>
                      View details <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES ──────────────────────────────────────── */}
      <section className="py-32" style={{ backgroundColor: "#fff" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="grid lg:grid-cols-3 gap-16 items-start">
            <FadeUp>
              <Label>Industries</Label>
              <h2 style={{ fontFamily: DISPLAY, fontSize: "clamp(36px, 4vw, 52px)", lineHeight: 1.1, color: NAVY, marginBottom: "16px", fontWeight: 400 }}>
                Industries<br />we cater to
              </h2>
              <p style={{ fontSize: "17px", lineHeight: 1.7, color: "#6B7280" }}>
                15+ industrial verticals served with precision sheet metal solutions.
              </p>
            </FadeUp>
            <FadeUp delay={0.1} className="lg:col-span-2">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-1">
                {industries.map((ind) => (
                  <div key={ind} className="flex items-center gap-3 py-3" style={{ borderBottom: "1px solid #F3F4F6" }}>
                    <span className="block w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: GOLD }} />
                    <span style={{ fontSize: "16px", color: "#374151" }}>{ind}</span>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── PROCESS ─────────────────────────────────────────── */}
      <section className="py-32" style={{ backgroundColor: "#F8F8F6" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <FadeUp className="max-w-xl mb-16">
            <Label>How We Build</Label>
            <h2 style={{ fontFamily: DISPLAY, fontSize: "clamp(40px, 5vw, 60px)", lineHeight: 1.1, color: NAVY, fontWeight: 400 }}>
              From concept<br />to delivery
            </h2>
          </FadeUp>
          <div className="grid md:grid-cols-4 gap-10">
            {[
              { n: "01", title: "Design", desc: "Collaborative engineering from concept to DFM-ready drawings." },
              { n: "02", title: "Tooling", desc: "Custom progressive dies and deep-draw tooling." },
              { n: "03", title: "Production", desc: "High-speed stamping and deep-draw forming at scale." },
              { n: "04", title: "Quality", desc: "CMM-verified accuracy. Rigorous final inspection." },
            ].map((step, i) => (
              <FadeUp key={step.n} delay={i * 0.08}>
                <div>
                  <div className="mb-5" style={{ fontSize: "52px", fontWeight: 800, color: "#EDEDEA", fontFamily: SANS, lineHeight: 1 }}>{step.n}</div>
                  <div className="w-8 h-px mb-5" style={{ backgroundColor: GOLD }} />
                  <div style={{ fontSize: "20px", fontWeight: 600, color: NAVY, fontFamily: SANS, marginBottom: "10px" }}>{step.title}</div>
                  <p style={{ fontSize: "16px", lineHeight: 1.7, color: "#6B7280" }}>{step.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── VISION + STRATEGY ────────────────────────────────── */}
      <section className="py-32" style={{ backgroundColor: "#fff" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-2 gap-20">
          <FadeUp>
            <Label>Our Vision</Label>
            <h2 style={{ fontFamily: DISPLAY, fontSize: "clamp(36px, 4vw, 50px)", lineHeight: 1.1, color: NAVY, marginBottom: "36px", fontWeight: 400 }}>
              Engineering a<br />better tomorrow
            </h2>
            <div className="space-y-7">
              {[
                { title: "German precision + Japanese discipline", desc: "Blending the world's best engineering traditions." },
                { title: "Proudly Make in India", desc: "World-class manufacturing delivered from India." },
                { title: "Supply on time. Every time.", desc: "Delivery reliability is our standard — not a goal." },
              ].map((item) => (
                <div key={item.title} className="flex gap-5" style={{ borderLeft: `2px solid ${GOLD}`, paddingLeft: "20px" }}>
                  <div>
                    <div style={{ fontSize: "17px", fontWeight: 600, color: NAVY, marginBottom: "4px" }}>{item.title}</div>
                    <div style={{ fontSize: "16px", lineHeight: 1.65, color: "#6B7280" }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <Label>Business Strategy</Label>
            <h2 style={{ fontFamily: DISPLAY, fontSize: "clamp(36px, 4vw, 50px)", lineHeight: 1.1, color: NAVY, marginBottom: "36px", fontWeight: 400 }}>
              How we operate
            </h2>
            <div className="space-y-6">
              {[
                "Fulfil the stated needs of every valued customer without compromise.",
                "Achieve dimensional accuracy in even the most complex products.",
                "Engage with OEMs from conceptualization to final delivery.",
                "Advance manufacturing through continuous improvement.",
                "Products must not just comply — they must enhance performance.",
              ].map((point, i) => (
                <div key={i} className="flex items-start gap-4">
                  <span style={{ fontSize: "13px", fontWeight: 700, color: GOLD, fontFamily: SANS, flexShrink: 0, marginTop: "2px" }}>0{i + 1}</span>
                  <p style={{ fontSize: "17px", lineHeight: 1.65, color: "#475569" }}>{point}</p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── CLIENTS ──────────────────────────────────────────── */}
      <section className="py-32" style={{ backgroundColor: "#F8F8F6" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <FadeUp className="mb-14 flex items-end justify-between flex-wrap gap-6">
            <div>
              <Label>Clients</Label>
              <h2 style={{ fontFamily: DISPLAY, fontSize: "clamp(40px, 5vw, 60px)", lineHeight: 1.1, color: NAVY, fontWeight: 400 }}>
                Trusted by leaders
              </h2>
            </div>
            <Link to="/clients" className="font-semibold flex items-center gap-1.5 group" style={{ color: NAVY, fontSize: "16px" }}>
              All testimonials <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </FadeUp>

          <FadeUp delay={0.1} className="mb-14">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-px" style={{ backgroundColor: "#E5E7EB" }}>
              {["Bajaj Electricals", "Hero", "MG Motors", "Polycab", "Raychem", "Siemens Motors", "Shakti Fixtures", "Hindustan Electric Motors", "Arco", "Quadralumen"].map((c) => (
                <div key={c} className="flex items-center justify-center py-8 px-4 text-center" style={{ backgroundColor: "#fff" }}>
                  <span style={{ fontSize: "15px", fontWeight: 600, color: "#374151" }}>{c}</span>
                </div>
              ))}
            </div>
          </FadeUp>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <FadeUp key={t.company} delay={i * 0.08}>
                <div className="p-8 rounded-xl h-full flex flex-col" style={{ backgroundColor: "#fff", border: "1px solid #E5E7EB" }}>
                  <div className="mb-5" style={{ fontSize: "40px", fontWeight: 900, color: GOLD, fontFamily: "'Georgia', serif", lineHeight: 1 }}>"</div>
                  <p className="flex-1 mb-7" style={{ fontSize: "17px", lineHeight: 1.75, color: "#374151" }}>{t.text}</p>
                  <div style={{ borderTop: "1px solid #F3F4F6", paddingTop: "20px" }}>
                    <div style={{ fontSize: "14px", fontWeight: 600, color: NAVY }}>{t.role}</div>
                    <div style={{ fontSize: "13px", color: "#9CA3AF", marginTop: "3px" }}>{t.company}</div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMMITMENTS ──────────────────────────────────────── */}
      <section className="py-32" style={{ backgroundColor: "#fff" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <FadeUp className="mb-14">
            <Label>Our Commitments</Label>
            <h2 style={{ fontFamily: DISPLAY, fontSize: "clamp(40px, 5vw, 60px)", lineHeight: 1.1, color: NAVY, maxWidth: "520px", fontWeight: 400 }}>
              What sets us apart
            </h2>
          </FadeUp>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 pt-12" style={{ borderTop: "1px solid #E5E7EB" }}>
            {[
              { n: "01", title: "Ethical Business", desc: "Uncompromising integrity in every engagement." },
              { n: "02", title: "Long-Term Partnerships", desc: "Decades-long relationships built on trust." },
              { n: "03", title: "Technical Depth", desc: "40+ years of sheet metal engineering expertise." },
              { n: "04", title: "Diversified Portfolio", desc: "Solutions across 15+ industrial applications." },
            ].map((item, i) => (
              <FadeUp key={item.n} delay={i * 0.08}>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: GOLD, fontFamily: SANS, marginBottom: "16px" }}>{item.n}</div>
                  <div style={{ fontSize: "19px", fontWeight: 600, color: NAVY, fontFamily: SANS, marginBottom: "10px" }}>{item.title}</div>
                  <p style={{ fontSize: "16px", lineHeight: 1.7, color: "#6B7280" }}>{item.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
          <FadeUp delay={0.3} className="mt-16">
            <div className="rounded-2xl p-12 text-center" style={{ backgroundColor: "#F8F8F6", border: "1px solid #E5E7EB" }}>
              <p style={{ fontFamily: DISPLAY, fontSize: "clamp(24px, 3vw, 36px)", color: NAVY, fontStyle: "italic", fontWeight: 400 }}>
                "Customer's Growth is our Success"
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="py-28" style={{ backgroundColor: NAVY }}>
        <div className="max-w-3xl mx-auto px-5 md:px-10 text-center">
          <FadeUp>
            <div className="flex items-center justify-center gap-4 mb-8">
              <span className="block w-8 h-px" style={{ backgroundColor: GOLD }} />
              <span style={{ fontSize: "13px", letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 600, color: GOLD, fontFamily: SANS }}>Let's work together</span>
              <span className="block w-8 h-px" style={{ backgroundColor: GOLD }} />
            </div>
            <h2 style={{ fontFamily: DISPLAY, fontSize: "clamp(40px, 5vw, 64px)", lineHeight: 1.05, color: "#fff", marginBottom: "20px", fontWeight: 400 }}>
              Let's build precision<br />together
            </h2>
            <p style={{ fontSize: "18px", color: "rgba(255,255,255,0.55)", marginBottom: "44px" }}>
              Connect with our engineering team to discuss your requirements.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="inline-flex items-center gap-2 px-9 py-4 font-semibold rounded-md transition-all hover:opacity-90" style={{ backgroundColor: GOLD, color: "#fff", fontSize: "16px" }}>
                Contact Us <ArrowRight size={16} />
              </Link>
              <a href="tel:+918879287073" className="inline-flex items-center gap-2 px-9 py-4 font-semibold rounded-md border transition-all hover:bg-white/5" style={{ borderColor: "rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.8)", fontSize: "16px" }}>
                +91 88792 87073
              </a>
            </div>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
