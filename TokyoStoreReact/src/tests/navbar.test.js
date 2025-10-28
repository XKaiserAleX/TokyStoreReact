// src/tests/navbar.test.js
import React from "react"
import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import { AuthProvider } from "../context/AuthContext.jsx"
import { CartProvider } from "../context/CartContext.jsx"
import { ThemeProvider } from "../context/ThemeContext.jsx"
import Navbar from "../components/Navbar.jsx"

describe("Navbar", () => {
  it("muestra el botón de Reseñas", () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <CartProvider>
            <ThemeProvider>
              <Navbar />
            </ThemeProvider>
          </CartProvider>
        </AuthProvider>
      </MemoryRouter>
    )
    expect(screen.getByText(/Reseñas/i)).toBeTruthy()
  })
})

