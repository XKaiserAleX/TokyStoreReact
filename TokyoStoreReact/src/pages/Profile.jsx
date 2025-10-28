// src/pages/Profile.jsx
import React from "react";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import PageTransition from "../components/PageTransition";

export default function Profile() {
  const { user } = useAuth();

  if (!user) {
    return (
      <PageTransition>
        <div className="container mt-5 text-center">
          <h4 className="text-danger">⚠️ No has iniciado sesión</h4>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <motion.div
        className="container mt-5 col-md-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="card shadow-lg border-0">
          <div className="card-header bg-dark text-white text-center py-3">
            <h3 className="mb-0">👤 Perfil de Usuario</h3>
          </div>
          <div className="card-body">
            <p><strong>Usuario:</strong> {user.username}</p>
            <p><strong>RUT:</strong> {user.rut}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Nacimiento:</strong> {user.birthdate}</p>
            <p>
              <strong>Rol:</strong>{" "}
              <span className={user.role === "admin" ? "text-danger fw-bold" : "text-success fw-bold"}>
                {user.role === "admin" ? "Administrador" : "Cliente"}
              </span>
            </p>
          </div>
        </div>
      </motion.div>
    </PageTransition>
  );
}


