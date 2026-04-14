import axios from 'axios';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY || 'f1afef0cdd2b04a6159330a7ebac0bb6';
const BASE_URL = 'https://api.themoviedb.org/3';

// Backend API URL (adjust this to your backend server)
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5001/api';

// Create axios instance with default config
const api = axios.create({
    baseURL: BACKEND_URL,
});

// Add token to requests if available
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

const getErrorMessage = (error, fallback = 'Request failed') => {
    if (error.response?.data?.message) {
        return error.response.data.message;
    }
    return error.message || fallback;
};

// TMDB API calls
export const getPopularMovies = async () => {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
    }
    const data = await response.json();
    return data.results;
};

export const getTrendingMovies = async () => {
    const response = await fetch(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}`);
    if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
    }
    const data = await response.json();
    return data.results;
};

export const getTop250Movies = async () => {
    const pages = Array.from({ length: 13 }, (_, index) => index + 1);

    const requests = pages.map((page) =>
        fetch(`${BASE_URL}/movie/top_rated?api_key=${API_KEY}&page=${page}`)
    );

    const responses = await Promise.all(requests);
    if (responses.some((response) => !response.ok)) {
        throw new Error('Failed to load Top 250 movies');
    }

    const payloads = await Promise.all(responses.map((response) => response.json()));
    const merged = payloads.flatMap((payload) => payload.results || []);

    return merged.slice(0, 250);
};

export const searchMovies = async (query) => {
    const response = await fetch(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
    );
    if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
    }
    const data = await response.json();
    return data.results;
};

export const getMovieDetails = async (movieId) => {
    const response = await fetch(
        `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&append_to_response=credits,watch/providers`
    );
    if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
    }
    return await response.json();
};

export const discoverMovies = async (filters = {}) => {
    const params = new URLSearchParams({
        api_key: API_KEY,
        ...filters,
    });
    const response = await fetch(`${BASE_URL}/discover/movie?${params}`);
    if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
    }
    const data = await response.json();
    return data.results;
};

export const getGenres = async () => {
    const response = await fetch(`${BASE_URL}/genre/movie/list?api_key=${API_KEY}`);
    if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
    }
    const data = await response.json();
    return data.genres;
};

// Authentication API calls
export const registerUser = async (userData) => {
    try {
        const { data } = await api.post('/auth/register', userData);
        return data;
    } catch (error) {
        throw new Error(getErrorMessage(error, 'Registration failed'));
    }
};

export const loginUser = async (credentials) => {
    try {
        const { data } = await api.post('/auth/login', credentials);
        return data;
    } catch (error) {
        throw new Error(getErrorMessage(error, 'Login failed'));
    }
};

// Rating API calls
export const rateMovie = async (movieId, rating) => {
    try {
        const { data } = await api.post('/ratings', { movieId: Number(movieId), rating });
        return data;
    } catch (error) {
        throw new Error(getErrorMessage(error, 'Failed to rate movie'));
    }
};

export const getMovieRating = async (movieId) => {
    try {
        const { data } = await api.get(`/ratings/${movieId}`);
        return data;
    } catch {
        return null;
    }
};

// Review API calls
export const getMovieReviews = async (movieId) => {
    try {
        const { data } = await api.get(`/reviews/${movieId}`);
        return data;
    } catch {
        return [];
    }
};

export const createReview = async (reviewData) => {
    try {
        const payload = {
            ...reviewData,
            movieId: Number(reviewData.movieId),
        };
        const { data } = await api.post('/reviews', payload);
        return data;
    } catch (error) {
        throw new Error(getErrorMessage(error, 'Failed to create review'));
    }
};

export const updateReview = async (reviewId, reviewData) => {
    try {
        const { data } = await api.put(`/reviews/${reviewId}`, reviewData);
        return data;
    } catch (error) {
        throw new Error(getErrorMessage(error, 'Failed to update review'));
    }
};

export const deleteReview = async (reviewId) => {
    try {
        const { data } = await api.delete(`/reviews/${reviewId}`);
        return data;
    } catch (error) {
        throw new Error(getErrorMessage(error, 'Failed to delete review'));
    }
};

// Admin API calls
export const getAllUsers = async () => {
    try {
        const { data } = await api.get('/admin/users');
        return data;
    } catch (error) {
        throw new Error(getErrorMessage(error, 'Failed to fetch users'));
    }
};

export const deleteUser = async (userId) => {
    try {
        const { data } = await api.delete(`/admin/users/${userId}`);
        return data;
    } catch (error) {
        throw new Error(getErrorMessage(error, 'Failed to delete user'));
    }
};

export const getAllReviews = async () => {
    try {
        const { data } = await api.get('/admin/reviews');
        return data;
    } catch (error) {
        throw new Error(getErrorMessage(error, 'Failed to fetch reviews'));
    }
};

export const moderateReview = async (reviewId, action) => {
    try {
        const normalizedAction = action === 'reject' ? 'reject' : 'approve';
        const { data } = await api.put(`/admin/reviews/${reviewId}`, { action: normalizedAction });
        return data;
    } catch (error) {
        throw new Error(getErrorMessage(error, 'Failed to moderate review'));
    }
};


