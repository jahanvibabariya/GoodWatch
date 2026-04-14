# GoodWatch Backend API

This is the backend server for the GoodWatch application.

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   
   Copy `.env.example` to `.env` and update the values:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` file:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/goodwatch
   JWT_SECRET=your_super_secret_jwt_key
   NODE_ENV=development
   ```

3. **Start MongoDB**
   
   Make sure MongoDB is running:
   ```bash
   # On macOS with Homebrew
   brew services start mongodb-community
   
   # Or directly
   mongod
   ```

4. **Run the Server**
   
   Development mode (with auto-reload):
   ```bash
   npm run dev
   ```
   
   Production mode:
   ```bash
   npm start
   ```

5. **Verify Server is Running**
   
   Visit: http://localhost:5000/api/health
   
   You should see:
   ```json
   {
     "status": "ok",
     "message": "GoodWatch API is running"
   }
   ```

## Creating an Admin User

To create an admin user, you can either:

### Option 1: Manually in MongoDB
```javascript
// Connect to MongoDB
mongo

// Use the goodwatch database
use goodwatch

// Update a user to admin
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

### Option 2: Register normally then update via MongoDB Compass or CLI

1. Register a user through the frontend
2. Find that user in MongoDB
3. Change their `role` field from `"user"` to `"admin"`

## API Endpoints

See the main SETUP_README.md in the frontend folder for complete API documentation.

## Database Models

### User
- username (String, unique, required)
- email (String, unique, required)
- password (String, hashed, required)
- role (String, enum: ['user', 'admin'], default: 'user')
- createdAt (Date)

### Rating
- movieId (Number, required)
- userId (ObjectId, ref: 'User', required)
- rating (Number, 1-5, required)
- createdAt (Date)

### Review
- movieId (Number, required)
- userId (ObjectId, ref: 'User', required)
- username (String, required)
- title (String, required)
- content (String, required, min 10 chars)
- status (String, enum: ['pending', 'approved', 'rejected'], default: 'approved')
- createdAt (Date)
- updatedAt (Date)

## Security Features

- Password hashing with bcrypt
- JWT authentication
- Role-based access control
- Protected admin routes
- Input validation

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify MongoDB port (default: 27017)

### JWT Token Issues
- Make sure JWT_SECRET is set in `.env`
- Check token expiration (default: 7 days)

### CORS Errors
- Verify frontend URL matches CORS configuration
- Update CORS settings if needed

## Production Deployment

Before deploying to production:

1. Change `JWT_SECRET` to a strong, random string
2. Use a production MongoDB instance (MongoDB Atlas recommended)
3. Set `NODE_ENV=production`
4. Enable HTTPS
5. Configure proper CORS origins
6. Set up proper logging
7. Add rate limiting
8. Enable compression

## License

MIT
