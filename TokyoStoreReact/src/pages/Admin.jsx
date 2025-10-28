import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'

const Admin = () => {
  const { user } = useAuth()
  const [products, setProducts] = useState(() => {
    try { return JSON.parse(localStorage.getItem('products')) || [] } catch { return [] }
  })
  const [form, setForm] = useState({ name: '', price: '', category: '', image: '' })

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleAdd = e => {
    e.preventDefault()
    const newProduct = {
      code: 'P' + (products.length + 100),
      ...form,
      price: Number(form.price)
    }
    const updated = [...products, newProduct]
    setProducts(updated)
    localStorage.setItem('products', JSON.stringify(updated))
    setForm({ name: '', price: '', category: '', image: '' })
  }

  //Eliminar producto
  const handleDelete = (code) => {
    const updated = products.filter(p => p.code !== code)
    setProducts(updated)
    localStorage.setItem('products', JSON.stringify(updated))
  }

  if (user?.role !== 'admin') return <p className='text-danger'>No autorizado</p>

  return (
    <PageTransition>
      <motion.div className='container mt-4'
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: .4 }}
      >
        <h3 className='mb-3'>Panel de Administración</h3>

        {/* Formulario para agregar productos */}
        <form onSubmit={handleAdd} className='row g-2 mb-3'>
          <div className='col-md-3'>
            <input
              name='name'
              className='form-control'
              placeholder='Nombre'
              value={form.name}
              onChange={handleChange}
            />
          </div>
          <div className='col-md-2'>
            <input
              name='price'
              type='number'
              className='form-control'
              placeholder='Precio'
              value={form.price}
              onChange={handleChange}
            />
          </div>
          <div className='col-md-3'>
            <input
              name='category'
              className='form-control'
              placeholder='Categoría'
              value={form.category}
              onChange={handleChange}
            />
          </div>

          {/* Subir imagen */}
          <div className='col-md-3'>
            <input
              type='file'
              accept='image/*'
              className='form-control'
              onChange={(e) => {
                const file = e.target.files[0]
                if (file) {
                  const reader = new FileReader()
                  reader.onloadend = () => {
                    setForm({ ...form, image: reader.result })
                  }
                  reader.readAsDataURL(file)
                }
              }}
            />
            {/* Preview de la imagen */}
            {form.image && (
              <div className="mt-2 text-center">
                <img
                  src={form.image}
                  alt="preview"
                  style={{ maxHeight: '100px', objectFit: 'cover' }}
                  className="rounded shadow-sm"
                />
              </div>
            )}
          </div>

          <div className='col-md-1 d-grid'>
            <button className='btn btn-success'>Agregar</button>
          </div>
        </form>

        {/* Lista de productos */}
        <div className='row g-3'>
          {products.map((p, i) => (
            <motion.div
              key={p.code}
              className='col-12 col-md-6 col-lg-4'
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className='card h-100 shadow-sm'>
                {p.image && (
                  <img
                    src={p.image}
                    className='card-img-top'
                    style={{ height: 160, objectFit: 'cover' }}
                    alt={p.name}
                  />
                )}
                <div className='card-body'>
                  <span className='badge badge-cat mb-2'>{p.category}</span>
                  <h6>{p.name}</h6>
                  <small className='text-muted'>${p.price}</small>
                </div>
                {/* Botón eliminar */}
                <div className="card-footer text-center">
                  <button
                    onClick={() => handleDelete(p.code)}
                    className="btn btn-sm btn-outline-danger"
                  >
                    🗑️ Eliminar
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </PageTransition>
  )
}

export default Admin


