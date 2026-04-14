const request = require('supertest');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// ============ TEST SETUP ============
// This mirrors the Python unittest setup pattern

let app;
let User, Rating, Review;
let testUser;
let validToken;
let userId;

// Initialize database for testing
beforeAll(async () => {
  // Use a test database URL (in-memory MongoDB)
  process.env.MONGODB_URI = 'mongodb://localhost:27017/goodwatch-test';
  process.env.JWT_SECRET = 'test-jwt-secret';

  // Import app after setting env variables
  app = require('../server');
  ({ User, Rating, Review } = app.locals.models);

  // Wait for MongoDB connection
  await new Promise(resolve => setTimeout(resolve, 1000));
});

afterAll(async () => {
  // Close MongoDB connection
  await mongoose.connection.close();
});

beforeEach(async () => {
  // Clear database before each test
  if (mongoose.connection.collections.users) {
    await mongoose.connection.collections.users.deleteMany({});
  }
  if (mongoose.connection.collections.ratings) {
    await mongoose.connection.collections.ratings.deleteMany({});
  }
  if (mongoose.connection.collections.reviews) {
    await mongoose.connection.collections.reviews.deleteMany({});
  }
});

describe('Authentication API - Integration Tests', () => {
  // ============ SYSTEM UNDER TEST: POST /api/auth/register ============

  describe('POST /api/auth/register', () => {
    it('should successfully register a new user with valid data', async () => {
      // Arrange
      const userData = {
        username: 'newuser',
        email: 'newuser@example.com',
        password: 'password123'
      };

      // Act
      const response = await request(app)
        .post('/api/auth/register')
        .send(userData);

      // Assert - Similar to self.assertEqual() in Python tests
      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('token');
      expect(response.body.user).toHaveProperty('username', 'newuser');
      expect(response.body.user).toHaveProperty('role', 'user');
    });

    it('should store hashed password, not plain text', async () => {
      const userData = {
        username: 'hasheduser',
        email: 'hashed@example.com',
        password: 'password123'
      };

      const response = await request(app)
        .post('/api/auth/register')
        .send(userData);

      expect(response.status).toBe(201);

      // Verify by fetching user and checking password is hashed
      const user = await User.findOne({ email: userData.email });
      const passwordsMatch = await bcrypt.compare(userData.password, user.password);
      expect(passwordsMatch).toBe(true);
    });

    it('should reject registration with missing fields', async () => {
      // Test with missing email
      let response = await request(app)
        .post('/api/auth/register')
        .send({
          username: 'testuser',
          password: 'password123'
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('message');
    });

    it('should reject registration with password < 6 characters', async () => {
      // Similar to test_divide_by_zero in Python - testing error condition
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          username: 'testuser',
          email: 'test@example.com',
          password: 'short'  // Less than 6 characters
        });

      expect(response.status).toBe(400);
      expect(response.body.message).toContain('at least 6 characters');
    });

    it('should reject registration if user already exists', async () => {
      const userData = {
        username: 'duplicateuser',
        email: 'duplicate@example.com',
        password: 'password123'
      };

      // First registration
      await request(app)
        .post('/api/auth/register')
        .send(userData);

      // Try to register same email again
      const response = await request(app)
        .post('/api/auth/register')
        .send(userData);

      expect(response.status).toBe(400);
      expect(response.body.message).toContain('already exists');
    });

    it('should return valid JWT token', async () => {
      const userData = {
        username: 'tokenuser',
        email: 'token@example.com',
        password: 'password123'
      };

      const response = await request(app)
        .post('/api/auth/register')
        .send(userData);

      expect(response.status).toBe(201);

      // Decode and verify JWT
      const decoded = jwt.verify(response.body.token, process.env.JWT_SECRET);
      expect(decoded).toHaveProperty('id');
      expect(decoded).toHaveProperty('username', 'tokenuser');
      expect(decoded).toHaveProperty('email', 'token@example.com');
    });
  });

  // ============ SYSTEM UNDER TEST: POST /api/auth/login ============

  describe('POST /api/auth/login', () => {
    beforeEach(async () => {
      // Create a test user for login tests
      const userData = {
        username: 'testuser',
        email: 'testuser@example.com',
        password: 'password123'
      };

      await request(app)
        .post('/api/auth/register')
        .send(userData);
    });

    it('should successfully login with valid credentials', async () => {
      // Act
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'testuser@example.com',
          password: 'password123'
        });

      // Assert
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('token');
      expect(response.body.user).toHaveProperty('email', 'testuser@example.com');
    });

    it('should reject login with incorrect password', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'testuser@example.com',
          password: 'wrongpassword'
        });

      expect(response.status).toBe(401);
      expect(response.body.message).toContain('Invalid credentials');
    });

    it('should reject login with non-existent email', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'nonexistent@example.com',
          password: 'password123'
        });

      expect(response.status).toBe(401);
      expect(response.body.message).toContain('Invalid credentials');
    });

    it('should reject login with missing fields', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'testuser@example.com'
          // missing password
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('message');
    });

    it('should return valid JWT token on successful login', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'testuser@example.com',
          password: 'password123'
        });

      expect(response.status).toBe(200);

      const decoded = jwt.verify(response.body.token, process.env.JWT_SECRET);
      expect(decoded).toHaveProperty('id');
      expect(decoded).toHaveProperty('username', 'testuser');
      expect(decoded.role).toBe('user');
    });
  });
});

