// src/components/ProductCard.jsx
import React from 'react'
import { useCart } from '../context/CartContext'
import { motion } from 'framer-motion'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()   //usamos addToCart en lugar de add
  const { name, price, image, category } = product
  const fmt = new Intl.NumberFormat('es-CL', { style:'currency', currency:'CLP', maximumFractionDigits:0 })

  return (
    <motion.div className='card product-card h-100'
      initial={{opacity:0, scale:.95}}
      animate={{opacity:1, scale:1}}
      whileHover={{scale:1.03}}
      transition={{duration:.25}}
    >
      <img src={image} className='card-img-top' alt={name} />
      <div className='card-body d-flex flex-column'>
        <span className='badge badge-cat align-self-start mb-2'>{category}</span>
        <h6 className='mt-1 mb-2'>{name}</h6>
        <div className='mt-auto d-flex align-items-center justify-content-between'>
          <strong>{fmt.format(price)}</strong>
          <motion.button
            className='btn btn-brand'
            whileTap={{ scale: 0.9 }}
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 0.3 }}
            onClick={() => addToCart(product)}   //ahora usamos addToCart
          >
            Agregar
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

