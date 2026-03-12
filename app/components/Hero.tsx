export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-shell">
        <div>
          <div className="hero-badge">
            Medellín • Liquidez con garantía real
          </div>

          <h1 className="hero-title">
            Convierte tus bienes en
            <span style={{ color: "#2563EB" }}> liquidez inmediata</span>
          </h1>

          <p className="hero-text">
            En Toco evaluamos tus bienes con criterio profesional para ofrecerte
            una solución rápida, clara y segura. Electrónica, oro, relojería,
            carros, motos y otros bienes según evaluación.
          </p>

          <div className="hero-actions">
            <a href="#cotizar" className="hero-primary-btn">
              Solicitar evaluación
            </a>

            <a href="#como-funciona" className="hero-secondary-btn">
              Cómo funciona
            </a>
          </div>

          <div className="hero-features">
            <div className="hero-card">
              <div className="hero-card-title">Proceso claro</div>
              <div className="hero-card-text">
                Condiciones visibles y evaluación transparente.
              </div>
            </div>

            <div className="hero-card">
              <div className="hero-card-title">Atención humana</div>
              <div className="hero-card-text">
                Acompañamiento real durante todo el proceso.
              </div>
            </div>

            <div className="hero-card">
              <div className="hero-card-title">Evaluación profesional</div>
              <div className="hero-card-text">
                Criterio técnico, comercial y de riesgo.
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="hero-panel">
            <div className="hero-panel-dark">
              <div className="hero-panel-label">Evaluación inicial</div>

              <div className="hero-panel-title">Respuesta rápida</div>

              <div className="hero-panel-text">
                Cuéntanos qué bien quieres dejar como garantía y revisaremos tu
                solicitud con enfoque profesional.
              </div>

              <div className="hero-panel-list">
                <div className="hero-panel-item">
                  <strong>Bienes aceptados:</strong> electrónica, oro,
                  relojería, carros, motos y otros.
                </div>

                <div className="hero-panel-item">
                  <strong>Operación inicial:</strong> Medellín y área
                  metropolitana.
                </div>

                <div className="hero-panel-item">
                  <strong>Contacto:</strong> atención por formulario y WhatsApp.
                </div>
              </div>
            </div>

            <div className="hero-panel-bottom">
              <div className="hero-panel-mini">
                <div className="hero-mini-label">Enfoque</div>
                <div className="hero-mini-value">Transparencia + rapidez</div>
              </div>

              <div className="hero-panel-mini">
                <div className="hero-mini-label">Marca</div>
                <div className="hero-mini-value">Toco</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}