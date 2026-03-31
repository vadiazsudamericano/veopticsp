import "./Testimonials.css";

const Testimonials = () => {
  return (
    <section className="reviews-section">
      {/* Círculos de luz para que no sea un fondo blanco muerto */}
      <div className="light-blob blob-1"></div>
      <div className="light-blob blob-2"></div>

      <div className="reviews-wrapper">
        <div className="reviews-header">
          <span className="reviews-tag">FEEDBACK REAL</span>
          <h2 className="reviews-title">
            LO QUE DICEN <br />
            DE <span className="text-stroke">VEOPTICS</span>
          </h2>
        </div>

        <div className="reviews-container">
          {/* Card 1 - Alejandra */}
          <div className="review-card-modern">
            <div className="review-inner">
              <div className="review-top">
                <div className="user-icon">AR</div>
                <div className="stars">★★★★★</div>
              </div>
              <p className="review-body">
                "La ligereza de VEOPTICS cambió mi forma de trabajar frente al monitor. 
                Es otro <strong>nivel de confort</strong>."
              </p>
              <div className="review-footer">
                <span className="author-name">ALEJANDRA RIVAS</span>
                <span className="author-tag">@ale_rivas_dev</span>
              </div>
            </div>
          </div>

          {/* Card 2 - Marco */}
          <div className="review-card-modern highlighted">
            <div className="review-inner">
              <div className="review-top">
                <div className="user-icon">MV</div>
                <div className="stars">★★★★★</div>
              </div>
              <p className="review-body">
                "No son solo gafas, es una pieza de <strong>ingeniería</strong> que se siente 
                casi invisible en el rostro."
              </p>
              <div className="review-footer">
                <span className="author-name">MARCO VINTIMILLA</span>
                <span className="author-tag">@marcovint</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;