// Backend utility functions tests
// This is like the Python calculator.py example - testing simple utility functions

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

describe('Authentication Utilities - Unit Tests', () => {
  const JWT_SECRET = 'test-secret';

  // ============ SYSTEM UNDER TEST: bcrypt hashing ============

  describe('Password hashing with bcrypt', () => {
    it('should hash a password', async () => {
      // Arrange
      const password = 'mypassword123';

      // Act
      const hashedPassword = await bcrypt.hash(password, 10);

      // Assert - Similar to self.assertEqual() in Python
      expect(hashedPassword).toBeDefined();
      expect(hashedPassword).not.toBe(password);  // Should be different from original
      expect(hashedPassword.length).toBeGreaterThan(20);  // Bcrypt hash is long
    });

    it('should successfully compare password with hash', async () => {
      // Arrange
      const password = 'mypassword123';
      const hash = await bcrypt.hash(password, 10);

      // Act
      const isMatch = await bcrypt.compare(password, hash);

      // Assert
      expect(isMatch).toBe(true);
    });

    it('should return false when comparing wrong password', async () => {
      // Arrange
      const password = 'mypassword123';
      const wrongPassword = 'differentpassword';
      const hash = await bcrypt.hash(password, 10);

      // Act
      const isMatch = await bcrypt.compare(wrongPassword, hash);

      // Assert - Similar to self.assertFalse() in Python
      expect(isMatch).toBe(false);
    });

    it('should produce different hash for same password each time', async () => {
      // Arrange & Act
      const password = 'test123';
      const hash1 = await bcrypt.hash(password, 10);
      const hash2 = await bcrypt.hash(password, 10);

      // Assert - Bcrypt uses salt so hashes should differ
      expect(hash1).not.toBe(hash2);
      // But both should match the original password
      expect(await bcrypt.compare(password, hash1)).toBe(true);
      expect(await bcrypt.compare(password, hash2)).toBe(true);
    });
  });

  // ============ SYSTEM UNDER TEST: JWT token generation ============

  describe('JWT token generation and verification', () => {
    it('should generate a valid JWT token', async () => {
      // Arrange
      const payload = {
        id: '123',
        username: 'testuser',
        email: 'test@example.com',
        role: 'user'
      };

      // Act
      const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });

      // Assert
      expect(token).toBeDefined();
      expect(typeof token).toBe('string');
      expect(token.split('.').length).toBe(3);  // JWT has 3 parts
    });

    it('should verify and decode a valid token', async () => {
      // Arrange
      const payload = {
        id: '123',
        username: 'testuser',
        email: 'test@example.com'
      };
      const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });

      // Act
      const decoded = jwt.verify(token, JWT_SECRET);

      // Assert
      expect(decoded).toHaveProperty('id', '123');
      expect(decoded).toHaveProperty('username', 'testuser');
      expect(decoded).toHaveProperty('email', 'test@example.com');
    });

    it('should reject invalid token signature', async () => {
      // Arrange
      const token = jwt.sign({ id: '123' }, 'correct-secret', { expiresIn: '7d' });
      const wrongSecret = 'wrong-secret';

      // Act & Assert - Similar to self.assertRaises() in Python
      expect(() => {
        jwt.verify(token, wrongSecret);
      }).toThrow();  // Should throw JsonWebTokenError
    });

    it('should reject expired token', async () => {
      // Arrange
      const token = jwt.sign(
        { id: '123' },
        JWT_SECRET,
        { expiresIn: '-1s' }  // Already expired
      );

      // Act & Assert
      expect(() => {
        jwt.verify(token, JWT_SECRET);
      }).toThrow('jwt expired');
    });

    it('should preserve all payload data in token', async () => {
      // Arrange
      const payload = {
        id: '123',
        username: 'testuser',
        email: 'test@example.com',
        role: 'admin',
        customField: 'customValue',
        nested: { data: 'value' }
      };

      // Act
      const token = jwt.sign(payload, JWT_SECRET);
      const decoded = jwt.verify(token, JWT_SECRET);

      // Assert
      expect(decoded.id).toBe(payload.id);
      expect(decoded.username).toBe(payload.username);
      expect(decoded.customField).toBe(payload.customField);
      expect(decoded.nested.data).toBe(payload.nested.data);
    });
  });

  // ============ SYSTEM UNDER TEST: Token expiration ============

  describe('Token expiration handling', () => {
    it('should add exp claim when expiresIn is specified', async () => {
      // Arrange
      const token = jwt.sign({ id: '123' }, JWT_SECRET, { expiresIn: '24h' });

      // Act
      const decoded = jwt.verify(token, JWT_SECRET);

      // Assert
      expect(decoded).toHaveProperty('exp');
      expect(decoded.exp).toBeGreaterThan(Math.floor(Date.now() / 1000));
    });

    it('should calculate correct expiration time', async () => {
      // Arrange
      const nowSeconds = Math.floor(Date.now() / 1000);
      const token = jwt.sign({ id: '123' }, JWT_SECRET, { expiresIn: '3600s' });  // 1 hour
      const decoded = jwt.verify(token, JWT_SECRET);

      // Assert
      const timeDiff = decoded.exp - nowSeconds;
      expect(timeDiff).toBeGreaterThan(3595);  // Within 5 seconds
      expect(timeDiff).toBeLessThanOrEqual(3600);
    });
  });
});
