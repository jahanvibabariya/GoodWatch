# 🎬 GoodWatch - Quick Start Guide

## Overview
GoodWatch is a fully-featured movie information and review system built with React. The application allows users to browse movies, rate and review them, manage watchlists and favorites, with a complete admin module for content moderation.

## ✅ All Functional Requirements Implemented

1. ✅ User registration with validation
2. ✅ Secure login/logout with JWT
3. ✅ Display list of popular movies
4. ✅ Detailed movie information (title, description, genre, language, cast, release year, duration, ratings)
5. ✅ Star-based rating system (1-5 stars) for registered users
6. ✅ Movie search by title
7. ✅ Filter movies by genre and language (registered users only)
8. ✅ Write and edit movie reviews (registered users)
9. ✅ Personal watchlist management
10. ✅ Favorites management
11. ✅ Streaming platform information display
12. ✅ Admin dashboard for user management, review moderation, and movie management

## 🚀 Quick Start

### Frontend (React App)

```bash
# You're already in the frontend directory
# Install dependencies (if you haven't already)
npm install

# Start the development server
npm run dev
```

The app will open at `http://localhost:5173`

### Backend (Node.js Server)

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# In frontend root, also configure frontend env
# cp .env.example .env

# Make sure MongoDB is running
# On macOS: brew services start mongodb-community
# On Linux: sudo systemctl start mongod
# On Windows: Start MongoDB service

# Start the server
npm run dev
```

The API will run at `http://localhost:5001`

### Backend + Database with Docker (Recommended)

```bash
# From project root
npm run docker:up
```

This starts:
- MongoDB on `mongodb://localhost:27017`
- Backend API on `http://localhost:5001`

To stop:

```bash
npm run docker:down
```

## 📱 Using the Application

### Guest Users Can:
- Browse popular movies
- Search for movies
- View detailed movie information
- See TMDB ratings and reviews
- View streaming platforms

### Registered Users Can Do Everything Above PLUS:
- Rate movies (1-5 stars)
- Write and edit reviews
- Filter movies by genre and language
- Add movies to favorites
- Create and manage watchlist

### Admin Users Can Do Everything Above PLUS:
- Access admin dashboard
- View and manage all users
- Moderate user reviews
- Delete inappropriate content

## 🎯 Key Features

### 1. Authentication System
- JWT-based authentication
- Secure password hashing
- Role-based access control (user/admin)
- Protected routes

### 2. Movie Features
- TMDB API integration for movie data
- Search functionality
- Genre and language filters
- Detailed movie pages with:
  - Cast information
  - Streaming availability
  - User ratings and reviews
  - Movie metadata

### 3. User Features
- Personal favorites list (localStorage)
- Watchlist management (localStorage)
- Star rating system
- Review system with CRUD operations

### 4. Admin Features
- User management
- Review moderation
- Content management interface

## 📂 Project Structure

```
frontend/
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── MovieCard.jsx
│   │   ├── NavBar.jsx
│   │   ├── StarRating.jsx
│   │   ├── ReviewForm.jsx
│   │   ├── ReviewList.jsx
│   │   └── ProtectedRoute.jsx
│   ├── contexts/           # React Context for state
│   │   ├── AuthContext.jsx
│   │   └── MovieContext.jsx
│   ├── pages/              # Page components
│   │   ├── home.jsx
│   │   ├── MovieDetails.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── favorites.jsx
│   │   ├── Watchlist.jsx
│   │   └── AdminDashboard.jsx
│   ├── services/           # API services
│   │   └── api.js
│   └── css/                # Styling files
└── backend/                # Backend server code
    ├── server.js
    ├── package.json
    └── README.md
```

## 🛠️ Technologies Used

### Frontend
- **React 19** - UI library
- **React Router DOM** - Navigation
- **Axios** - HTTP requests
- **JWT Decode** - Token handling
- **React Icons** - Icon library
- **Vite** - Build tool

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### External APIs
- **TMDB (The Movie Database)** - Movie data

## 🔑 Creating an Admin User

After registering a normal user:

1. Connect to MongoDB:
```bash
mongo
```

2. Update user role:
```javascript
use goodwatch
db.users.updateOne(
  { email: "youremail@example.com" },
  { $set: { role: "admin" } }
)
```

3. Logout and login again to see admin features

## 📖 Complete Documentation

- **SETUP_README.md** - Detailed setup instructions and API documentation
- **backend/README.md** - Backend-specific documentation

## 🎨 Features Showcase

### Home Page
- Movie grid layout
- Search functionality
- Genre and language filters (for logged-in users)
- Responsive design

### Movie Details Page
- Large backdrop image
- Movie poster
- Comprehensive information
- Cast grid
- Streaming platforms
- Rating system
- Reviews section

### User Pages
- Clean favorites view
- Organized watchlist
- Easy management

### Admin Dashboard
- Tabbed interface
- User management table
- Review moderation
- Statistics and insights

## 🔧 Configuration

Update the backend URL in `src/services/api.js` if deploying:

```javascript
const BACKEND_URL = "http://your-backend-url.com/api";
```

## 🚨 Common Issues

### CORS Errors
- Make sure backend is running
- Check CORS configuration in backend

### MongoDB Connection
- Verify MongoDB is running
- Check connection string in `.env`

### Token Expired
- JWT tokens expire after 7 days
- Login again to get new token

## 📄 License

This project is created for educational purposes.

## 🤝 Support

For questions or issues, refer to the comprehensive documentation in:
- `SETUP_README.md` - Complete setup guide
- `backend/README.md` - Backend documentation

---

**Enjoy using GoodWatch! 🎬🍿**
