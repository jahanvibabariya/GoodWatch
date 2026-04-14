import MovieCard from "../components/MovieCard"
import { useState,useEffect } from "react";
import { searchMovies, getPopularMovies, discoverMovies, getGenres } from "../services/api";
import { useAuth } from "../contexts/AuthContext";
import TrendingTopPopup from "../components/TrendingTopPopup";
import "../css/Home.css"

function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [genres, setGenres] = useState([]);
    const [selectedGenre, setSelectedGenre] = useState('');
    const [selectedLanguage, setSelectedLanguage] = useState('');
    const [showHighlightsPopup, setShowHighlightsPopup] = useState(false);
    const { isAuthenticated } = useAuth();

    useEffect(() => {
        const loadInitialData = async () => {
            try {
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
                
                // Load genres for filtering
                const genresList = await getGenres();
                setGenres(genresList);
            } catch (err) {
                console.log(err);
                setError("failed to load movies...");
            } finally {
                setLoading(false);
            }
        };
        loadInitialData();
    }, []);

    useEffect(() => {
        // Apply filters when they change (only for authenticated users)
        if (isAuthenticated() && (selectedGenre || selectedLanguage)) {
            applyFilters();
        }
    }, [selectedGenre, selectedLanguage]);

    const applyFilters = async () => {
        setLoading(true);
        try {
            const filters = {};
            if (selectedGenre) filters.with_genres = selectedGenre;
            if (selectedLanguage) filters.with_original_language = selectedLanguage;
            
            const filteredMovies = await discoverMovies(filters);
            setMovies(filteredMovies);
            setError(null);
        } catch (err) {
            console.log(err);
            setError("failed to filter movies...");
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;
        if (loading) return;
        setLoading(true);
        
        // Clear filters when searching
        setSelectedGenre('');
        setSelectedLanguage('');
        
        try {
            const searchResults = await searchMovies(searchQuery);
            setMovies(searchResults);
            setError(null);
        } catch (err) {
            console.log(err);
            setError("failed to search movies...");
        } finally {
            setLoading(false);
        }
    };

    const handleClearFilters = async () => {
        setSelectedGenre('');
        setSelectedLanguage('');
        setSearchQuery('');
        setLoading(true);
        try {
            const popularMovies = await getPopularMovies();
            setMovies(popularMovies);
            setError(null);
        } catch (err) {
            console.log(err);
            setError("failed to load movies...");
        } finally {
            setLoading(false);
        }
    };

    const languages = [
        { code: 'en', name: 'English' },
        { code: 'es', name: 'Spanish' },
        { code: 'fr', name: 'French' },
        { code: 'de', name: 'German' },
        { code: 'it', name: 'Italian' },
        { code: 'ja', name: 'Japanese' },
        { code: 'ko', name: 'Korean' },
        { code: 'zh', name: 'Chinese' },
        { code: 'hi', name: 'Hindi' },
    ];

    return (
        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input 
                    type="text"
                    placeholder="Search for movies..." 
                    className="search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="search-button">Search</button>
            </form>

            <div className="popup-trigger-container">
                <button
                    className="highlights-btn"
                    onClick={() => setShowHighlightsPopup(true)}
                >
                    Explore Trending + Top 250
                </button>
            </div>

            {isAuthenticated() && (
                <div className="filters-container">
                    <div className="filter-group">
                        <label htmlFor="genre-filter">Genre:</label>
                        <select
                            id="genre-filter"
                            value={selectedGenre}
                            onChange={(e) => setSelectedGenre(e.target.value)}
                            className="filter-select"
                        >
                            <option value="">All Genres</option>
                            {genres.map((genre) => (
                                <option key={genre.id} value={genre.id}>
                                    {genre.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="filter-group">
                        <label htmlFor="language-filter">Language:</label>
                        <select
                            id="language-filter"
                            value={selectedLanguage}
                            onChange={(e) => setSelectedLanguage(e.target.value)}
                            className="filter-select"
                        >
                            <option value="">All Languages</option>
                            {languages.map((lang) => (
                                <option key={lang.code} value={lang.code}>
                                    {lang.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {(selectedGenre || selectedLanguage) && (
                        <button onClick={handleClearFilters} className="clear-filters-btn">
                            Clear Filters
                        </button>
                    )}
                </div>
            )}

            {error && <div className="error-message">{error}</div>}
            {loading ? (
                <div className="loading">Loading...</div>
            ) : (
                <div className="movies-grid">
                    {movies.map((movie) => (
                        <MovieCard movie={movie} key={movie.id} />
                    ))}
                </div>
            )}

            <TrendingTopPopup
                isOpen={showHighlightsPopup}
                onClose={() => setShowHighlightsPopup(false)}
            />
        </div>
    );
}

export default Home