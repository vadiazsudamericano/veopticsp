import "./Features.css";

const Features = () => {
  const data = [
    { id: 1, title: "TITANIO G5", desc: "DUREZA EXTREMA. PESO PLUMA.", icon: "/icons/titanio.png" },
    { id: 2, title: "MEMORIA", desc: "RELAJACIÓN SIN RIESGOS. CONFORT TOTAL.", icon: "/icons/memoria.png" },
    { id: 3, title: "HIDROFÓBICO", desc: "VISIÓN CLARA. LIMPIEZA EXTREMA.", icon: "/icons/hidrofobico.png" }
  ];

  return (
    <section className="f-section">
      <div className="f-blob-purple"></div>
      <div className="f-container">
        <div className="f-info">
          <span className="f-tag">INGENIERÍA</span>
          <h2 className="f-title">VEMOS MÁS <br /> <span className="f-stroke">ALLÁ.</span></h2>
          <p className="f-desc">
            Precisión alemana diseñada en el Edificio Quantum, Cuenca. Fusionamos diseño y alto rendimiento.
          </p>
          <div className="f-stats">
            <div className="f-stat-item"><strong>15+</strong> <span>AÑOS</span></div>
            <div className="f-stat-item"><strong>12g</strong> <span>PESO</span></div>
          </div>
        </div>

        <div className="f-grid">
          {data.map((item) => (
            <div key={item.id} className="f-card-border">
              <div className="f-card-inner">
                <div className="f-icon-wrap">
                  <img src={item.icon} alt={item.title} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;