describe('Rating API - Integration Tests', () => {
  let testToken;

  beforeEach(async () => {
    // Create and login a test user
    const userData = {
      username: 'ratinguser',
      email: 'rating@example.com',
      password: 'password123'
    };

    const registerResponse = await request(app)
      .post('/api/auth/register')
      .send(userData);

    testToken = registerResponse.body.token;
  });

  // ============ SYSTEM UNDER TEST: POST /api/ratings ============

  describe('POST /api/ratings', () => {
    it('should successfully rate a movie with valid token', async () => {
      const response = await request(app)
        .post('/api/ratings')
        .set('Authorization', `Bearer ${testToken}`)
        .send({
          movieId: 550,
          rating: 5
        });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('rating.rating', 5);
      expect(response.body).toHaveProperty('rating.movieId', 550);
    });

    it('should reject rating request without token', async () => {
      const response = await request(app)
        .post('/api/ratings')
        .send({
          movieId: 550,
          rating: 5
        });

      expect(response.status).toBe(401);
      expect(response.body.message).toContain('authenticate');
    });

    it('should reject rating with invalid rating value', async () => {
      // Test boundary condition - rating must be 1-5
      const response = await request(app)
        .post('/api/ratings')
        .set('Authorization', `Bearer ${testToken}`)
        .send({
          movieId: 550,
          rating: 10  // Invalid - must be 1-5
        });

      expect(response.status).toBe(400);
    });

    it('should reject rating without required fields', async () => {
      const response = await request(app)
        .post('/api/ratings')
        .set('Authorization', `Bearer ${testToken}`)
        .send({
          movieId: 550
          // missing rating
        });

      expect(response.status).toBe(400);
    });
  });

  // ============ SYSTEM UNDER TEST: GET /api/ratings/:movieId ============

  describe('GET /api/ratings/:movieId', () => {
    it('should retrieve user rating for a movie', async () => {
      // First, rate a movie
      await request(app)
        .post('/api/ratings')
        .set('Authorization', `Bearer ${testToken}`)
        .send({
          movieId: 550,
          rating: 4
        });

      // Then retrieve the rating
      const response = await request(app)
        .get('/api/ratings/550')
        .set('Authorization', `Bearer ${testToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('userRating', 4);
      expect(response.body).toHaveProperty('totalRatings', 1);
      expect(response.body).toHaveProperty('averageRating', 4);
    });

    it('should return zeros if rating does not exist', async () => {
      const response = await request(app)
        .get('/api/ratings/99999')
        .set('Authorization', `Bearer ${testToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('userRating', 0);
      expect(response.body).toHaveProperty('totalRatings', 0);
      expect(response.body).toHaveProperty('averageRating', 0);
    });

    it('should return aggregate ratings without authentication', async () => {
      const response = await request(app)
        .get('/api/ratings/550');

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('userRating', 0);
      expect(response.body).toHaveProperty('averageRating');
      expect(response.body).toHaveProperty('totalRatings');
    });
  });
});
