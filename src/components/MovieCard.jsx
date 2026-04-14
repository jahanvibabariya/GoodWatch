import "../css/MovieCard.css"
import { useMovieContext } from "../contexts/MovieContext";
import { useNavigate } from "react-router-dom";

function MovieCard({movie}){
    const {isFavorites, addToFavorites, removeFromFavorites} = useMovieContext()
    const {isInWatchlist, addToWatchlist, removeFromWatchlist} = useMovieContext();
    const navigate = useNavigate();
    const favorite = isFavorites(movie.id)
    
    const handleWatchlist = (e) => {
        e.stopPropagation();
        if(isInWatchlist(movie.id)) {
            removeFromWatchlist(movie.id);
        }
        else{
            addToWatchlist(movie);
        }
    }

    function onFavoriteClick(e){
        e.preventDefault()
        e.stopPropagation()
        if(favorite) removeFromFavorites(movie.id)
        else addToFavorites(movie)
    }
    
    const handleCardClick = () => {
        navigate(`/movie/${movie.id}`);
    }
    
    return(
        <div className="movie-card" onClick={handleCardClick}>
            <div className="movie-poster">
                <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title}/>
                <div className="movie-overlay">
                    <button className={`favorite-btn ${favorite ? "active" : ""}`} onClick={onFavoriteClick}>
                         ♥
                    </button>
                    <button className="watchlist-btn" onClick={handleWatchlist}>
                            {isInWatchlist(movie.id) ? "✓" : "+"}
                    </button>
                </div>
            </div>
            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_date}</p>
            </div>
        </div>
    );
}
export default MovieCard