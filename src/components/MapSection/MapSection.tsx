import { useEffect, useRef } from "react";
import "./MapSection.css";
import anime from "animejs";

const MapSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          anime({
            targets: ".map-content > *",
            opacity: [0, 1],
            translateX: [-30, 0],
            delay: anime.stagger(200),
            easing: "easeOutExpo",
            duration: 1000,
          });
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="map-section" ref={sectionRef}>
      {/* LOGO DE FONDO: Esto llena el vacío de forma elegante */}
      <div className="bg-logo-watermark">VEOPTICS</div>

      <div className="map-container">
        <div className="map-content">
          <span className="subtitle">UBICACIÓN</span>
          <h2 className="section-title">
            VISÍTANOS EN <span className="text-gradient">CUENCA</span>
          </h2>
          
          <div className="info-cards">
            <div className="info-item">
              <h4>CENTRO MATRIZ</h4>
              <p>Edificio Quantum, Suite 402</p>
              <p>Av. 12 de Abril y Paucarbamba</p>
            </div>
            
            <div className="info-item">
              <h4>HORARIOS</h4>
              <p>Lunes a Viernes: 09:00 AM - 07:00 PM</p>
              <p>Sábados: 10:00 AM - 02:00 PM</p>
            </div>

            <button className="btn-map">CÓMO LLEGAR</button>
          </div>
        </div>

        <div className="map-visual">
          <div className="map-frame">
             {/* Aquí va tu iframe de Google Maps o componente de mapa */}
             <div className="map-placeholder">
               <img src="/path-to-your-map-image.png" alt="Map" />
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;