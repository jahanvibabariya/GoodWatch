# GoodWatch - Application Architecture

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                          GoodWatch Application                       │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                            FRONTEND (React)                          │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────┐   ┌──────────────┐   ┌──────────────┐            │
│  │   NavBar     │   │  AuthContext │   │MovieContext  │            │
│  │  Component   │◄──┤   (Global    │   │  (Global     │            │
│  │              │   │    Auth)     │   │   State)     │            │
│  └──────────────┘   └──────────────┘   └──────────────┘            │
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │                      React Router                             │   │
│  ├──────────────────────────────────────────────────────────────┤   │
│  │                                                               │   │
│  │  ┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐│   │
│  │  │  Home  │  │ Movie  │  │ Login  │  │ Signup │  │ Admin  ││   │
│  │  │  Page  │  │Details │  │  Page  │  │  Page  │  │  Page  ││   │
│  │  └────────┘  └────────┘  └────────┘  └────────┘  └────────┘│   │
│  │                                                               │   │
│  │  ┌────────┐  ┌────────┐                                      │   │
│  │  │Faves   │  │Watch-  │                                      │   │
│  │  │Page    │  │list    │                                      │   │
│  │  └────────┘  └────────┘                                      │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │                   Reusable Components                         │   │
│  ├──────────────────────────────────────────────────────────────┤   │
│  │  MovieCard | StarRating | ReviewForm | ReviewList           │   │
│  │  ProtectedRoute                                              │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │                     API Service Layer                         │   │
│  ├──────────────────────────────────────────────────────────────┤   │
│  │  • TMDB API calls (movies, search, details)                  │   │
│  │  • Backend API calls (auth, ratings, reviews)                │   │
│  │  • Axios interceptors (JWT tokens)                           │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                                                                       │
└───────────────────────┬──────────────────┬────────────────────────────┘
                        │                  │
                        ▼                  ▼
              ┌──────────────────┐  ┌──────────────────┐
              │   TMDB API       │  │  Backend API     │
              │   (External)     │  │  (Your Server)   │
              └──────────────────┘  └──────────────────┘
                                              │
                                              ▼
                                    ┌──────────────────┐
                                    │   MongoDB        │
                                    │   Database       │
                                    └──────────────────┘
```

## Component Hierarchy

```
App.jsx
├── AuthProvider
│   ├── MovieProvider
│   │   ├── NavBar
│   │   │   ├── Brand Link
│   │   │   ├── Navigation Links (Home, Favorites, Watchlist, Admin*)
│   │   │   └── Auth Section (Login/Signup OR User Menu + Logout)
│   │   │
│   │   └── Routes
│   │       ├── / → Home
│   │       │   ├── Search Form
│   │       │   ├── Filter Controls (Genre, Language) *
│   │       │   └── MovieCard Grid
│   │       │       └── MovieCard Components
│   │       │
│   │       ├── /login → Login
│   │       │   └── Login Form
│   │       │
│   │       ├── /signup → Signup
│   │       │   └── Signup Form
│   │       │
│   │       ├── /movie/:id → MovieDetails
│   │       │   ├── Backdrop Image
│   │       │   ├── Movie Poster
│   │       │   ├── Movie Info
│   │       │   ├── StarRating (TMDB + User Rating)
│   │       │   ├── Action Buttons (Favorite, Watchlist)
│   │       │   ├── Cast Grid
│   │       │   ├── Streaming Providers
│   │       │   └── Reviews Section
│   │       │       ├── ReviewForm *
│   │       │       └── ReviewList
│   │       │
│   │       ├── /favorites → Favorites
│   │       │   └── MovieCard Grid (Favorites)
│   │       │
│   │       ├── /watchlist → Watchlist
│   │       │   └── MovieCard Grid (Watchlist)
│   │       │
│   │       └── /admin → AdminDashboard **
│   │           ├── Tabs (Users, Reviews, Movies)
│   │           ├── User Management Table
│   │           ├── Review Moderation
│   │           └── Movie Management
│   │
│   └── Context Providers
│       ├── AuthContext (user, login, logout, isAdmin)
│       └── MovieContext (favorites, watchlist, add/remove)

* = Requires Authentication
** = Requires Admin Role
```

## Data Flow

### 1. Authentication Flow
```
User → Login Form → API Service → Backend
                                     ↓
                                  Validate
                                     ↓
                              Generate JWT
                                     ↓
Frontend ← Token ← Response ← Backend
    ↓
Store in localStorage
    ↓
Update AuthContext
    ↓
Redirect to Home
```

### 2. Movie Browsing Flow
```
User → Home Page → API Service → TMDB API
                                     ↓
                              Popular Movies
                                     ↓
Frontend ← Movies ← Response ← TMDB
    ↓
Render MovieCard Grid
    ↓
User clicks card
    ↓
Navigate to MovieDetails
```

### 3. Rating Flow (Authenticated)
```
User → Click Stars → StarRating Component
                            ↓
                    Check Authentication
                            ↓
                     API Service (with JWT)
                            ↓
                      Backend API
                            ↓
                    MongoDB (Store)
                            ↓
