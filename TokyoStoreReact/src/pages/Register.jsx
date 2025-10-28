import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import PageTransition from "../components/PageTransition";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    password: "",
    rut: "",
    email: "",
    birthdate: "",
    role: "user",
  });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    //Validaciones básicas
    if (!form.username || !form.password || !form.rut || !form.email || !form.birthdate) {
      setError("Todos los campos son obligatorios");
      return;
    }

    //Validación simple de correo
    if (!/\S+@\S+\.\S+/.test(form.email)) {
      setError("Correo electrónico no válido");
      return;
    }

    //Obtener usuarios actuales
    const users = JSON.parse(localStorage.getItem("users")) || [];

    //Verificar si ya existe
    if (users.find((u) => u.username === form.username)) {
      setError("El nombre de usuario ya está registrado");
      return;
    }

    //Crear usuario completo
    const newUser = {
      username: form.username,
      password: form.password,
      rut: form.rut,
      email: form.email,
      birthdate: form.birthdate,
      role: form.role || "user",
    };

    //Guardar usuario nuevo
    const newUsers = [...users, newUser];
    localStorage.setItem("users", JSON.stringify(newUsers));

    //Redirigir al login
    navigate("/login");
  };

  return (
    <PageTransition>
      <motion.div
        className="container mt-5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="mb-3">Registro de Usuario</h3>
        {error && <p className="text-danger">{error}</p>}
        
        <form onSubmit={handleSubmit} className="col-md-6 mx-auto bg-light p-4 rounded shadow-sm">
          
          <div className="mb-3">
            <input
              type="text"
              name="username"
              placeholder="Nombre de usuario"
              className="form-control"
              value={form.username}
              onChange={handleChange}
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
            />
          </div>

          <div className="mb-3">
            <input
              type="text"
              name="rut"
              placeholder="RUT (ej: 12.345.678-9)"
              className="form-control"
              value={form.rut}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <input
              type="email"
              name="email"
              placeholder="Correo electrónico"
              className="form-control"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Fecha de nacimiento</label>
            <input
              type="date"
              name="birthdate"
              className="form-control"
              value={form.birthdate}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <select
              name="role"
              className="form-select"
              value={form.role}
              onChange={handleChange}
            >
              <option value="user">Usuario</option>
              <option value="admin">Administrador</option>
            </select>
          </div>

          <button className="btn btn-success w-100">Registrarse</button>
        </form>
      </motion.div>
    </PageTransition>
  );
}


