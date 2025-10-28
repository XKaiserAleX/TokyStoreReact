// src/components/ChatBot.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import Lottie from "lottie-react";
import robotAnim from "../assets/lotties/Robot.json";

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "👋 Hola, soy el asistente de TokyoStore. ¿En qué puedo ayudarte?" }
  ]);
  const [input, setInput] = useState("");

  const faqs = [
    { q: "¿Cuánto tarda el envío?", a: "⏱️ El envío demora entre 30 min y 4 horas, dependiendo del producto." },
    { q: "¿Cómo pagar?", a: "💳 Puedes pagar con WebPay, RedCompra y tarjetas de crédito/débito." },
    { q: "¿Tienen garantía?", a: "✅ Sí, todos nuestros productos tienen garantía de 3 meses." },
    { q: "¿Cómo contacto soporte?", a: "📩 Escríbenos en la sección de Soporte o a soporte@tokyostore.com." }
  ];

  const handleSend = () => {
    if (!input.trim()) return;
    const userMessage = { from: "user", text: input };
    setMessages([...messages, userMessage]);

    const found = faqs.find(f => input.toLowerCase().includes(f.q.toLowerCase()));
    const botMessage = found
      ? { from: "bot", text: found.a }
      : { from: "bot", text: "🤔 No encontré esa info, pero pronto te responderá un agente." };

    setTimeout(() => {
      setMessages(prev => [...prev, botMessage]);
    }, 600);

    setInput("");
  };

  return (
    <div className="chatbot-container">
      {/* Boton flotante con animacion */}
      <motion.button
        className="chatbot-toggle"
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <Lottie
          animationData={robotAnim}
          loop
          autoplay
          style={{ width: 70, height: 70 }}
        />
      </motion.button>

      {/* Ventana del chatbot */}
      {open && (
        <motion.div
          className="chatbot-window"
          initial={{ x: 300 }}
          animate={{ x: 0 }}
          exit={{ x: 300 }}
          transition={{ duration: 0.4 }}
        >
          <div className="chatbot-header">TokyoStore Bot 🤖</div>
          <div className="chatbot-messages">
            {messages.map((m, i) => (
              <div key={i} className={`msg ${m.from}`}>
                {m.text}
              </div>
            ))}
          </div>
          <div className="chatbot-input">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe tu pregunta..."
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button onClick={handleSend}>➤</button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

