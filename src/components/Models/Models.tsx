import "./Models.css";

const models = [
  { name: "VEO Urban", type: "Smart Glasses", price: "$199" },
  { name: "VEO Pro", type: "Optical Tech", price: "$299" },
  { name: "VEO Air", type: "Ultralight", price: "$150" }
];

const Models = () => {
  return (
    <section className="models" id="models">
      <h2 className="section-title">Modelos Disponibles</h2>
      <div className="models-grid">
        {models.map((m, i) => (
          <div key={i} className="model-card">
            <div className="model-img-placeholder"></div>
            <div className="model-info">
              <h4>{m.name}</h4>
              <span>{m.type}</span>
              <p className="price">{m.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Models;