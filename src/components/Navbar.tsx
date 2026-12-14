import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { PRODUCT_PATH, PRODUCT_SHORT_NAME } from "@/data/blackBox";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const location = useLocation();

  // Tuck the bar away while reading downward; bring it back on any upward scroll.
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 6) return;
      setHidden(y > lastY && y > 240);
      lastY = y;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", onScroll); };
  }, []);
  const links = [
    { label: "IT Services", to: "/it-services" },
    { label: "Business IT", to: "/business-it" },
    { label: "BitLocker", to: "/bitlocker-recovery", flag: "Sitelink" },
    { label: "AI Labs", to: "/ai-labs", soon: true },
    { label: PRODUCT_SHORT_NAME, to: PRODUCT_PATH },
    { label: "Contact", to: "/contact" },
  ] as const;

  return (
    <nav className={`kinetic-nav ${hidden && !menuOpen ? "is-hidden" : ""}`} aria-label="Main navigation" onFocusCapture={() => setHidden(false)}>
      <span className="nav-progress" data-page-progress aria-hidden="true" />
      <Link to="/" className="nav-wordmark" aria-label="ALTCTRL home">ALTCTRL<span className="text-primary">↗</span></Link>
      <div className="desktop-navigation">
        {links.map(item => <Link key={item.to} to={item.to} aria-current={location.pathname === item.to ? "page" : undefined}>{item.label}{"soon" in item && <sup>β</sup>}</Link>)}
      </div>
      <div className="nav-actions">
        <Button asChild variant="ghost" className="nav-phone"><a href="tel:+16476437979"><Phone size={14} /><span>+1-647-643-7979</span></a></Button>
        <Button asChild className="nav-help" data-magnetic="0.2"><Link to="/get-help">Get help <ArrowUpRight /></Link></Button>
        <Button variant="ghost" size="icon" className="nav-menu" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
      </div>
      {menuOpen && (
        <div id="mobile-navigation" className="mobile-navigation">
          {links.map((item, i) => <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)}><span>0{i + 1}</span>{item.label}<ArrowUpRight /></Link>)}
          <Link to="/get-help" onClick={() => setMenuOpen(false)}>Get help <ArrowUpRight /></Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
