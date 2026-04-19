import { useState } from 'react'
import Card from './Card'
import './App.css'

const datos = [
  {
    id: 1,
    nombre: 'El Padrino',
    imagen: 'https://upload.wikimedia.org/wikipedia/en/1/1c/Godfather_ver1.jpg',
    descripcion: 'La saga de la familia Corleone y el crimen organizado en Nueva York.'
  },
  {
    id: 2,
    nombre: 'Pulp Fiction',
    imagen: 'https://upload.wikimedia.org/wikipedia/en/3/3b/Pulp_fiction_reconstituted.jpg',
    descripcion: 'Historias entrelazadas del crimen en Los Ángeles narradas de forma no lineal.'
  },
  {
    id: 3,
    nombre: 'Interstellar',
    imagen: 'https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg',
    descripcion: 'Astronautas viajan por un agujero de gusano en busca de un nuevo hogar para la humanidad.'
  },
  {
    id: 4,
    nombre: 'El Club de la Pelea',
    imagen: 'https://upload.wikimedia.org/wikipedia/en/f/fc/Fight_Club_poster.jpg',
    descripcion: 'Un hombre insomne y un vendedor de jabón forman un club de peleas clandestino.'
  },
  {
    id: 5,
    nombre: 'Forrest Gump',
    imagen: 'https://upload.wikimedia.org/wikipedia/en/6/67/Forrest_Gump_poster.jpg',
    descripcion: 'La historia de un hombre sencillo que vive momentos clave de la historia de EE.UU.'
  },
  {
    id: 6,
    nombre: 'Matrix',
    imagen: 'https://upload.wikimedia.org/wikipedia/en/c/c1/The_Matrix_Poster.jpg',
    descripcion: 'Un programador descubre que la realidad es una simulación controlada por máquinas.'
  }
]

function App() {
  const [totalLikes, setTotalLikes] = useState(0)
  const [busqueda, setBusqueda] = useState('')

  const handleLikeChange = (liked) => {
    setTotalLikes(prev => liked ? prev + 1 : prev - 1)
  }

  const peliculasFiltradas = datos.filter(pelicula =>
    pelicula.nombre.toLowerCase().includes(busqueda.toLowerCase())
  )

  return (
    <>
      <header className="app-header">
        <h1 className="titulo-app">🎬 Mis Películas Favoritas</h1>
        <p className="contador-likes">
          {totalLikes === 0
            ? 'Aún no has dado ningún like'
            : `❤️ ${totalLikes} ${totalLikes === 1 ? 'película con like' : 'películas con like'}`}
        </p>
        <input
          type="text"
          className="buscador"
          placeholder="🔍 Buscar película..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </header>

      {peliculasFiltradas.length === 0 && (
        <p className="sin-resultados">No se encontraron películas con ese nombre.</p>
      )}

      <main className="contenedor-cards">
        {peliculasFiltradas.map((pelicula) => (
          <Card
            key={pelicula.id}
            nombre={pelicula.nombre}
            imagen={pelicula.imagen}
            descripcion={pelicula.descripcion}
            onLikeChange={handleLikeChange}
          />
        ))}
      </main>
    </>
  )
}

export default App
