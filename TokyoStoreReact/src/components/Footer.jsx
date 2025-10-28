// src/components/Footer.jsx
import React from 'react'
import { motion } from 'framer-motion'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <motion.footer
      className="footer-custom text-light py-5 mt-5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="container">
        <div className="row text-center text-md-start">
          
          {/* Columna 1 */}
          <div className="col-md-4 mb-4">
            <h4 className="fw-bold text-danger">TokyoStore</h4>
            <p className="small">
              Consolas, periféricos y gadgets al mejor precio.  
              Tu tienda gamer de confianza 🎮
            </p>
          </div>

          {/* Columna 2 */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Nosotros</h5>
            <ul className="list-unstyled small">
              <li><a href="/reviews" className="footer-link">Reseñas</a></li>
              <li><a href="#" className="footer-link">Términos y Condiciones</a></li>
              <li><a href="#" className="footer-link">Preguntas Frecuentes</a></li>
              <li><a href="#" className="footer-link">Soporte</a></li>
            </ul>
          </div>

          {/* Columna 3 */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Atención y Envíos</h5>
            <p className="small">📦 Envíos entre 12:00 y 21:00 hrs.</p>
            <p className="small">⏳ Entrega estimada: 30 min a 4 horas.</p>
          </div>
        </div>

        <hr className="border-light" />

        {/* Parte inferior */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
          <p className="small mb-2 mb-md-0">
            © {year} <strong>TokyoStore</strong> — Hecho con React ⚛️
          </p>

          <div className="d-flex gap-3">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="footer-link">🌐 Facebook</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="footer-link">📸 Instagram</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="footer-link">🐦 Twitter</a>
          </div>
        </div>
      </div>
    </motion.footer>
  )
}


