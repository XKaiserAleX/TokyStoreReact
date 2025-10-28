// src/context/ThemeContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export const ThemeProvider = ({ children }) => {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    // Limpiar primero
    document.body.classList.remove('dark-mode', 'light-mode')

    if (dark) {
      document.body.classList.add('dark-mode')   //ctiva los estilos gamer oscuros
    } else {
      document.body.classList.add('light-mode')  //activa los estilos gamer claros
    }
  }, [dark])

  const toggleTheme = () => setDark(!dark)

  return (
    <ThemeContext.Provider value={{ dark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)

