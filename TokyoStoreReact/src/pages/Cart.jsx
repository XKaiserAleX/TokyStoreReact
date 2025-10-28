// src/pages/Cart.jsx
import React from "react";
import { useCart } from "../context/CartContext";
import PageTransition from "../components/PageTransition";
import { motion } from "framer-motion";

export default function Cart() {
  const { cart = [], removeFromCart, clearCart } = useCart();

  const handleCheckout = () => {
    if (!cart || cart.length === 0) {
      alert("Tu carrito está vacío");
      return;
    }

    // Crear pedido
    const newOrder = {
      product: cart.map((item) => item.name).join(", "),
      quantity: cart.length,
      status: "Pendiente",
      date: new Date().toLocaleDateString(),
    };

    // Guardar en localStorage
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    localStorage.setItem("orders", JSON.stringify([...orders, newOrder]));

    // Vaciar carrito
    clearCart();

    alert("✅ Pedido generado correctamente. Lo puedes ver en 'Mis Pedidos'");
  };

  return (
    <PageTransition>
      <motion.div
        className="container mt-5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="mb-3">🛒 Carrito de Compras</h3>

        {!cart || cart.length === 0 ? (
          <p className="text-muted">Tu carrito está vacío</p>
        ) : (
          <div className="list-group mb-3">
            {cart.map((item, index) => (
              <div
                key={index}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <span>{item.name} - ${item.price}</span>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => removeFromCart(item.code)}
                >
                  ❌ Eliminar
                </button>
              </div>
            ))}
          </div>
        )}

        {cart && cart.length > 0 && (
          <div className="d-flex gap-2">
            <button className="btn btn-warning" onClick={clearCart}>
              Vaciar Carrito
            </button>
            <button className="btn btn-success" onClick={handleCheckout}>
              Finalizar Pedido
            </button>
          </div>
        )}
      </motion.div>
    </PageTransition>
  );
}



