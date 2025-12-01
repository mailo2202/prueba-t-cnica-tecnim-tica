import { useState } from 'react'
import api from '../services/api'
import './MovieSearch.css'

function MovieSearch() {
  const [searchTerm, setSearchTerm] = useState('')
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [favorites, setFavorites] = useState(new Set())

  const searchMovies = async () => {
    if (!searchTerm.trim()) {
      setError('Por favor ingresa un título de película')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await api.get(`/movies/search?title=${encodeURIComponent(searchTerm)}`)
      
      if (response.data.response && response.data.movies) {
        setMovies(response.data.movies)
        
        // Check which movies are favorites
        const favoriteChecks = response.data.movies.map(movie =>
          api.get(`/favorites/check/${movie.imdbID}`)
        )
        const results = await Promise.all(favoriteChecks)
        const favoriteSet = new Set()
        results.forEach((result, index) => {
          if (result.data.isFavorite) {
            favoriteSet.add(response.data.movies[index].imdbID)
          }
        })
        setFavorites(favoriteSet)
      } else {
        setError(response.data.error || 'No se encontraron películas')
        setMovies([])
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error al buscar películas')
      setMovies([])
    } finally {
      setLoading(false)
    }
  }

  const toggleFavorite = async (movie) => {
    const isFavorite = favorites.has(movie.imdbID)

    try {
      if (isFavorite) {
        await api.delete(`/favorites/${movie.imdbID}`)
        setFavorites(prev => {
          const newSet = new Set(prev)
          newSet.delete(movie.imdbID)
          return newSet
        })
      } else {
        await api.post('/favorites', movie)
        setFavorites(prev => new Set([...prev, movie.imdbID]))
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error al actualizar favoritos')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      searchMovies()
    }
  }

  return (
    <div className="movie-search">
      <div className="search-container">
        <h2>Buscar Películas</h2>
        <div className="search-box">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Busca una película por título..."
            className="search-input"
          />
          <button onClick={searchMovies} className="search-btn" disabled={loading}>
            {loading ? 'Buscando...' : 'Buscar'}
          </button>
        </div>
        {error && <div className="error-message">{error}</div>}
      </div>

      {movies.length > 0 && (
        <div className="movies-grid">
          {movies.map((movie) => (
            <div key={movie.imdbID} className="movie-card">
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
                  onClick={() => toggleFavorite(movie)}
                  className={`favorite-btn ${favorites.has(movie.imdbID) ? 'active' : ''}`}
                >
                  {favorites.has(movie.imdbID) ? '❤️ Eliminar de Favoritos' : '🤍 Agregar a Favoritos'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && movies.length === 0 && searchTerm && !error && (
        <div className="no-results">
          <p>No se encontraron resultados. Intenta con otro término de búsqueda.</p>
        </div>
      )}
    </div>
  )
}

export default MovieSearch

