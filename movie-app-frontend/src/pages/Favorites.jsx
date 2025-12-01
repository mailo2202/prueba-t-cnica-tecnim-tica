import { useState, useEffect } from 'react'
import api from '../services/api'
import './Favorites.css'

function Favorites() {
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadFavorites()
  }, [])

  const loadFavorites = async () => {
    try {
      setLoading(true)
      const response = await api.get('/favorites')
      setFavorites(response.data)
      setError('')
    } catch (err) {
      setError(err.response?.data?.message || 'Error al cargar favoritos')
    } finally {
      setLoading(false)
    }
  }

  const removeFavorite = async (imdbId) => {
    try {
      await api.delete(`/favorites/${imdbId}`)
      setFavorites(favorites.filter(fav => fav.imdbId !== imdbId))
    } catch (err) {
      setError(err.response?.data?.message || 'Error al eliminar favorito')
    }
  }

  if (loading) {
    return (
      <div className="favorites-page">
        <div className="loading">Cargando favoritos...</div>
      </div>
    )
  }

  return (
    <div className="favorites-page">
      <h2>Mis Películas Favoritas</h2>
      {error && <div className="error-message">{error}</div>}

      {favorites.length === 0 ? (
        <div className="no-favorites">
          <p>No tienes películas favoritas aún.</p>
          <p>Busca películas y agrégalas a tus favoritos para verlas aquí.</p>
        </div>
      ) : (
        <div className="favorites-grid">
          {favorites.map((movie) => (
            <div key={movie.id} className="favorite-card">
              <div className="movie-poster">
                {movie.poster && movie.poster !== 'N/A' ? (
                  <img src={movie.poster} alt={movie.title} />
                ) : (
                  <div className="no-poster">Sin imagen</div>
                )}
              </div>
              <div className="movie-info">
                <h3>{movie.title}</h3>
                <p className="movie-year">{movie.year}</p>
                <button
                  onClick={() => removeFavorite(movie.imdbId)}
                  className="remove-btn"
                >
                  ❌ Eliminar de Favoritos
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Favorites

