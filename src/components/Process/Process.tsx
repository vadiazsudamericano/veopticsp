import "./Process.css";

const steps = [
  { n: "01", title: "Diagnóstico", desc: "Evaluación precisa de tu salud visual." },
  { n: "02", title: "Selección", desc: "Elegimos la montura perfecta para tu rostro." },
  { n: "03", title: "Montaje", desc: "Corte y pulido con tecnología láser." }
];

const Process = () => {
  return (
    <section className="process" id="process">
      <div className="process-header">
        <span className="subtitle">Paso a paso</span>
        <h2>Nuestro Proceso</h2>
      </div>
      <div className="process-grid">
        {steps.map((s, i) => (
          <div key={i} className="process-item">
            <span className="step-number">{s.n}</span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Process;