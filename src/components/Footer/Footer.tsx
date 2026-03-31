import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-main">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <h2 className="footer-logo">VEOPTICS</h2>
            <p className="footer-tagline">Ingeniería alemana para la era digital.</p>
            <div className="footer-socials">
              <span>INSTAGRAM</span>
              <span>BEHANCE</span>
            </div>
          </div>

          <div className="footer-links-grid">
            <div className="footer-col">
              <h4>EXPLORAR</h4>
              <ul>
                <li>Colección 2026</li>
                <li>Tecnología 9H</li>
                <li>Blue Shield</li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>UBICACIÓN</h4>
              <ul>
                <li>Cuenca, Ecuador</li>
                <li>Edificio Quantum, Suite 402</li>
                <li>09:00 AM - 07:00 PM</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright">
            © 2026 VEOPTICS. TODOS LOS DERECHOS RESERVADOS.
          </div>
          <div className="footer-legal">
            <span>PRIVACIDAD</span>
            <span>TÉRMINOS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;