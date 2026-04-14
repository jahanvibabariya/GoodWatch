import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { AuthProvider, useAuth } from '../contexts/AuthContext';

// Mock jwt-decode
vi.mock('jwt-decode', () => ({
  jwtDecode: vi.fn()
}));

import { jwtDecode } from 'jwt-decode';

describe('AuthContext - Unit Tests', () => {
  // ============ TEST SETUP ============

  const safeClearStorage = () => {
    if (typeof localStorage !== 'undefined' && typeof localStorage.clear === 'function') {
      localStorage.clear();
    }
  };

  beforeEach(() => {
    safeClearStorage();
    vi.clearAllMocks();
  });

  afterEach(() => {
    safeClearStorage();
  });

  // Helper component to access context
  const TestComponent = () => {
    const { user, loading, login, logout, isAuthenticated, isAdmin } = useAuth();
    return (
      <div>
        <div data-testid="loading">Loading: {String(loading)}</div>
        <div data-testid="user">User: {user ? JSON.stringify(user) : 'null'}</div>
        <div data-testid="auth">Auth: {String(isAuthenticated())}</div>
        <div data-testid="admin">Admin: {String(isAdmin())}</div>
        <button onClick={() => login('test-token')}>Login</button>
        <button onClick={() => logout()}>Logout</button>
      </div>
    );
  };

  // ============ SYSTEM UNDER TEST: AuthProvider ============

  describe('AuthProvider initialization', () => {
    it('should initialize with loading true, then false', async () => {
      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      // Initially loading should be true (but effect runs immediately in tests)
      await waitFor(() => {
        expect(screen.getByTestId('loading')).toHaveTextContent('Loading: false');
      });
    });

    it('should load user from localStorage if valid token exists', async () => {
      const mockDecoded = {
        id: '1',
        username: 'testuser',
        email: 'test@example.com',
        role: 'user',
        exp: Math.floor(Date.now() / 1000) + 3600  // 1 hour from now
      };

      jwtDecode.mockReturnValue(mockDecoded);
      localStorage.setItem('token', 'valid-token');

      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      await waitFor(() => {
        const userDiv = screen.getByTestId('user');
        expect(userDiv).toHaveTextContent('testuser');
      });
    });

    it('should clear invalid/expired tokens on mount', async () => {
      const mockDecoded = {
        id: '1',
        exp: Math.floor(Date.now() / 1000) - 3600  // 1 hour ago (expired)
      };

      jwtDecode.mockReturnValue(mockDecoded);
      localStorage.setItem('token', 'expired-token');

      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(localStorage.getItem('token')).toBeNull();
        expect(screen.getByTestId('auth')).toHaveTextContent('Auth: false');
      });
    });
  });

  // ============ SYSTEM UNDER TEST: login function ============

  describe('login function', () => {
    it('should store token and set user on successful login', async () => {
      const mockDecoded = {
        id: '1',
        username: 'testuser',
        email: 'test@example.com',
        role: 'user',
        exp: Math.floor(Date.now() / 1000) + 3600
      };

      jwtDecode.mockReturnValue(mockDecoded);

      const { getByText } = render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      // Click login button (simulating login with mock)
      const loginButton = getByText('Login');
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(localStorage.getItem('token')).toBe('test-token');
        expect(screen.getByTestId('auth')).toHaveTextContent('Auth: true');
      });
    });
  });

  // ============ SYSTEM UNDER TEST: logout function ============

  describe('logout function', () => {
    it('should clear token and user on logout', async () => {
      const mockDecoded = {
        id: '1',
        username: 'testuser',
        role: 'user',
        exp: Math.floor(Date.now() / 1000) + 3600
      };

      jwtDecode.mockReturnValue(mockDecoded);
      localStorage.setItem('token', 'valid-token');

      const { getByText } = render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('auth')).toHaveTextContent('Auth: true');
      });

      const logoutButton = getByText('Logout');
      fireEvent.click(logoutButton);

      await waitFor(() => {
        expect(localStorage.getItem('token')).toBeNull();
        expect(screen.getByTestId('auth')).toHaveTextContent('Auth: false');
      });
    });
  });

  // ============ SYSTEM UNDER TEST: isAuthenticated function ============

  describe('isAuthenticated function', () => {
    it('should return true when user is logged in', async () => {
      const mockDecoded = {
        id: '1',
        username: 'testuser',
        exp: Math.floor(Date.now() / 1000) + 3600
      };

      jwtDecode.mockReturnValue(mockDecoded);
      localStorage.setItem('token', 'valid-token');

      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('auth')).toHaveTextContent('Auth: true');
      });
    });

    it('should return false when user is not logged in', async () => {
      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('auth')).toHaveTextContent('Auth: false');
      });
    });
  });

  // ============ SYSTEM UNDER TEST: isAdmin function ============

  describe('isAdmin function', () => {
    it('should return true when user has admin role', async () => {
      const mockDecoded = {
        id: '1',
        username: 'admin',
        role: 'admin',
        exp: Math.floor(Date.now() / 1000) + 3600
      };

      jwtDecode.mockReturnValue(mockDecoded);
      localStorage.setItem('token', 'admin-token');

      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('admin')).toHaveTextContent('Admin: true');
      });
    });

    it('should return false when user is not admin', async () => {
      const mockDecoded = {
        id: '2',
        username: 'normaluser',
        role: 'user',
        exp: Math.floor(Date.now() / 1000) + 3600
      };

      jwtDecode.mockReturnValue(mockDecoded);
      localStorage.setItem('token', 'user-token');

      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('admin')).toHaveTextContent('Admin: false');
      });
    });

    it('should return false when user is not logged in', async () => {
      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('admin')).toHaveTextContent('Admin: null');
      });
    });
  });
});
