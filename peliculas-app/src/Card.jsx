// useState nos permite que cada tarjeta recuerde su propio estado de "like"
// sin afectar a las demás tarjetas
import { useState } from 'react'

// El componente recibe sus datos como props desde App.jsx
// Desestructuramos directamente: { nombre, imagen, descripcion }
// en lugar de recibir un objeto "props" y escribir props.nombre
function Card({ nombre, imagen, descripcion, onLikeChange }) {

  // useState(false) → el corazón empieza vacío (sin like)
  // meGusta: valor actual | setMeGusta: función para actualizarlo
  // NUNCA modificar meGusta directamente → siempre usar setMeGusta()
  const [meGusta, setMeGusta] = useState(false)

  // Se ejecuta al hacer clic en el botón
  // Invierte el estado actual y notifica al padre (App) del cambio
  const toggleLike = () => {
    const nuevoEstado = !meGusta
    setMeGusta(nuevoEstado)
    if (onLikeChange) onLikeChange(nuevoEstado)
  }

  return (
    <div className="card">

      {/* La prop "imagen" es la URL de la imagen.
          "nombre" se usa como texto alternativo para accesibilidad */}
      <img
        src={imagen}
        alt={nombre}
        className="card-imagen"
      />

      {/* Mostramos las otras dos props */}
      <div className="card-body">
        <h2 className="card-nombre">{nombre}</h2>
        <p className="card-descripcion">{descripcion}</p>
      </div>

      {/* El botón cambia de clase CSS y de ícono según el estado de meGusta.
          Operador ternario: condición ? valor_si_true : valor_si_false */}
      <button
        className={`btn-like ${meGusta ? 'activo' : ''}`}
        onClick={toggleLike}
      >
        {meGusta ? '❤️ Me gusta' : '🤍 Me gusta'}
      </button>

    </div>
  )
}

export default Card
