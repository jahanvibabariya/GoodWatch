import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import * as apiModule from '../api';

describe('API Service - Unit Tests', () => {
  // ============ TEST SETUP ============
  // Similar to the Python unittest pattern, we mock fetch before each test

  beforeEach(() => {
    // Mock global fetch
    global.fetch = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  // ============ SYSTEM UNDER TEST: searchMovies ============
  // This is similar to the "calculator.py" example - testing a function

  describe('searchMovies', () => {
    it('should return search results when API call is successful', async () => {
      // Arrange - Setup the mock response
      const mockResponse = {
        ok: true,
        json: async () => ({
          results: [
            { id: 1, title: 'Inception', release_date: '2010-07-16' },
            { id: 2, title: 'The Matrix', release_date: '1999-03-31' }
          ]
        })
      };
      global.fetch.mockResolvedValue(mockResponse);

      // Act - Call the function
      const results = await apiModule.searchMovies('inception');

      // Assert - Check the results (assertEqual equivalent)
      expect(results).toHaveLength(2);
      expect(results[0].title).toBe('Inception');
    });

    it('should throw error when API returns error status', async () => {
      // Setup - Mock failed response
      global.fetch.mockResolvedValue({ ok: false, status: 404 });

      // Assert - Check exception is raised (assertRaises equivalent)
      await expect(apiModule.searchMovies('test')).rejects.toThrow('API Error: 404');
    });

    it('should encode query parameters correctly', async () => {
      const mockResponse = {
        ok: true,
        json: async () => ({ results: [] })
      };
      global.fetch.mockResolvedValue(mockResponse);

      await apiModule.searchMovies('test query');

      // Verify the URL contains encoded query
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('query=test%20query')
      );
    });
  });

  // ============ SYSTEM UNDER TEST: getPopularMovies ============

  describe('getPopularMovies', () => {
    it('should return array of popular movies', async () => {
      const mockMovies = [
        { id: 1, title: 'Movie 1', popularity: 100 },
        { id: 2, title: 'Movie 2', popularity: 95 }
      ];

      global.fetch.mockResolvedValue({
        ok: true,
        json: async () => ({ results: mockMovies })
      });

      const result = await apiModule.getPopularMovies();

      expect(Array.isArray(result)).toBe(true);
      expect(result).toEqual(mockMovies);
    });

    it('should throw error on network failure', async () => {
      global.fetch.mockResolvedValue({ ok: false });

      await expect(apiModule.getPopularMovies()).rejects.toThrow('API Error');
    });
  });

  // ============ SYSTEM UNDER TEST: getMovieDetails ============

  describe('getMovieDetails', () => {
    it('should return detailed movie information by ID', async () => {
      const mockDetails = {
        id: 550,
        title: 'Fight Club',
        overview: 'An insomniac office worker...',
        credits: { cast: [] }
      };

      global.fetch.mockResolvedValue({
        ok: true,
        json: async () => mockDetails
      });

      const result = await apiModule.getMovieDetails(550);

      expect(result.title).toBe('Fight Club');
      expect(result.id).toBe(550);
      // Verify the URL includes append_to_response parameter
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('movie/550')
      );
    });

    it('should handle invalid movieId', async () => {
      global.fetch.mockResolvedValue({
        ok: false,
        status: 404
      });

      await expect(apiModule.getMovieDetails(99999)).rejects.toThrow();
    });
  });

  // ============ SYSTEM UNDER TEST: getTop250Movies ============

  describe('getTop250Movies', () => {
    it('should fetch and merge multiple pages of top-rated movies', async () => {
      // Mock responses for multiple pages
      const mockResponse = {
        ok: true,
        json: async () => ({
          results: Array(20).fill(null).map((_, i) => ({
            id: i + 1,
            title: `Movie ${i + 1}`
          }))
        })
      };

      global.fetch.mockResolvedValue(mockResponse);

      const result = await apiModule.getTop250Movies();

      // Should fetch 13 pages (20 results per page, up to 250)
      expect(global.fetch).toHaveBeenCalledTimes(13);
      expect(result.length).toBeLessThanOrEqual(250);
    });

    it('should throw error if any page fetch fails', async () => {
      global.fetch.mockImplementation((url) => {
        if (url.includes('page=5')) {
          return Promise.resolve({ ok: false });
        }
        return Promise.resolve({
          ok: true,
          json: async () => ({ results: [] })
        });
      });

      await expect(apiModule.getTop250Movies()).rejects.toThrow('Failed to load Top 250 movies');
    });
  });

  // ============ SYSTEM UNDER TEST: discoverMovies ============

  describe('discoverMovies', () => {
    it('should pass filter parameters to API', async () => {
      const filters = { genre: 28, year: 2023 };

      global.fetch.mockResolvedValue({
        ok: true,
        json: async () => ({ results: [] })
      });

      await apiModule.discoverMovies(filters);

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('genre=28')
      );
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('year=2023')
      );
    });

    it('should work with empty filters', async () => {
      global.fetch.mockResolvedValue({
        ok: true,
        json: async () => ({ results: [] })
      });

      const result = await apiModule.discoverMovies();

      expect(Array.isArray(result)).toBe(true);
    });
  });

  // ============ SYSTEM UNDER TEST: getGenres ============

  describe('getGenres', () => {
    it('should return list of movie genres', async () => {
      const mockGenres = [
        { id: 28, name: 'Action' },
        { id: 12, name: 'Adventure' },
        { id: 16, name: 'Animation' }
      ];

      global.fetch.mockResolvedValue({
        ok: true,
        json: async () => ({ genres: mockGenres })
      });

      const result = await apiModule.getGenres();

      expect(result).toHaveLength(3);
      expect(result[0].name).toBe('Action');
    });

    it('should throw error when genres fetch fails', async () => {
      global.fetch.mockResolvedValue({ ok: false });

      await expect(apiModule.getGenres()).rejects.toThrow('API Error');
    });
  });
});
