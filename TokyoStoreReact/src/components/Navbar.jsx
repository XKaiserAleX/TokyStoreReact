import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { motion } from 'framer-motion'

export default function Navbar() {
  const { count } = useCart()
  const { user, logout } = useAuth()
  const { dark, toggleTheme } = useTheme()

  return (
    <motion.nav
      className={`navbar navbar-expand-lg mb-3 ${dark ? 'bg-dark navbar-dark' : 'bg-light navbar-light'}`}
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: .4 }}
    >
      <div className="container">
        <Link className="navbar-brand brand" to="/">TokyoStore</Link>

        <div className="d-flex gap-2 ms-auto">
          {/* Botón de modo oscuro/claro */}
          <button onClick={toggleTheme} className="btn btn-tokyo">
            {dark ? '☀️ Claro' : '🌙 Oscuro'}
          </button>

          {/* Link a reseñas */}
          <Link to="/reviews" className="btn btn-tokyo">Reseñas</Link>

          {/* Si no hay sesión → Registro + Login */}
          {!user && (
            <>
              <Link to="/register" className="btn btn-tokyo">Registro</Link>
              <Link to="/login" className="btn btn-tokyo">Login</Link>
            </>
          )}

          {/* Si hay sesión → Perfil, Pedidos, Salir */}
          {user && (
            <>
              <Link to="/profile" className="btn btn-tokyo">Mi Perfil</Link>
              <Link to="/orders" className="btn btn-tokyo">Mis Pedidos</Link>
              <button className="btn btn-tokyo" onClick={logout}>Salir</button>
            </>
          )}

          {/* Solo admin → Panel Admin */}
          {user?.role === 'admin' && (
            <Link to="/admin" className="btn btn-tokyo">Panel Admin</Link>
          )}

          {/* Carrito */}
          <Link to="/cart" className="btn btn-tokyo">
            Carrito <span className="badge bg-light text-dark ms-1">{count}</span>
          </Link>
        </div>
      </div>
    </motion.nav>
  )
}


