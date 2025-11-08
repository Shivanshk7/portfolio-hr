import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToHero = () => {
    const el = document.getElementById("hero");
    if (!el) return;
    const navbarHeight = 80;
    const top =
      el.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 12;
    window.scrollTo({ top, behavior: "smooth" });
    el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
    setTimeout(() => el.removeAttribute("tabindex"), 1000);
    setMenuOpen(false);
  };

  // Close menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navStyle = {
    position: "sticky",
    top: 0,
    zIndex: 100,
    backdropFilter: "blur(12px)",
    background: "rgba(255, 255, 255, 0.85)",
    borderBottom: "1px solid rgba(0, 0, 0, 0.06)",
    boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
  };

  const innerStyle = {
    maxWidth: "1200px",
    width: "100%",
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 24px",
    height: "80px",
  };

  const brandContainer = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    cursor: "pointer",
  };

  const brandMonogram = {
    fontFamily: "Merriweather, serif",
    fontWeight: "700",
    fontSize: "28px",
    color: "#b59b78",
    letterSpacing: "1px",
  };

  const brandText = {
    fontFamily: "Inter, sans-serif",
    fontWeight: "500",
    fontSize: "18px",
    color: "#3b342c",
  };

  const navContainer = {
    display: "flex",
    alignItems: "center",
    gap: "40px",
  };

  const linkBase = {
    position: "relative",
    textDecoration: "none",
    color: "#5e5347",
    fontWeight: "600",
    fontSize: "16px",
    letterSpacing: "0.5px",
    paddingBottom: "6px",
  };

  const mobileMenu = {
    position: "absolute",
    top: "80px",
    left: 0,
    width: "100%",
    background: "rgba(255, 255, 255, 0.95)",
    boxShadow: "0 8px 30px rgba(31,27,24,0.06)",
    backdropFilter: "blur(12px)",
    borderBottom: "1px solid rgba(0, 0, 0, 0.05)",
  };

  return (
    <motion.header
      style={navStyle}
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div style={innerStyle}>
        {/* Brand Section */}
        <motion.div
          style={brandContainer}
          onClick={scrollToHero}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.2 }}
          role="button"
          aria-label="Go to top / hero"
        >
          <motion.span
            style={brandMonogram}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            KL.
          </motion.span>
          <motion.span
            style={brandText}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            Kritika Lamba
          </motion.span>
        </motion.div>

        {/* Desktop Navigation */}
        <div className="nav-links-desktop" style={{ display: "none" }}>
          <nav style={navContainer}>
            {["About", "Experience", "Contact"].map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                style={linkBase}
                whileHover={{ color: "#b59b78", scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.3 }}
              >
                {item}
                <motion.span
                  style={{
                    position: "absolute",
                    left: 0,
                    bottom: 0,
                    height: "2px",
                    width: "100%",
                    backgroundColor: "#b59b78",
                    transformOrigin: "left",
                    scaleX: 0,
                  }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
          </nav>
        </div>

        {/* Mobile Hamburger */}
        <div
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "5px",
            cursor: "pointer",
          }}
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={{
                rotate: menuOpen && i === 1 ? 45 : 0,
                y: menuOpen && i === 1 ? 6 : 0,
                opacity: menuOpen && i === 0 ? 0 : 1,
                rotateZ: menuOpen && i === 2 ? -45 : 0,
                y2: menuOpen && i === 2 ? -6 : 0,
              }}
              transition={{ duration: 0.3 }}
              style={{
                width: "24px",
                height: "2px",
                backgroundColor: "#3b342c",
                borderRadius: "2px",
              }}
            ></motion.span>
          ))}
        </div>
      </div>

      {/* Mobile Menu Animation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            style={mobileMenu}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {["About", "Experience", "Contact"].map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                style={{
                  display: "block",
                  padding: "16px 0",
                  textAlign: "center",
                  textDecoration: "none",
                  fontFamily: "Inter, sans-serif",
                  color: "#5e5347",
                  fontWeight: "600",
                  borderBottom: i === 2 ? "none" : "1px solid rgba(0,0,0,0.05)",
                }}
                whileHover={{ color: "#b59b78", backgroundColor: "#f7f4ef" }}
              >
                {item}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Inline media query */}
      <style>
        {`
          @media (min-width: 901px) {
            .nav-links-desktop {
              display: block !important;
            }
            .hamburger {
              display: none !important;
            }
          }
        `}
      </style>
    </motion.header>
  );
};

export default Navbar;
