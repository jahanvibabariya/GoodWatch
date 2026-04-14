import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useMovieContext } from '../contexts/MovieContext';
import {
  getMovieDetails,
  getMovieRating,
  rateMovie,
  getMovieReviews,
  createReview,
} from '../services/api';
import StarRating from '../components/StarRating';
import ReviewList from '../components/ReviewList';
import ReviewForm from '../components/ReviewForm';
import { FaHeart, FaPlus, FaCheck } from 'react-icons/fa';
import '../css/MovieDetails.css';

function MovieDetails() {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const {
    isFavorites,
    addToFavorites,
    removeFromFavorites,
    isInWatchlist,
    addToWatchlist,
    removeFromWatchlist,
  } = useMovieContext();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userRating, setUserRating] = useState(0);
  const [averageRating, setAverageRating] = useState(0);
  const [reviews, setReviews] = useState([]);
  const [showReviewForm, setShowReviewForm] = useState(false);

  useEffect(() => {
    loadMovieData();
  }, [id]);

  const loadMovieData = async () => {
    try {
      setLoading(true);
      const movieData = await getMovieDetails(id);
      setMovie(movieData);

      // Load user rating if authenticated
      if (isAuthenticated()) {
        const ratingData = await getMovieRating(id);
        if (ratingData) {
          setUserRating(ratingData.userRating || 0);
          setAverageRating(ratingData.averageRating || 0);
        }
      }

      // Load reviews
      const reviewsData = await getMovieReviews(id);
      setReviews(reviewsData || []);
    } catch (err) {
      setError('Failed to load movie details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRate = async (rating) => {
    if (!isAuthenticated()) {
      navigate('/login');
      return;
    }

    try {
      await rateMovie(id, rating);
      setUserRating(rating);
      // Reload rating data to get updated average
      const ratingData = await getMovieRating(id);
      if (ratingData) {
        setAverageRating(ratingData.averageRating || 0);
      }
    } catch (err) {
      console.error('Failed to rate movie:', err);
    }
  };

  const handleToggleFavorite = () => {
    if (!isAuthenticated()) {
      navigate('/login');
      return;
    }

    if (isFavorites(movie.id)) {
      removeFromFavorites(movie.id);
    } else {
      addToFavorites(movie);
    }
  };

  const handleToggleWatchlist = () => {
    if (!isAuthenticated()) {
      navigate('/login');
      return;
    }

    if (isInWatchlist(movie.id)) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  const handleReviewSubmit = async (reviewData) => {
    try {
      await createReview({ ...reviewData, movieId: id });
      setShowReviewForm(false);
      // Reload reviews
      const reviewsData = await getMovieReviews(id);
      setReviews(reviewsData || []);
    } catch (err) {
      console.error('Failed to submit review:', err);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error-message">{error}</div>;
  if (!movie) return <div className="error-message">Movie not found</div>;

  const isFav = isFavorites(movie.id);
  const inWatchlist = isInWatchlist(movie.id);

  return (
    <div className="movie-details">
      <div
        className="movie-backdrop"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
        }}
      >
        <div className="backdrop-overlay"></div>
      </div>

      <div className="movie-content">
        <div className="movie-poster-section">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="movie-poster-large"
          />
        </div>

        <div className="movie-info-section">
          <h1 className="movie-title">{movie.title}</h1>
          <p className="movie-tagline">{movie.tagline}</p>

          <div className="movie-meta">
            <span className="meta-item">{movie.release_date?.split('-')[0]}</span>
            <span className="meta-item">{movie.runtime} min</span>
            <span className="meta-item">
              {movie.genres?.map((g) => g.name).join(', ')}
            </span>
          </div>

          <div className="rating-section">
            <div className="rating-item">
              <span className="rating-label">TMDB Rating:</span>
              <StarRating rating={movie.vote_average / 2} readOnly size={20} />
              <span className="rating-value">{movie.vote_average.toFixed(1)}/10</span>
            </div>
            {isAuthenticated() && (
              <div className="rating-item">
                <span className="rating-label">Your Rating:</span>
                <StarRating rating={userRating} onRate={handleRate} size={24} />
              </div>
            )}
          </div>

          <div className="action-buttons">
            <button
              onClick={handleToggleFavorite}
              className={`action-btn ${isFav ? 'active' : ''}`}
            >
              <FaHeart /> {isFav ? 'Remove from Favorites' : 'Add to Favorites'}
            </button>
            <button
              onClick={handleToggleWatchlist}
              className={`action-btn ${inWatchlist ? 'active' : ''}`}
            >
              {inWatchlist ? <FaCheck /> : <FaPlus />}{' '}
              {inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
            </button>
          </div>

          <div className="movie-overview">
            <h2>Overview</h2>
            <p>{movie.overview}</p>
          </div>

          <div className="movie-details-grid">
            <div className="detail-item">
              <strong>Original Language:</strong>
              <span>{movie.original_language?.toUpperCase()}</span>
            </div>
            <div className="detail-item">
              <strong>Budget:</strong>
              <span>
                {movie.budget ? `$${movie.budget.toLocaleString()}` : 'N/A'}
              </span>
            </div>
            <div className="detail-item">
              <strong>Revenue:</strong>
              <span>
                {movie.revenue ? `$${movie.revenue.toLocaleString()}` : 'N/A'}
              </span>
            </div>
            <div className="detail-item">
              <strong>Status:</strong>
              <span>{movie.status}</span>
            </div>
          </div>

          {movie.credits?.cast && movie.credits.cast.length > 0 && (
            <div className="cast-section">
              <h2>Cast</h2>
              <div className="cast-grid">
                {movie.credits.cast.slice(0, 6).map((actor) => (
                  <div key={actor.id} className="cast-item">
                    {actor.profile_path ? (
                      <img
                        src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`}
                        alt={actor.name}
                      />
                    ) : (
                      <div className="no-image">No Image</div>
                    )}
                    <div className="cast-info">
                      <p className="actor-name">{actor.name}</p>
                      <p className="character-name">{actor.character}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {movie['watch/providers']?.results?.US && (
            <div className="streaming-section">
              <h2>Where to Watch</h2>
              <div className="streaming-providers">
                {movie['watch/providers'].results.US.flatrate?.map((provider) => (
                  <div key={provider.provider_id} className="provider-item">
                    <img
                      src={`https://image.tmdb.org/t/p/w92${provider.logo_path}`}
                      alt={provider.provider_name}
                      title={provider.provider_name}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="reviews-section">
            <div className="reviews-header">
              <h2>Reviews</h2>
              {isAuthenticated() && (
                <button
                  onClick={() => setShowReviewForm(!showReviewForm)}
                  className="write-review-btn"
                >
                  {showReviewForm ? 'Cancel' : 'Write a Review'}
                </button>
              )}
            </div>

            {showReviewForm && (
              <ReviewForm onSubmit={handleReviewSubmit} onCancel={() => setShowReviewForm(false)} />
            )}

            <ReviewList reviews={reviews} onReviewUpdate={loadMovieData} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
