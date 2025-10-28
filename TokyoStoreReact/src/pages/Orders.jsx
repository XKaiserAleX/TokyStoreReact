// src/pages/Orders.jsx
import React, { useEffect, useState } from "react";
import PageTransition from "../components/PageTransition";
import { motion } from "framer-motion";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(savedOrders);
  }, []);

  return (
    <PageTransition>
      <motion.div
        className="container mt-5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="mb-4 text-center">📦 Mis Pedidos</h3>

        {orders.length === 0 ? (
          <p className="text-center text-muted">No tienes pedidos aún.</p>
        ) : (
          <div className="row g-3">
            {orders.map((order, index) => (
              <div key={index} className="col-12 col-md-6 col-lg-4">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <h5 className="card-title">Pedido #{index + 1}</h5>
                    <p><strong>Producto:</strong> {order.product}</p>
                    <p><strong>Cantidad:</strong> {order.quantity}</p>
                    <p>
                      <strong>Estado:</strong>{" "}
                      <span className="badge bg-info ms-2">{order.status}</span>
                    </p>
                    <small className="text-muted">Fecha: {order.date}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </PageTransition>
  );
}

