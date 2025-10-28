import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Login from './pages/Login'
import Admin from './pages/Admin'
import Reviews from './pages/Reviews'
import Profile from './pages/Profile'
import Orders from "./pages/Orders"
import Register from './pages/Register'
import PrivateRoute from './components/PrivateRoute'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { ThemeProvider } from './context/ThemeContext'

//Importa el ChatBot
import ChatBot from './components/ChatBot'

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <div className="d-flex flex-column min-vh-100">
            {/* Navbar siempre arriba */}
            <Navbar />

            {/* Contenido central que crece */}
            <div className="flex-grow-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/reviews" element={<Reviews />} />
                <Route
                  path="/admin"
                  element={
                    <PrivateRoute role="admin">
                      <Admin />
                    </PrivateRoute>
                  }
                />
              </Routes>
            </div>

            {/* Footer siempre abajo */}
            <Footer />

            {/* ChatBot siempre visible en la esquina inferior derecha */}
            <ChatBot />
          </div>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}





