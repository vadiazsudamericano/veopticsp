import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="contact-info">
          <h2>Hablemos.</h2>
          <p>Visítanos en nuestra sucursal o escríbenos para agendar una cita.</p>
          <div className="contact-details">
            <p><strong>Ubicación:</strong> Cuenca, Ecuador</p>
            <p><strong>Email:</strong> hello@veoptics.com</p>
          </div>
        </div>
        <form className="contact-form">
          <input type="text" placeholder="Tu Nombre" />
          <input type="email" placeholder="Tu Email" />
          <textarea placeholder="¿En qué podemos ayudarte?"></textarea>
          <button type="submit" className="hero-btn">Enviar Mensaje</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;