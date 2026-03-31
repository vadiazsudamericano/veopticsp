import { useState, useRef } from "react";
import "./Chat.css";
import anime from "animejs";

const Chat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [step, setStep] = useState(0); // Para manejar las respuestas
  const fileInputRef = useRef<HTMLInputElement>(null);

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setStep(0); // Resetear al abrir
      setTimeout(() => {
        anime({
          targets: '.chat-window',
          scale: [0.8, 1],
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 500,
          easing: 'easeOutExpo'
        });
      }, 10);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setStep(4); // Simular que estamos procesando el archivo
    }
  };

  // Opciones interactivas para que no se vea vacío
  const supportOptions = [
    { id: 1, text: "📦 Estado de mi pedido" },
    { id: 2, text: "📏 Guía de tallas" },
    { id: 3, text: "💎 Garantía de cristales" }
  ];

  return (
    <div className="chat-container">
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="header-info">
              <div className="online-indicator"></div>
              <h4>VEO Concierge</h4>
            </div>
            <button className="close-x" onClick={toggleChat}>✕</button>
          </div>
          
          <div className="chat-messages">
            <p className="bot-msg">¡Hola! Soy el asistente de VEOPTICS. Selecciona una opción o sube tu receta para ayudarte:</p>
            
            {/* AGREGADO: Panel de Opciones interactivas */}
            <div className="options-container">
              {supportOptions.map((opt) => (
                <button 
                  key={opt.id} 
                  className="opt-bubble" 
                  onClick={() => setStep(opt.id)}
                >
                  {opt.text}
                </button>
              ))}
            </div>

            {/* AGREGADO: Respuestas simuladas */}
            {step === 1 && <p className="bot-msg reply">Para rastrear tu pedido, por favor ingresa tu número de guía en el portal de FedEx o DHL. 🚚</p>}
            {step === 2 && <p className="bot-msg reply">Nuestros modelos son ajustables. El Titanium Grade 5 permite una apertura de hasta 180°. 📐</p>}
            {step === 3 && <p className="bot-msg reply">Nuestros cristales 9H tienen garantía de por vida contra rayaduras accidentales. 💎</p>}
            {step === 4 && <p className="bot-msg reply">Receta recibida. Un optometrista la validará en los próximos 15 minutos. ✅</p>}

            {file && (
              <div className="file-preview">
                <span>📄 {file.name}</span>
                <button onClick={() => setFile(null)}>x</button>
              </div>
            )}
          </div>

          <div className="chat-input-area">
            <input type="file" ref={fileInputRef} onChange={handleFileChange} style={{ display: 'none' }} />
            <button className="attach-btn" onClick={() => fileInputRef.current?.click()}>
              📎
            </button>
            <input type="text" placeholder="Escribe aquí..." />
            <button className="send-btn">➔</button>
          </div>
        </div>
      )}

      <div className="chat-trigger" onClick={toggleChat}>
        <div className="chat-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default Chat;