Frontend ← Success ← Response
    ↓
Update UI (Show user rating)
```

### 4. Review Flow (Authenticated)
```
User → Write Review → ReviewForm
                            ↓
                     Submit Data
                            ↓
                  API Service (with JWT)
                            ↓
                      Backend API
                            ↓
                  MongoDB (Store Review)
                            ↓
Frontend ← Success ← Response
    ↓
Reload Reviews
    ↓
Display in ReviewList
```

### 5. Admin Flow
```
Admin User → Admin Dashboard
                ↓
      Check Role (AdminAuth)
                ↓
         Allow Access
                ↓
    ┌───────────┴───────────┐
    │                       │
View Users            View Reviews
    │                       │
Delete User          Moderate Review
    │                       │
Backend API          Backend API
    │                       │
MongoDB Update       MongoDB Update
    │                       │
Refresh Data        Refresh Data
```

## State Management

### AuthContext State
```javascript
{
  user: {
    id: string,
    username: string,
    email: string,
    role: 'user' | 'admin'
  },
  login: (token) => void,
  logout: () => void,
  isAuthenticated: () => boolean,
  isAdmin: () => boolean,
  loading: boolean
}
```

### MovieContext State
```javascript
{
  favorites: Movie[],
  watchlist: Movie[],
  addToFavorites: (movie) => void,
  removeFromFavorites: (movieId) => void,
  isFavorites: (movieId) => boolean,
  addToWatchlist: (movie) => void,
  removeFromWatchlist: (movieId) => void,
  isInWatchlist: (movieId) => boolean
}
```

## API Integration

### TMDB API Calls
- `getPopularMovies()` → Popular movies list
- `searchMovies(query)` → Search results
- `getMovieDetails(id)` → Movie details + cast + providers
- `discoverMovies(filters)` → Filtered movies
- `getGenres()` → Genre list

### Backend API Calls
- `registerUser(data)` → User registration
- `loginUser(credentials)` → User authentication
- `rateMovie(movieId, rating)` → Submit rating
- `getMovieRating(movieId)` → Get ratings
- `getMovieReviews(movieId)` → Fetch reviews
- `createReview(data)` → Create review
- `updateReview(id, data)` → Update review
- `deleteReview(id)` → Delete review
- `getAllUsers()` → Admin: get users
- `deleteUser(id)` → Admin: delete user
- `moderateReview(id, action)` → Admin: moderate

## Security Layers

```
┌─────────────────────────────────────────┐
│         Frontend Security               │
├─────────────────────────────────────────┤
│ • JWT Token Storage (localStorage)     │
│ • Protected Routes (ProtectedRoute)    │
│ • Role-Based UI (conditional render)   │
│ • Input Validation (forms)             │
└─────────────────────────────────────────┘
                   ↓
┌─────────────────────────────────────────┐
│      API Layer Security                 │
├─────────────────────────────────────────┤
│ • JWT Token in Headers                  │
│ • Axios Interceptors                    │
│ • CORS Configuration                    │
└─────────────────────────────────────────┘
                   ↓
┌─────────────────────────────────────────┐
│         Backend Security                │
├─────────────────────────────────────────┤
│ • JWT Verification (auth middleware)   │
│ • Password Hashing (bcrypt)            │
│ • Role Verification (adminAuth)        │
│ • Request Validation                    │
└─────────────────────────────────────────┘
                   ↓
┌─────────────────────────────────────────┐
│        Database Security                │
├─────────────────────────────────────────┤
│ • MongoDB Security                      │
│ • Schema Validation                     │
│ • Unique Constraints                    │
└─────────────────────────────────────────┘
```

## Technology Stack Summary

```
┌───────────────────────────────────────────────┐
│              Frontend Technologies             │
├───────────────────────────────────────────────┤
│ React 19          UI Library                  │
│ React Router 7    Routing                     │
│ Axios            HTTP Client                  │
│ jwt-decode       Token Handling               │
│ React Icons      Icons                        │
│ Vite             Build Tool                   │
│ CSS3             Styling                      │
└───────────────────────────────────────────────┘

┌───────────────────────────────────────────────┐
│             Backend Technologies               │
├───────────────────────────────────────────────┤
│ Node.js          Runtime                      │
│ Express          Web Framework                │
│ MongoDB          Database                     │
│ Mongoose         ODM                          │
│ JWT              Authentication               │
│ bcryptjs         Password Hashing             │
│ CORS             Cross-Origin Support         │
└───────────────────────────────────────────────┘

┌───────────────────────────────────────────────┐
│             External Services                  │
├───────────────────────────────────────────────┤
│ TMDB API         Movie Data Provider          │
└───────────────────────────────────────────────┘
```

This architecture ensures:
✅ Separation of concerns
✅ Scalability
✅ Maintainability
✅ Security
✅ Performance
✅ User experience
