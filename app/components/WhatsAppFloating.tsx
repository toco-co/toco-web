export default function WhatsAppFloating() {
  const href =
    "https://wa.me/573143568519?text=Hola%20Toco,%20quiero%20cotizar%20mi%20bien%20en%20Medellín";

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      style={{
        position: "fixed",
        right: "20px",
        bottom: "20px",
        background: "#25D366",
        color: "white",
        padding: "12px 18px",
        borderRadius: "9999px",
        textDecoration: "none",
        fontFamily: "Arial, sans-serif",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        gap: "8px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.2)"
      }}
    >
      {/* ICONO WHATSAPP */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 32 32"
        fill="white"
      >
        <path d="M16 .4C7.4.4.4 7.3.4 15.8c0 2.8.7 5.4 2.1 7.8L.2 31.6l8.2-2.2c2.3 1.2 4.8 1.8 7.6 1.8 8.6 0 15.6-6.9 15.6-15.4C31.6 7.3 24.6.4 16 .4zm0 28.2c-2.4 0-4.7-.6-6.7-1.7l-.5-.3-4.9 1.3 1.3-4.7-.3-.5c-1.3-2.1-2-4.5-2-7 0-7.4 6.1-13.4 13.6-13.4s13.6 6 13.6 13.4-6.1 13.4-13.6 13.4zm7.4-10.1c-.4-.2-2.5-1.2-2.9-1.3-.4-.2-.7-.2-1 .2-.3.4-1.1 1.3-1.3 1.6-.2.3-.5.3-.9.1-.4-.2-1.8-.7-3.4-2.1-1.2-1.1-2.1-2.5-2.3-2.9-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.3-.4.4-.7.1-.2 0-.5 0-.7 0-.2-1-2.4-1.4-3.3-.3-.8-.6-.7-1-.7h-.9c-.3 0-.7.1-1 .4-.4.4-1.4 1.3-1.4 3.2s1.4 3.7 1.6 4c.2.3 2.8 4.3 6.8 6 .9.4 1.6.6 2.2.8.9.3 1.7.2 2.4.1.7-.1 2.5-1 2.9-2 .4-1 .4-1.8.3-2-.1-.2-.4-.3-.8-.5z"/>
      </svg>

      WhatsApp
    </a>
  );
}