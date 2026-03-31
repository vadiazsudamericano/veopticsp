// Upgrades.tsx
import "./Upgrades.css";

const upgrades = [
  { title: "Fotocromáticos", detail: "Se adaptan a la luz solar en segundos." },
  { title: "Polarizado HD", detail: "Elimina reflejos en superficies brillantes." },
  { title: "Nano-limpieza", detail: "Capa que repele el polvo y el agua." }
];

const Upgrades = () => (
  <section className="upgrades">
    <div className="upgrades-container">
      <h2 className="section-title">Upgrades Disponibles</h2>
      <div className="upgrades-list">
        {upgrades.map((u, i) => (
          <div key={i} className="upgrade-row">
            <div className="upgrade-info">
              <h4>{u.title}</h4>
              <p>{u.detail}</p>
            </div>
            <div className="upgrade-plus">+</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Upgrades;