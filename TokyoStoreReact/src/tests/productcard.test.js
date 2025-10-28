// src/tests/productcard.test.js
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { CartProvider, useCart } from "../context/CartContext.jsx";
import { ThemeProvider } from "../context/ThemeContext.jsx";
import ProductCard from "../components/ProductCard.jsx";

//Producto de prueba desde products.json
const product = {
  code: "P004",
  name: "Teclado Mecánico RGB",
  price: 39990,
  category: "Periféricos",
  image: "/assets/img/keyboard.jpeg"
};

//Componente auxiliar para mostrar el contador del carrito
function CartCounter() {
  const { count } = useCart();
  return <span data-testid="cart-count">{count}</span>;
}

describe("ProductCard", () => {
  it("añade un producto al carrito cuando se hace click en Agregar", () => {
    render(
      <ThemeProvider>
        <CartProvider>
          <CartCounter />
          <ProductCard product={product} />
        </CartProvider>
      </ThemeProvider>
    );

    //Verificamos que el contador arranca en 0
    expect(screen.getByTestId("cart-count").textContent).toBe("0");

    //Hacer click en el botón "Agregar"
    const button = screen.getByText("Agregar");
    fireEvent.click(button);

    //Ahora el contador debería aumentar a 1
    expect(screen.getByTestId("cart-count").textContent).toBe("1");

    //Y debería mostrar el nombre del producto
    expect(screen.getByText("Teclado Mecánico RGB")).toBeTruthy();
  });
});



