import { Link } from "react-router";
import { MapPin, Phone, Globe } from "lucide-react";

const NAVY = "#0F2040";
const GOLD = "#C8973A";

export function Footer() {
  return (
    <footer style={{ backgroundColor: "#0A1628", color: "#fff" }}>
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-8 h-8 rounded flex items-center justify-center text-[11px] font-black" style={{ backgroundColor: GOLD, color: NAVY, fontFamily: "'Space Grotesk', sans-serif" }}>
              PMD
            </div>
            <div>
              <div className="font-semibold text-[16px]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>PMD Technocrats</div>
              <div className="text-[9px] tracking-[0.15em] uppercase mt-0.5 opacity-50">Precision · Metal · Durability</div>
            </div>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
            40+ years of precision sheet metal manufacturing. Built on quality, consistency, and trust.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <div className="uppercase tracking-[0.15em] mb-5 font-semibold text-[13px]" style={{ color: GOLD }}>Company</div>
          <ul className="space-y-3">
            {[
              { to: "/", label: "Home" },
              { to: "/about", label: "About Us" },
              { to: "/capabilities", label: "Capabilities" },
              { to: "/clients", label: "Clients" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.5)" }}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Products */}
        <div>
          <div className="uppercase tracking-[0.15em] mb-5 font-semibold text-[13px]" style={{ color: GOLD }}>Products</div>
          <ul className="space-y-3">
            {[
              { to: "/products/deep-drawn", label: "Deep Drawn Components" },
              { to: "/products/seepseal", label: "SeepSeal Bathroom Drains" },
              { to: "/products/cable-tray", label: "Cable Tray Systems" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.5)" }}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <div className="uppercase tracking-[0.15em] mb-5 font-semibold text-[13px]" style={{ color: GOLD }}>Contact</div>
          <ul className="space-y-4">
            <li>
              <div className="text-[10px] uppercase tracking-wider mb-1.5 opacity-40">Head Office — Mumbai</div>
              <div className="flex gap-2.5">
                <MapPin size={13} className="mt-0.5 shrink-0 opacity-50" />
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
                  93, Vijaykarwadi, S.V. Road, Malad West, Mumbai, Maharashtra
                </p>
              </div>
            </li>
            <li>
              <div className="text-[10px] uppercase tracking-wider mb-1.5 opacity-40">Manufacturing — Vadodara</div>
              <div className="flex gap-2.5">
                <MapPin size={13} className="mt-0.5 shrink-0 opacity-50" />
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
                  Plot 48, Siddhi Infra Ind. Park, Waghodia, Vadodara, Gujarat
                </p>
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={13} className="opacity-50 shrink-0" />
              <a href="tel:+918879287073" className="text-sm transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.5)" }}>+91 88792 87073</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Globe size={13} className="opacity-50 shrink-0" />
              <a href="http://www.pmdtechnocrats.com" className="text-sm transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.5)" }}>www.pmdtechnocrats.com</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-5 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>© 2025 PMD Technocrats. All rights reserved.</p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.2)" }}>Engineering Excellence Since 1985</p>
        </div>
      </div>
    </footer>
  );
}
