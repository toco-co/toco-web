export default function FinalCTA() {
  return (
    <section className="final-cta-section">
      <div className="final-cta-shell">
        <div className="final-cta-badge">Toco • Evaluación inicial</div>

        <h2 className="final-cta-title">
          ¿Listo para solicitar tu evaluación?
        </h2>

        <p className="final-cta-text">
          Cuéntanos qué bien o activo quieres dejar como garantía y revisaremos
          tu solicitud con una respuesta clara, rápida y profesional.
        </p>

        <div className="final-cta-actions">
          <a href="#cotizar" className="final-cta-primary">
            Ir al formulario
          </a>

          <a
            href="https://wa.me/573143568519?text=Hola%20Toco,%20quiero%20solicitar%20una%20evaluaci%C3%B3n"
            target="_blank"
            rel="noreferrer"
            className="final-cta-secondary"
          >
            Hablar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}