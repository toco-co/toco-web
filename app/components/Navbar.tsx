import Logo from "./Logo";

export default function Navbar() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        padding: "16px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "14px 18px",
          display: "grid",
          gridTemplateColumns: "auto 1fr auto",
          alignItems: "center",
          gap: "18px",
          border: "1px solid rgba(226,232,240,0.9)",
          background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(18px)",
          borderRadius: "22px",
          boxShadow:
            "0 10px 30px rgba(15,23,42,0.06), 0 2px 8px rgba(15,23,42,0.04)",
        }}
      >
        <a
          href="#"
          style={{
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
          }}
        >
          <Logo />
        </a>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <a
            href="#como-funciona"
            style={{
              textDecoration: "none",
              color: "#334155",
              fontWeight: 600,
              fontSize: "14px",
              padding: "10px 14px",
              borderRadius: "999px",
              background: "#F8FAFC",
              border: "1px solid #E2E8F0",
            }}
          >
            Cómo funciona
          </a>

          <a
            href="#categorias"
            style={{
              textDecoration: "none",
              color: "#334155",
              fontWeight: 600,
              fontSize: "14px",
              padding: "10px 14px",
              borderRadius: "999px",
              background: "#F8FAFC",
              border: "1px solid #E2E8F0",
            }}
          >
            Qué recibimos
          </a>

          <a
            href="#cotizar"
            style={{
              textDecoration: "none",
              color: "#334155",
              fontWeight: 600,
              fontSize: "14px",
              padding: "10px 14px",
              borderRadius: "999px",
              background: "#F8FAFC",
              border: "1px solid #E2E8F0",
            }}
          >
            Evaluación
          </a>

          <a
            href="#contacto"
            style={{
              textDecoration: "none",
              color: "#334155",
              fontWeight: 600,
              fontSize: "14px",
              padding: "10px 14px",
              borderRadius: "999px",
              background: "#F8FAFC",
              border: "1px solid #E2E8F0",
            }}
          >
            Contacto
          </a>
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <a
            href="#cotizar"
            style={{
              textDecoration: "none",
              background: "linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)",
              color: "white",
              padding: "12px 18px",
              borderRadius: "999px",
              fontWeight: 700,
              fontSize: "14px",
              whiteSpace: "nowrap",
              boxShadow: "0 12px 24px rgba(37,99,235,0.22)",
            }}
          >
            Solicitar evaluación
          </a>
        </div>
      </div>
    </header>
  );
}