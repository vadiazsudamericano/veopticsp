import { useEffect } from "react";
import anime from "animejs";

// Componentes
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";

import About from "./components/About/About";
import Features from "./components/Features/Features";
import Testimonials from "./components/Testimonials/Testimonials";
import FAQ from "./components/FAQ/FAQ";
import MapSection from "./components/MapSection/MapSection";
import Footer from "./components/Footer/Footer";
import Chat from "./components/Chat/Chat";

import "./App.css";

function App() {
  useEffect(() => {
    // Reset de scroll inmediato
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);

    // OBSERVADOR PARA ANIMACIONES INFINITAS AL SCROLL
    const scrollObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          anime({
            targets: entry.target,
            translateY: [60, 0],
            opacity: [0, 1],
            scale: [0.95, 1],
            easing: "easeOutElastic(1, .8)",
            duration: 1200
          });
        } else {
          // Reset para que se repita la animación cada vez que scrolleas
          anime({
            targets: entry.target,
            opacity: 0,
            translateY: 60,
            duration: 400
          });
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll(".scroll-reveal").forEach(s => scrollObserver.observe(s));
    
    return () => scrollObserver.disconnect();
  }, []);

  return (
    <main className="main-site-container">
      <Navbar />
      
      {/* El Hero ahora arranca solo, sin esperar a nadie */}
      <Hero />

      
      <div className="scroll-reveal"><About /></div>
      <div className="scroll-reveal"><Features /></div>
      <div className="scroll-reveal"><Testimonials /></div>
      <div className="scroll-reveal"><FAQ /></div>
      <div className="scroll-reveal"><MapSection /></div>

      <Footer />
      <Chat />
    </main>
  );
}

export default App;