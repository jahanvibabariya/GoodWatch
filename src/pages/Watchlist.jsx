import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";
import "../css/Favorites.css";

function Watchlist(){
    const {watchlist} = useMovieContext();

    if(watchlist.length==0) {
        return(
            <div className="favorites-empty">
                <h2> Your Watchlist is Empty</h2>
                <p> Add movies you want to watch later!</p>
            </div>
        );
    }

    return(

        <div className="favorites">
            <h2>My Watchlist</h2>
            <div classname="movies-grid">
                {watchlist.map((movie)=>(
                    <MovieCard movie={movie} key={movie.id} />
                ))}
            </div>
        </div>
    );
}
export default Watchlist;