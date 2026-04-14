import "../css/Favorites.css"
import { useMovieContext } from "../contexts/MovieContext"
import MovieCard from "../components/MovieCard"
function Favorites(){
    const {favorites}= useMovieContext();
    if(favorites){
        return(
            <div className="favorites">
                <h2> Your Favorites</h2>
            <div className="movies-grid">
            {favorites.map(
                (movie) => (
                //movie.title.toLowerCase().startsWith(searchQuery)&& (
                <MovieCard movie={movie} key={movie.id} />
                
            ))}
        </div>
        </div>
        );
    }
    return (
        <div className="favorites-empty">
            <h2> no favorites Movies yet</h2>
            <p>start adding movies to your favorite and they will appear here</p>
        </div>
    )
}
export default Favorites