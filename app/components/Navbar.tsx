"use client";

import Logo from "./Logo";

const navLinkStyle: React.CSSProperties = {
  textDecoration: "none",
  color: "#334155",
  fontWeight: 600,
  fontSize: "14px",
  padding: "10px 14px",
  borderRadius: "999px",
  background: "#F8FAFC",
  border: "1px solid #E2E8F0",
  whiteSpace: "nowrap",
  textAlign: "center",
};

const ctaStyle: React.CSSProperties = {
  textDecoration: "none",
  background: "linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)",
  color: "white",
  padding: "12px 18px",
  borderRadius: "999px",
  fontWeight: 700,
  fontSize: "14px",
  whiteSpace: "nowrap",
  boxShadow: "0 12px 24px rgba(37,99,235,0.22)",
  textAlign: "center",
};

export default function Navbar() {
  return (
    <header className="site-navbar-wrap">
      <div className="site-navbar-shell">
        <div className="site-navbar-top">
          <a href="#" className="site-navbar-brand">
            <Logo />
          </a>

          <div className="site-navbar-cta-wrap">
            <a href="#cotizar" style={ctaStyle} className="site-navbar-cta">
              Solicitar evaluación
            </a>
          </div>
        </div>

        <nav className="site-navbar-links">
          <a href="#como-funciona" style={navLinkStyle}>
            Cómo funciona
          </a>
          <a href="#categorias" style={navLinkStyle}>
            Qué recibimos
          </a>
          <a href="#cotizar" style={navLinkStyle}>
            Evaluación
          </a>
          <a href="#contacto" style={navLinkStyle}>
            Contacto
          </a>
        </nav>
      </div>
    </header>
  );
}