// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import PageTransition from "../components/PageTransition";

export default function Login() {
  const { login } = useAuth(); //usamos login del contexto
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const userFound = users.find(
      (u) => u.username === form.username && u.password === form.password
    );

    if (!userFound) {
      setError("Usuario o contraseña incorrectos");
      return;
    }

    //Guardar usuario actual en el contexto
    login(userFound);

    //Redirigir al perfil
    navigate("/profile");
  };

  return (
    <PageTransition>
      <motion.div
        className="container mt-5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="mb-3 text-center">🔐 Iniciar Sesión</h3>
        {error && <p className="text-danger text-center">{error}</p>}

        <form
          onSubmit={handleSubmit}
          className="col-md-6 mx-auto bg-light p-4 rounded shadow-sm"
        >
          <div className="mb-3">
            <input
              type="text"
              name="username"
              placeholder="Nombre de usuario"
              className="form-control"
              value={form.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="password"
              name="password"
              placeholder="Contraseña"
              className="form-control"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <button className="btn btn-primary w-100">Ingresar</button>
        </form>
      </motion.div>
    </PageTransition>
  );
}

