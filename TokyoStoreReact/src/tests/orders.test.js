// src/tests/cartcontext.test.js
import React from "react";
import { render, screen } from "@testing-library/react";
import Orders from "../pages/Orders.jsx";

//limpiar localStorage antes de cada test
beforeEach(() => {
  localStorage.clear();
});

describe("Orders muestra los pedidos guardados", () => {
  it("muestra mensaje vacío si no hay pedidos", () => {
    render(<Orders />);
    expect(
      screen.getByText("No tienes pedidos aún.")
    ).toBeTruthy();
  });

  it("muestra un pedido guardado en localStorage", () => {
    const fakeOrders = [
      {
        product: "Nintendo Switch OLED",
        quantity: 1,
        status: "Pendiente",
        date: "28/10/2025",
      },
    ];
    localStorage.setItem("orders", JSON.stringify(fakeOrders));

    render(<Orders />);

    //Verifica que se muestre el pedido
    expect(screen.getByText(/Nintendo Switch OLED/i)).toBeTruthy();
    expect(screen.getByText(/Cantidad:/i)).toBeTruthy();
    expect(screen.getByText(/Pendiente/i)).toBeTruthy();
  });
});


