import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'

export default function Reviews() {
  const [reviews, setReviews] = useState([])
  const [form, setForm] = useState({ name: '', comment: '', rating: 5 })

  //Cargar reseñas guardadas
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('reviews')) || []
    setReviews(saved)
  }, [])

  //Manejar cambios en el formulario
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  //Enviar reseña
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.comment) return
    const newReview = { ...form, id: Date.now() }
    const updated = [newReview, ...reviews]
    setReviews(updated)
    localStorage.setItem('reviews', JSON.stringify(updated))
    setForm({ name: '', comment: '', rating: 5 })
  }

  return (
    <PageTransition>
      <div className="container mt-4">
        <h3 className="mb-3">Reseñas de nuestros clientes</h3>

        {/* Formulario */}
        <motion.form
          onSubmit={handleSubmit}
          className="card p-3 mb-4 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <input
            type="text"
            name="name"
            placeholder="Tu nombre"
            value={form.name}
            onChange={handleChange}
            className="form-control mb-2"
          />
          <textarea
            name="comment"
            placeholder="Escribe tu reseña"
            value={form.comment}
            onChange={handleChange}
            className="form-control mb-2"
          ></textarea>
          <select
            name="rating"
            value={form.rating}
            onChange={handleChange}
            className="form-select mb-2"
          >
            <option value="5">⭐⭐⭐⭐⭐ (5)</option>
            <option value="4">⭐⭐⭐⭐ (4)</option>
            <option value="3">⭐⭐⭐ (3)</option>
            <option value="2">⭐⭐ (2)</option>
            <option value="1">⭐ (1)</option>
          </select>
          <button className="btn btn-dark w-100">Enviar reseña</button>
        </motion.form>

        {/* Lista de reseñas */}
        <div className="row g-3">
          {reviews.length === 0 && (
            <p>No hay reseñas aún. Sé el primero en opinar 🎉</p>
          )}
          {reviews.map((r, i) => (
            <motion.div
              key={r.id}
              className="col-12 col-md-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="card p-3 shadow-sm h-100">
                <h6>{r.name}</h6>
                <p className="text-warning">{'⭐'.repeat(r.rating)}</p>
                <p>{r.comment}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  )
}
