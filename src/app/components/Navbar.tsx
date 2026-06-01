import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, ChevronDown } from "lucide-react";

const NAVY = "#0F2040";
const GOLD = "#C8973A";
const SANS = "'Space Grotesk', system-ui, sans-serif";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  const isActive = (path: string) => pathname === path;
  const isProductsActive = pathname.startsWith("/products");

  const navLinkStyle = (active: boolean) => ({
    fontSize: "15px",
    fontWeight: 500,
    color: active ? NAVY : "#4B5563",
    fontFamily: SANS,
    position: "relative" as const,
    transition: "color 0.15s",
  });

  return (
    <header
      className="sticky top-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: "#ffffff",
        borderBottom: scrolled ? "1px solid #E5E7EB" : "1px solid transparent",
        boxShadow: scrolled ? "0 1px 20px rgba(0,0,0,0.06)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between h-[76px]">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          
          <div>
            <div style={{ fontSize: "20px", fontWeight: 600, color: NAVY, fontFamily: SANS, letterSpacing: "-0.02em", lineHeight: 1 }}>
              PMD Technocrats
            </div>
            
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-9">
          {[{ to: "/", label: "Home" }, { to: "/about", label: "About" }].map(({ to, label }) => (
            <Link key={to} to={to} style={navLinkStyle(isActive(to))} className="relative group">
              {label}
              <span className="absolute -bottom-1 left-0 h-px transition-all duration-200" style={{ backgroundColor: GOLD, width: isActive(to) ? "100%" : "0%" }} />
            </Link>
          ))}

          {/* Products dropdown */}
          <div className="relative" onMouseEnter={() => setProductsOpen(true)} onMouseLeave={() => setProductsOpen(false)}>
            <button className="flex items-center gap-1.5" style={navLinkStyle(isProductsActive)}>
              Products
              <ChevronDown size={14} className={`transition-transform duration-200 ${productsOpen ? "rotate-180" : ""}`} />
              <span className="absolute -bottom-1 left-0 h-px transition-all duration-200" style={{ backgroundColor: GOLD, width: isProductsActive ? "85%" : "0%" }} />
            </button>
            {productsOpen && (
              <div className="absolute top-full left-0 mt-3 rounded-lg overflow-hidden" style={{ backgroundColor: "#fff", boxShadow: "0 8px 30px rgba(0,0,0,0.1)", border: "1px solid #E5E7EB", minWidth: "228px" }}>
                <div className="p-1.5">
                  {[
                    { to: "/products/deep-drawn", label: "Deep Drawn Components" },
                    { to: "/products/seepseal", label: "Bathroom Drain / SeepSeal" },
                    { to: "/products/cable-tray", label: "Cable Tray Systems" },
                  ].map(({ to, label }) => (
                    <Link key={to} to={to} className="block px-4 py-2.5 rounded transition-colors hover:bg-gray-50" style={{ fontSize: "15px", color: "#374151", fontWeight: 400 }}>
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {[{ to: "/capabilities", label: "Capabilities" }, { to: "/clients", label: "Clients" }, { to: "/contact", label: "Contact" }].map(({ to, label }) => (
            <Link key={to} to={to} style={navLinkStyle(isActive(to))} className="relative group">
              {label}
              <span className="absolute -bottom-1 left-0 h-px transition-all duration-200" style={{ backgroundColor: GOLD, width: isActive(to) ? "100%" : "0%" }} />
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link to="/contact" className="px-6 py-2.5 font-semibold rounded-md transition-all hover:opacity-90" style={{ backgroundColor: NAVY, color: "#fff", fontSize: "15px" }}>
            Get a Quote
          </Link>
        </div>

        {/* Mobile toggle */}
        <button className="lg:hidden p-2" style={{ color: NAVY }} onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t" style={{ backgroundColor: "#fff", borderColor: "#E5E7EB" }}>
          <div className="max-w-7xl mx-auto px-5 py-5 flex flex-col gap-1">
            {[{ to: "/", label: "Home" }, { to: "/about", label: "About" }].map(({ to, label }) => (
              <Link key={to} to={to} className="py-3" style={{ fontSize: "16px", fontWeight: 500, color: NAVY }}>{label}</Link>
            ))}
            <div className="py-1 pl-1" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.15em", color: "#9CA3AF", marginTop: "4px" }}>Products</div>
            {[
              { to: "/products/deep-drawn", label: "Deep Drawn Components" },
              { to: "/products/seepseal", label: "Bathroom Drain / SeepSeal" },
              { to: "/products/cable-tray", label: "Cable Tray Systems" },
            ].map(({ to, label }) => (
              <Link key={to} to={to} className="py-3 pl-4" style={{ fontSize: "15px", color: "#374151" }}>{label}</Link>
            ))}
            {[{ to: "/capabilities", label: "Capabilities" }, { to: "/clients", label: "Clients" }, { to: "/contact", label: "Contact" }].map(({ to, label }) => (
              <Link key={to} to={to} className="py-3" style={{ fontSize: "16px", fontWeight: 500, color: NAVY }}>{label}</Link>
            ))}
            <Link to="/contact" className="mt-3 py-3.5 text-center font-semibold rounded-md" style={{ backgroundColor: NAVY, color: "#fff", fontSize: "15px" }}>
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
