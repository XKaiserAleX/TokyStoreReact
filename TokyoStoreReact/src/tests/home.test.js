// src/tests/home.test.js
import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import Home from "../pages/Home.jsx";
import { CartProvider } from "../context/CartContext.jsx";
import { ThemeProvider } from "../context/ThemeContext.jsx";
import { AuthProvider } from "../context/AuthContext.jsx";

describe("Home", () => {
  it("muestra el botón para ir al carrito", () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <CartProvider>
            <ThemeProvider>
              <Home />
            </ThemeProvider>
          </CartProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    const botonCarrito = screen.getByRole("link", { name: /ver carrito/i });

    expect(botonCarrito).not.toBeNull();
    expect(botonCarrito.textContent).toContain("Ver Carrito");
  });
});


