# GoodWatch - Movie Information and Review System

GoodWatch is a comprehensive web application that allows users to browse movies, view detailed information, rate and review movies, and manage personal watchlists and favorites.

## Features Implemented

### ✅ Frontend Features

#### For All Users (Guest & Registered)
1. **Browse Movies** - View popular movies from TMDB
2. **Search Movies** - Search for movies by title
3. **View Movie Details** - See comprehensive information including:
   - Title, description, release year, duration
   - Genre, language, budget, revenue
   - Cast and crew information
   - TMDB ratings
   - Streaming platform availability
   - User reviews

#### For Registered Users Only
4. **User Authentication** - Secure signup, login, and logout
5. **Rate Movies** - Star-based rating system (1-5 stars)
6. **Write Reviews** - Create, edit, and delete movie reviews
7. **Filter Movies** - Filter by genre and language
8. **Manage Favorites** - Add/remove movies from favorites list
9. **Manage Watchlist** - Add/remove movies from personal watchlist

#### For Admin Users
10. **Admin Dashboard** - Comprehensive admin panel with:
    - User management (view and delete users)
    - Review moderation (approve/remove reviews)
    - Movie management (placeholder for future features)

### 🎨 UI/UX Features
- Modern, responsive design
- Dark theme optimized for viewing
- Smooth transitions and animations
- Mobile-friendly interface
- Interactive movie cards with hover effects
- Protected routes with authentication checks

## Technology Stack

### Frontend
- **React 19** - UI framework
- **React Router DOM** - Routing
- **Axios** - HTTP client
- **JWT Decode** - Token handling
- **React Icons** - UI icons
- **Vite** - Build tool
- **CSS3** - Styling

### External APIs
- **TMDB (The Movie Database)** - Movie data source

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── MovieCard.jsx          # Movie card component
│   │   ├── NavBar.jsx              # Navigation bar with auth
│   │   ├── StarRating.jsx          # Star rating component
│   │   ├── ReviewForm.jsx          # Review creation/editing form
│   │   ├── ReviewList.jsx          # Display reviews
│   │   └── ProtectedRoute.jsx      # Route protection
│   ├── contexts/
│   │   ├── AuthContext.jsx         # Authentication state
│   │   └── MovieContext.jsx        # Favorites & watchlist state
│   ├── pages/
│   │   ├── home.jsx                # Home page with search & filters
│   │   ├── MovieDetails.jsx        # Detailed movie view
│   │   ├── favorites.jsx           # Favorites list
│   │   ├── Watchlist.jsx           # Watchlist
│   │   ├── Login.jsx               # Login page
│   │   ├── Signup.jsx              # Registration page
│   │   └── AdminDashboard.jsx      # Admin panel
│   ├── services/
│   │   └── api.js                  # API service functions
│   ├── css/                        # Component styles
│   ├── App.jsx                     # Main app component
│   └── main.jsx                    # Entry point
├── package.json
└── vite.config.js
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Frontend Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure API Endpoints**
   
   Update the `BACKEND_URL` in `src/services/api.js`:
   ```javascript
   const BACKEND_URL = "http://localhost:5000/api";
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   ```

## Backend API Requirements

The frontend expects a REST API backend with the following endpoints:

### Authentication Endpoints

#### POST `/api/auth/register`
Register a new user
```json
Request Body:
{
  "username": "string",
  "email": "string",
  "password": "string"
}

Response:
{
  "token": "JWT_TOKEN",
  "user": {
    "id": "string",
    "username": "string",
    "email": "string",
    "role": "user"
  }
}
```

#### POST `/api/auth/login`
Login existing user
```json
Request Body:
{
  "email": "string",
  "password": "string"
}

Response:
{
  "token": "JWT_TOKEN",
  "user": {
    "id": "string",
    "username": "string",
    "email": "string",
    "role": "user" | "admin"
  }
}
```

### Rating Endpoints

#### POST `/api/ratings`
Rate a movie (requires authentication)
```json
Request Body:
{
  "movieId": "number",
  "rating": "number (1-5)"
}

Response:
{
  "success": true,
  "rating": {
    "movieId": "number",
    "userId": "string",
    "rating": "number"
  }
}
```

#### GET `/api/ratings/:movieId`
Get movie rating data
```json
Response:
{
  "averageRating": "number",
  "userRating": "number",
  "totalRatings": "number"
}
```

### Review Endpoints

#### GET `/api/reviews/:movieId`
Get all reviews for a movie
```json
Response:
[
  {
    "_id": "string",
    "movieId": "number",
    "userId": "string",
    "username": "string",
    "title": "string",
    "content": "string",
    "createdAt": "date",
    "updatedAt": "date"
  }
]
```

#### POST `/api/reviews`
Create a review (requires authentication)
```json
Request Body:
{
  "movieId": "number",
  "title": "string",
  "content": "string"
}

Response:
{
  "success": true,
  "review": { /* review object */ }
}
```

