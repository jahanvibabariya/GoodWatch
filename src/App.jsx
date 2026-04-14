import { useState } from 'react'
import './css/App.css';
import MovieCard from "./components/MovieCard"
import Home from './pages/home'
import { Routes, Route } from "react-router-dom"
import Favorites from './pages/favorites';
import NavBar from './components/NavBar';
import { MovieProvider } from './contexts/MovieContext';
import { AuthProvider } from './contexts/AuthContext';
import Watchlist from './pages/Watchlist';
import Login from './pages/Login';
import Signup from './pages/Signup';
import MovieDetails from './pages/MovieDetails';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';


function App() {
  return (
    <>
      <AuthProvider>
        <MovieProvider>
          <NavBar />
          <main className='main-content'>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/movie/:id" element={<MovieDetails />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/watchlist" element={<Watchlist />} />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute adminOnly={true}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
        </MovieProvider>
      </AuthProvider>
    </>
  );
}


export default App
