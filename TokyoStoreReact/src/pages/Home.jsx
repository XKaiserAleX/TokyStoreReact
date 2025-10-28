// src/pages/Home.jsx
import React, { useMemo, useState } from 'react'
import data from '../data/products.json'
import ProductCard from '../components/ProductCard'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PageTransition from '../components/PageTransition'
import { useTheme } from '../context/ThemeContext'   //Importar el hook

export default function Home() {
  const [query, setQuery] = useState("")
  const { dark } = useTheme()   //Usar el tema

  //Combinar productos fijos del JSON + los creados por el admin en localStorage
  const products = useMemo(() => {
    let ls = []
    try { ls = JSON.parse(localStorage.getItem('products')) || [] } catch {}
    return [...data, ...ls]
  }, [])

  //Filtrar productos según búsqueda
  const filtered = useMemo(() => {
    if (!query.trim()) return products
    return products.filter(p =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
    )
  }, [query, products])

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <PageTransition>
      <div className="container">

        {/* Hero */}
        <motion.div
          className={`hero mb-4 p-5 rounded shadow ${dark ? "text-white" : "text-dark"}`}
          style={{
            backgroundImage: "url('/assets/img/hero-banner.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            minHeight: "300px",
          }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          whileInView={{ scale: [1.05, 1] }}
          viewport={{ once: true }}
        >
          <h1 className="mb-2 fw-bold">Bienvenido a TokyoStore</h1>
          <p className={dark ? "text-light" : "text-muted"}>
            Consolas, periféricos y gadgets al mejor precio.
          </p>
        </motion.div>

        {/* Buscador */}
        <div className="mb-4">
          <input
            type="text"
            className="form-control"
            placeholder="Buscar producto o categoría..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {/* Grid de productos */}
        <motion.div
          className="row g-3"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {filtered.length > 0 ? (
            filtered.map((p) => (
              <motion.div
                key={p.code}
                className="col-12 col-sm-6 col-md-4 col-lg-3"
                variants={item}
                whileHover={{ scale: 1.05, y: -5 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                initial={{ opacity: 0, y: 30 }}
                transition={{ duration: 0.5 }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))
          ) : (
            <p className="text-muted">⚠️ No se encontraron resultados</p>
          )}
        </motion.div>

        {/* Botones */}
        <motion.div
          className="mt-4 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <Link to="/login" className="btn btn-dark me-2">Ir a Login</Link>
          <Link to="/cart" className="btn btn-outline-danger">Ver Carrito</Link>
        </motion.div>

      </div>
    </PageTransition>
  )
}