#### PUT `/api/reviews/:reviewId`
Update a review (requires authentication, own review or admin)
```json
Request Body:
{
  "title": "string",
  "content": "string"
}

Response:
{
  "success": true,
  "review": { /* updated review object */ }
}
```

#### DELETE `/api/reviews/:reviewId`
Delete a review (requires authentication, own review or admin)
```json
Response:
{
  "success": true,
  "message": "Review deleted"
}
```

### Admin Endpoints (require admin role)

#### GET `/api/admin/users`
Get all users
```json
Response:
[
  {
    "_id": "string",
    "username": "string",
    "email": "string",
    "role": "user" | "admin",
    "createdAt": "date"
  }
]
```

#### DELETE `/api/admin/users/:userId`
Delete a user
```json
Response:
{
  "success": true,
  "message": "User deleted"
}
```

#### PUT `/api/admin/reviews/:reviewId`
Moderate a review
```json
Request Body:
{
  "action": "approve" | "reject"
}

Response:
{
  "success": true,
  "message": "Review moderated"
}
```

## JWT Token Format

The backend should return JWT tokens with the following payload structure:

```javascript
{
  "id": "userId",
  "username": "username",
  "email": "email",
  "role": "user" | "admin",
  "exp": 1234567890  // Expiration timestamp
}
```

## Backend Implementation Example (Node.js/Express)

Here's a basic structure for the backend:

```javascript
// Required packages
// npm install express mongoose bcryptjs jsonwebtoken cors dotenv

const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/goodwatch', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Models
const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'user' },
  createdAt: { type: Date, default: Date.now }
});

const RatingSchema = new mongoose.Schema({
  movieId: { type: Number, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  rating: { type: Number, required: true, min: 1, max: 5 },
  createdAt: { type: Date, default: Date.now }
});

const ReviewSchema = new mongoose.Schema({
  movieId: { type: Number, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  username: String,
  title: { type: String, required: true },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', UserSchema);
const Rating = mongoose.model('Rating', RatingSchema);
const Review = mongoose.model('Review', ReviewSchema);

// Middleware
const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization').replace('Bearer ', '');
    const decoded = jwt.verify(token, 'your_jwt_secret');
    const user = await User.findById(decoded.id);
    if (!user) throw new Error();
    req.user = user;
    req.token = token;
    next();
  } catch (e) {
    res.status(401).send({ error: 'Please authenticate' });
  }
};

const adminAuth = async (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).send({ error: 'Access denied' });
  }
  next();
};

// Routes implementation here...
// See full backend code in the Backend folder

app.listen(5000, () => {
  console.log('Server running on port 5000');
});
```

## Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/goodwatch
JWT_SECRET=your_super_secret_jwt_key_change_this
NODE_ENV=development
```

## Features Mapping to Requirements

| Requirement | Status | Implementation |
|------------|--------|----------------|
| FR1: User registration | ✅ | Signup page with validation |
| FR2: User login/logout | ✅ | Login page + AuthContext |
| FR3: Display movie list | ✅ | Home page with TMDB API |
| FR4: Movie details | ✅ | MovieDetails page |
| FR5: Rating system | ✅ | StarRating component |
| FR6: Search movies | ✅ | Search form on Home page |
| FR7: Filter by genre/language | ✅ | Filter controls (registered users) |
| FR8: Write/edit reviews | ✅ | ReviewForm + ReviewList |
| FR9: Watchlist management | ✅ | MovieContext + Watchlist page |
| FR10: Favorites management | ✅ | MovieContext + Favorites page |
| FR11: Streaming platforms | ✅ | Displayed on MovieDetails |
| FR12: Admin module | ✅ | AdminDashboard with user/review management |

## Usage Guide

### For Users

1. **Browse Movies**: Visit the home page to see popular movies
2. **Search**: Use the search bar to find specific movies
3. **View Details**: Click on any movie card to see full details
4. **Sign Up**: Create an account to access additional features
5. **Rate & Review**: After logging in, rate movies and write reviews
6. **Filter**: Use genre and language filters (when logged in)
7. **Manage Lists**: Add movies to favorites or watchlist

### For Admins

1. **Access Admin Panel**: Click "Admin" in the navbar (only visible to admins)
2. **Manage Users**: View all users and delete non-admin users
3. **Moderate Reviews**: Approve or remove user reviews
4. **Monitor Activity**: Track user engagement and content

## Development Notes

- The app uses localStorage for favorites and watchlist persistence
- JWT tokens are stored in localStorage
- TMDB API key is included in the code (should be moved to environment variables in production)
- Backend URL should be configured based on deployment environment

## Future Enhancements

- Email verification for registration
- Password reset functionality
- Social media login integration
- Advanced movie recommendations
- User profiles with activity history
- Movie discussion forums
- Trailer integration
- Export watchlist/favorites

## License

This project is created for educational purposes.

## Support

For issues or questions, please create an issue in the repository.
