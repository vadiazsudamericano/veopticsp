import "./About.css";
import AboutVisual from "../AboutVisuals/AboutVisual";

const About = () => {
  return (
    <section className="about-section" id="about">
      {/* Blobs de luz para dar esa energía visual que te gusta */}
      <div className="about-blur-purple"></div>
      
      <div className="about-grid">
        <div className="about-visual-container">
          <div className="about-card-hero">
            {/* Aquí van solo tus lentes como protagonistas */}
            <AboutVisual /> 
            <div className="about-product-tag">QTM-SERIES</div>
          </div>
        </div>

        <div className="about-content">
          <span className="badge-modern">NUESTRA ESENCIA</span>
          <h2 className="about-main-title">
            LA FORMA DE LA <br/> 
            <span className="text-stroke-title">PERFECCIÓN.</span>
          </h2>
          <p className="about-description">
            En VEOPTICS, no fabricamos simples accesorios. Esculpimos herramientas de visión de alto rendimiento donde la <strong>ingeniería alemana</strong> se encuentra con la luz de Cuenca.
          </p>
          
          <div className="about-footer-info">
            <div className="footer-line"></div>
            <p className="footer-subtext">Diseñadas para ser invisibles. Creadas para ser eternas.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;