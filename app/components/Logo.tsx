export default function Logo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <div
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "14px",
          background: "linear-gradient(135deg, #2563EB 0%, #0F172A 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontWeight: 800,
          fontSize: "18px",
          boxShadow: "0 10px 24px rgba(37,99,235,0.22)",
        }}
      >
        T
      </div>

      <div>
        <div
          style={{
            fontSize: "20px",
            fontWeight: 800,
            color: "#0F172A",
            lineHeight: 1,
            letterSpacing: "-0.03em",
          }}
        >
          Toco
        </div>
        <div
          style={{
            fontSize: "11px",
            color: "#64748B",
            marginTop: "4px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            fontWeight: 600,
          }}
        >
          Liquidez con respaldo
        </div>
      </div>
    </div>
  );
}