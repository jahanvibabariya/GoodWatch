import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

const { mockApi } = vi.hoisted(() => ({
  mockApi: {
    post: vi.fn(),
    get: vi.fn(),
    interceptors: {
      request: { use: vi.fn() }
    }
  }
}));

vi.mock('axios', () => ({
  default: {
    create: vi.fn(() => mockApi)
  }
}));

import * as apiModule from '../api';

describe('Authentication API - Unit Tests', () => {
  // ============ TEST SETUP ============

  beforeEach(() => {
    mockApi.post.mockReset();
    mockApi.get.mockReset();
    mockApi.interceptors.request.use.mockReset();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  // ============ SYSTEM UNDER TEST: registerUser ============

  describe('registerUser', () => {
    it('should successfully register a new user', async () => {
      // Arrange
      const userData = {
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123'
      };

      const mockResponse = {
        token: 'jwt-token-123',
        user: {
          id: '1',
          username: 'testuser',
          email: 'test@example.com',
          role: 'user'
        }
      };

      mockApi.post.mockResolvedValue({ data: mockResponse });

      // Act
      const result = await apiModule.registerUser(userData);

      // Assert
      expect(result).toEqual(mockResponse);
      expect(mockApi.post).toHaveBeenCalledWith('/auth/register', userData);
    });

    it('should throw error when registration fails', async () => {
      const userData = {
        username: 'testuser',
        email: 'test@example.com',
        password: 'pass'
      };

      mockApi.post.mockRejectedValue(
        new Error('User already exists')
      );

      await expect(apiModule.registerUser(userData)).rejects.toThrow('User already exists');
    });

    it('should handle validation errors from server', async () => {
      mockApi.post.mockRejectedValue({
        response: {
          data: {
            message: 'Email already registered'
          }
        }
      });

      await expect(apiModule.registerUser({})).rejects.toThrow('Email already registered');
    });
  });

  // ============ SYSTEM UNDER TEST: loginUser ============

  describe('loginUser', () => {
    it('should successfully login with valid credentials', async () => {
      // Arrange
      const credentials = {
        email: 'test@example.com',
        password: 'password123'
      };

      const mockResponse = {
        token: 'jwt-token-123',
        user: {
          id: '1',
          username: 'testuser',
          email: 'test@example.com',
          role: 'user'
        }
      };

      mockApi.post.mockResolvedValue({ data: mockResponse });

      // Act
      const result = await apiModule.loginUser(credentials);

      // Assert
      expect(result).toEqual(mockResponse);
      expect(result.token).toBeDefined();
      expect(mockApi.post).toHaveBeenCalledWith('/auth/login', credentials);
    });

    it('should throw error with invalid credentials', async () => {
      mockApi.post.mockRejectedValue({
        response: {
          data: {
            message: 'Invalid credentials'
          }
        }
      });

      await expect(
        apiModule.loginUser({
          email: 'test@example.com',
          password: 'wrongpass'
        })
      ).rejects.toThrow('Invalid credentials');
    });

    it('should throw error when no credentials provided', async () => {
      mockApi.post.mockRejectedValue(
        new Error('Login failed')
      );

      await expect(apiModule.loginUser({})).rejects.toThrow('Login failed');
    });
  });

  // ============ SYSTEM UNDER TEST: rateMovie ============

  describe('rateMovie', () => {
    it('should successfully rate a movie', async () => {
      const mockResponse = {
        success: true,
        rating: { movieId: 550, rating: 5, userId: '1' }
      };

      mockApi.post.mockResolvedValue({ data: mockResponse });

      const result = await apiModule.rateMovie(550, 5);

      expect(result).toEqual(mockResponse);
      expect(mockApi.post).toHaveBeenCalledWith('/ratings', {
        movieId: 550,
        rating: 5
      });
    });

    it('should convert movieId to number', async () => {
      mockApi.post.mockResolvedValue({ data: { success: true } });

      await apiModule.rateMovie('550', 4);

      expect(mockApi.post).toHaveBeenCalledWith('/ratings', {
        movieId: 550,  // Should be number, not string
        rating: 4
      });
    });

    it('should throw error when rating fails', async () => {
      mockApi.post.mockRejectedValue(
        new Error('Failed to rate movie')
      );

      await expect(apiModule.rateMovie(550, 6)).rejects.toThrow('Failed to rate movie');
    });
  });

  // ============ SYSTEM UNDER TEST: getMovieRating ============

  describe('getMovieRating', () => {
    it('should return user rating for a movie', async () => {
      const mockRating = { movieId: 550, rating: 5 };

      mockApi.get.mockResolvedValue({ data: mockRating });

      const result = await apiModule.getMovieRating(550);

      expect(result).toEqual(mockRating);
      expect(mockApi.get).toHaveBeenCalledWith('/ratings/550');
    });

    it('should return null when no rating exists', async () => {
      mockApi.get.mockRejectedValue(new Error('Not found'));

      const result = await apiModule.getMovieRating(999);

      expect(result).toBeNull();
    });
  });
});
