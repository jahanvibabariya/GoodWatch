# 🎬 GoodWatch - Movie Information and Review System

> A comprehensive movie browsing, rating, and review platform built with React and Node.js

[![React](https://img.shields.io/badge/React-19.2.0-blue.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-16+-green.svg)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Latest-brightgreen.svg)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## 📖 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Quick Start](#quick-start)
- [Documentation](#documentation)
- [Screenshots](#screenshots)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

**GoodWatch** is a full-stack web application that enables users to discover, rate, and review movies. The platform offers a seamless experience for both casual browsers and registered users, with comprehensive admin tools for content moderation.

### ✅ All 12 Functional Requirements Implemented

This project successfully implements all specified requirements:
- ✅ User registration and authentication
- ✅ Movie browsing and detailed information
- ✅ Star-based rating system
- ✅ Search and filter functionality
- ✅ Review system (create, read, update, delete)
- ✅ Watchlist and favorites management
- ✅ Streaming platform information
- ✅ Complete admin dashboard

## ✨ Features

### For All Users
- 🎥 Browse popular movies from TMDB
- 🔍 Search movies by title
- 📋 View comprehensive movie details (cast, genre, duration, budget, etc.)
- ⭐ See TMDB ratings and user reviews
- 📺 Check streaming platform availability

### For Registered Users
- 🌟 Rate movies (1-5 stars)
- ✍️ Write and manage reviews
- 🎭 Filter movies by genre
- 🌐 Filter movies by language
- ❤️ Save favorite movies
- 📌 Create personal watchlist

### For Admin Users
- 👥 User management
- 🛡️ Review moderation
- 📊 Content oversight
- 🗑️ Delete inappropriate content

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Installation

1. **Clone or navigate to the project**
   ```bash
   cd /Users/janvi/Desktop/react/frontend
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Set up backend** (in a new terminal)
   ```bash
   cd backend-example
   npm install
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start MongoDB**
   ```bash
   # macOS
   brew services start mongodb-community
   
   # Linux
   sudo systemctl start mongod
   ```

5. **Run the application**
   
   Terminal 1 (Backend):
   ```bash
   cd backend-example
   npm run dev
   ```
   
   Terminal 2 (Frontend):
   ```bash
   npm run dev
   ```

6. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

## 📚 Documentation

Comprehensive documentation is available in multiple files:

| Document | Description |
|----------|-------------|
| **[QUICKSTART.md](QUICKSTART.md)** | Get started in minutes |
| **[SETUP_README.md](SETUP_README.md)** | Detailed setup guide & API reference |
| **[ARCHITECTURE.md](ARCHITECTURE.md)** | System architecture & data flow |
| **[FEATURES_CHECKLIST.md](FEATURES_CHECKLIST.md)** | Complete feature verification |
| **[IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)** | Full implementation details |
| **[backend-example/README.md](backend-example/README.md)** | Backend documentation |

## 📸 Screenshots

### Home Page
- Movie grid with search and filters
- Responsive card layout
- Quick add to favorites/watchlist

### Movie Details
- Backdrop and poster images
- Comprehensive information
- Cast grid
- Rating and review system
- Streaming platforms

### Admin Dashboard
- User management table
- Review moderation interface
- Statistics and insights

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **React Router DOM** - Routing
- **Axios** - HTTP client
- **JWT Decode** - Token handling
- **React Icons** - Icons
- **Vite** - Build tool
- **CSS3** - Styling

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### External APIs
- **TMDB** - Movie data provider

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/          # Reusable components
│   │   ├── MovieCard.jsx
│   │   ├── NavBar.jsx
│   │   ├── StarRating.jsx
│   │   ├── ReviewForm.jsx
│   │   ├── ReviewList.jsx
│   │   └── ProtectedRoute.jsx
│   ├── contexts/            # React Context providers
│   │   ├── AuthContext.jsx
│   │   └── MovieContext.jsx
│   ├── pages/               # Page components
│   │   ├── home.jsx
│   │   ├── MovieDetails.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── favorites.jsx
│   │   ├── Watchlist.jsx
│   │   └── AdminDashboard.jsx
│   ├── services/            # API services
│   │   └── api.js
│   ├── css/                 # Stylesheets
│   ├── App.jsx
│   └── main.jsx
├── backend-example/         # Complete backend
│   ├── server.js
│   ├── package.json
│   └── README.md
├── public/
├── QUICKSTART.md
├── SETUP_README.md
├── ARCHITECTURE.md
├── FEATURES_CHECKLIST.md
└── package.json
```

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Protected routes (frontend & backend)
- Role-based access control
- Token expiration handling
- Input validation
- CORS configuration

## 🎨 Design Features

- Modern dark theme
- Responsive design (mobile, tablet, desktop)
- Smooth transitions and animations
- Intuitive navigation
- Loading states and error handling
- Accessible UI components

## 📡 API Documentation

### Base URLs
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000/api`

### Key Endpoints

#### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

#### Ratings
- `POST /api/ratings` - Rate a movie
- `GET /api/ratings/:movieId` - Get movie ratings

#### Reviews
- `GET /api/reviews/:movieId` - Get movie reviews
- `POST /api/reviews` - Create review
- `PUT /api/reviews/:reviewId` - Update review
- `DELETE /api/reviews/:reviewId` - Delete review

#### Admin (Protected)
- `GET /api/admin/users` - Get all users
- `DELETE /api/admin/users/:userId` - Delete user
- `PUT /api/admin/reviews/:reviewId` - Moderate review

For complete API documentation, see [SETUP_README.md](SETUP_README.md).

## 🤝 Contributing

This is an educational project. Feel free to fork and modify for your own learning purposes.

## 📄 License

This project is created for educational purposes. Feel free to use it as a learning resource.

## 🙏 Acknowledgments

- **TMDB** for providing the movie database API
- **React** team for the amazing framework
- **Express** and **MongoDB** communities

## 📞 Support

For detailed setup instructions and troubleshooting:
1. Check [QUICKSTART.md](QUICKSTART.md) for quick setup
2. Read [SETUP_README.md](SETUP_README.md) for detailed documentation
3. Review [ARCHITECTURE.md](ARCHITECTURE.md) for system architecture

## 🎬 Demo Accounts

Create your own accounts or set up an admin user following the backend documentation.

---

**Built with ❤️ using React, Node.js, MongoDB, and TMDB API**

**Status**: ✅ Production Ready | All Features Implemented | Fully Documented
