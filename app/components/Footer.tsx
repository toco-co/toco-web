export default function Footer() {
  return (
    <footer id="contacto" className="footer-root">
      <div className="footer-shell">
        <div className="footer-grid">
          <div>
            <h3 className="footer-brand">Toco</h3>

            <p className="footer-text">
              Liquidez con garantía real. Evaluamos bienes con criterio
              profesional para ofrecer soluciones claras, rápidas y seguras.
            </p>
          </div>

          <div>
            <h4 className="footer-title">Navegación</h4>
            <div className="footer-links">
              <a href="#como-funciona">Cómo funciona</a>
              <a href="#categorias">Qué recibimos</a>
              <a href="#cotizar">Solicitar evaluación</a>
            </div>
          </div>

          <div>
            <h4 className="footer-title">Contacto</h4>
            <div className="footer-links">
              <a href="https://wa.me/573143568519" target="_blank" rel="noreferrer">
                WhatsApp: 314 356 8519
              </a>
              <span>Medellín, Colombia</span>
              <span>Atención por solicitud previa</span>
            </div>
          </div>

          <div>
            <h4 className="footer-title">Legal</h4>
            <div className="footer-links">
              <a href="#">Términos y condiciones</a>
              <a href="#">Política de privacidad</a>
              <a href="#">Tratamiento de datos</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Toco. Todos los derechos reservados.</p>
          <p>Hecho para una experiencia clara, segura y profesional.</p>
        </div>
      </div>
    </footer>
  );
}