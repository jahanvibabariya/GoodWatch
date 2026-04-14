import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaTimes } from 'react-icons/fa';
import { getTrendingMovies, getTop250Movies } from '../services/api';
import '../css/TrendingTopPopup.css';

function TrendingTopPopup({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('trending');
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [top250Movies, setTop250Movies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const loadModalData = async () => {
      setLoading(true);
      setError('');

      try {
        const [trending, top250] = await Promise.all([
          getTrendingMovies(),
          getTop250Movies(),
        ]);

        setTrendingMovies(trending || []);
        setTop250Movies(top250 || []);
      } catch (err) {
        setError('Failed to load movies. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    loadModalData();
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleMovieClick = (movieId) => {
    onClose();
    navigate(`/movie/${movieId}`);
  };

  const moviesToShow = activeTab === 'trending' ? trendingMovies : top250Movies;

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-content" onClick={(e) => e.stopPropagation()}>
        <div className="popup-header">
          <h2>Movie Highlights</h2>
          <button className="popup-close-btn" onClick={onClose} aria-label="Close popup">
            <FaTimes />
          </button>
        </div>

        <div className="popup-tabs">
          <button
            className={`popup-tab ${activeTab === 'trending' ? 'active' : ''}`}
            onClick={() => setActiveTab('trending')}
          >
            Top Trending
          </button>
          <button
            className={`popup-tab ${activeTab === 'top250' ? 'active' : ''}`}
            onClick={() => setActiveTab('top250')}
          >
            Top 250
          </button>
        </div>

        {loading && <div className="popup-loading">Loading movie lists...</div>}
        {error && <div className="popup-error">{error}</div>}

        {!loading && !error && (
          <div className="popup-movies-grid">
            {moviesToShow.map((movie, index) => (
              <button
                key={`${movie.id}-${index}`}
                className="popup-movie-card"
                onClick={() => handleMovieClick(movie.id)}
              >
                <img
                  src={`https://image.tmdb.org/t/p/w342${movie.poster_path}`}
                  alt={movie.title}
                />
                <div className="popup-movie-info">
                  <span className="popup-rank">#{index + 1}</span>
                  <h4>{movie.title}</h4>
                  <p>{movie.release_date?.split('-')[0] || 'N/A'} | {movie.vote_average?.toFixed(1)}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default TrendingTopPopup;
