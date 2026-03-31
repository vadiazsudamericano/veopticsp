import { useState } from "react";
import "./FAQ.css";

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "¿Realizan envíos a todo el Ecuador?",
      a: "Sí, enviamos a todas las provincias. En Cuenca, puedes retirar directamente en nuestra oficina en el Edificio Quantum."
    },
    {
      q: "¿Qué incluye la tecnología Blue Shield?",
      a: "Es un recubrimiento avanzado que filtra la luz azul de alta energía (450nm) emitida por pantallas, reduciendo la fatiga visual."
    },
    {
      q: "¿Tienen garantía las monturas de titanio?",
      a: "Nuestras monturas Feather Tech de Titanio Grado 5 cuentan con 2 años de garantía por defectos de fábrica."
    },
    {
      q: "¿Puedo graduar mis VEOPTICS?",
      a: "Absolutamente. Trabajamos con laboratorios de alta precisión para adaptar cualquier receta oftalmológica a nuestros cristales 9H."
    }
  ];

  return (
    <section className="faq-section section-padding">
      <div className="faq-container">
        <div className="faq-header">
          <span className="badge">SOPORTE TÉCNICO</span>
          <h2>PREGUNTAS <br/> <span className="text-gradient">FRECUENTES.</span></h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item ${activeIndex === index ? "active" : ""}`}
              onClick={() => setActiveIndex(activeIndex === index ? null : index)}
            >
              <div className="faq-question">
                <span>{faq.q}</span>
                <span className="faq-icon">{activeIndex === index ? "−" : "+"}</span>
              </div>
              <div className="faq-answer">
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;