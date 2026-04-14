# Testing Quick Reference

## Python `unittest` → JavaScript Conversion

| Concept | Python | JavaScript |
|---------|--------|-----------|
| **Import test module** | `import unittest` | `import { test, describe, it, expect }` |
| **Test class** | `class TestCalc(unittest.TestCase):` | `describe('Calc', () => { })` |
| **Test method** | `def test_add(self):` | `it('should add numbers', () => { })` |
| **Setup before test** | `def setUp(self):` | `beforeEach(() => { })` |
| **Cleanup after test** | `def tearDown(self):` | `afterEach(() => { })` |
| **Assert equal** | `self.assertEqual(a, b)` | `expect(a).toBe(b)` |
| **Assert true** | `self.assertTrue(x)` | `expect(x).toBe(true)` |
| **Assert false** | `self.assertFalse(x)` | `expect(x).toBe(false)` |
| **Assert exception** | `self.assertRaises(ValueError):` | `expect(fn).toThrow()` |
| **Run tests** | `python -m unittest` | `npm test` |

## Running Tests

### Frontend
```bash
cd /Users/janvi/Desktop/react/frontend

npm test                  # Run all tests
npm test -- --watch      # Watch mode
npm test:ui              # Visual dashboard
npm test:coverage        # Coverage report
```

### Backend
```bash
cd /Users/janvi/Desktop/react/frontend/backend

npm test                  # Run all tests
npm test:watch           # Watch mode
npm test:coverage        # Coverage report
```

## Test File Locations

### Frontend
- `src/services/__tests__/api.test.js` - TMDB API functions
- `src/services/__tests__/authApi.test.js` - Auth API calls
- `src/__tests__/AuthContext.test.jsx` - Auth Context hook

### Backend
- `backend/__tests__/utils.test.js` - Password & JWT utilities
- `backend/__tests__/auth.integration.test.js` - Auth & Rating endpoints

## Example Test Structure

```javascript
import { describe, it, expect, beforeEach, afterEach } from 'vitest';

describe('Feature Name', () => {
  // Setup before each test
  beforeEach(() => {
    // Reset mocks, clear data
  });

  // Cleanup after each test
  afterEach(() => {
    // Clean up resources
  });

  // Individual test case
  it('should do something specific', async () => {
    // Arrange - Setup
    const input = { data: 'value' };

    // Act - Execute
    const result = await functionToTest(input);

    // Assert - Verify
    expect(result).toBe(expected);
  });

  it('should throw error on invalid input', async () => {
    await expect(functionToTest(null)).rejects.toThrow();
  });
});
```

## Common Assertions

```javascript
// Equality & Truthiness
expect(value).toBe(5);
expect(value).toEqual({ id: 1 });
expect(value).toBeTruthy();
expect(value).toBeFalsy();
expect(value).toBeNull();

// Collections
expect([1, 2, 3]).toHaveLength(3);
expect([1, 2, 3]).toContain(2);
expect({ a: 1 }).toHaveProperty('a');

// Strings
expect(text).toContain('substring');
expect(text).toMatch(/regex/);

// Exceptions
expect(() => throw Error()).toThrow();
expect(() => throw Error()).toThrow('message');

// Async
await expect(promise).resolves.toBe(value);
await expect(promise).rejects.toThrow();

// Functions
expect(fn).toHaveBeenCalled();
expect(fn).toHaveBeenCalledWith(arg);
expect(fn).toHaveBeenCalledTimes(2);
```

## Mocking

```javascript
import { vi } from 'vitest';

// Create mock
const mockFn = vi.fn();
const mockFn = vi.fn(() => 'value');  // With return value
const mockFn = vi.fn(() => Promise.resolve('value'));

// Setup return values
mockFn.mockReturnValue('value');
mockFn.mockResolvedValue('value');      // Promise resolves
mockFn.mockRejectedValue(error);        // Promise rejects

// Verify calls
expect(mockFn).toHaveBeenCalled();
expect(mockFn).toHaveBeenCalledWith(arg1, arg2);
expect(mockFn).toHaveBeenCalledTimes(3);
expect(mockFn).toHaveBeenLastCalledWith(arg);

// Restore all mocks
vi.clearAllMocks();
vi.restoreAllMocks();
```

## Testing Async Code

```javascript
// With async/await
it('should fetch data', async () => {
  const data = await fetchData();
  expect(data).toBeDefined();
});

// With .then()
it('should fetch data', () => {
  return fetchData().then(data => {
    expect(data).toBeDefined();
  });
});

// With waitFor (React)
import { waitFor } from '@testing-library/react';

await waitFor(() => {
  expect(screen.getByText('Loaded')).toBeInTheDocument();
});
```

## Testing React Components

```javascript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

it('should render and handle click', async () => {
  render(<MyComponent />);

  // Find elements
  const button = screen.getByRole('button', { name: /click/i });
  const heading = screen.getByText('Title');

  // Simulate user interaction
  await userEvent.click(button);

  // Assert changes
  expect(button).toHaveTextContent('Clicked');
});
```

## Test Naming Convention

```
✅ Good test names are descriptive:
- should render login form on page load
- should submit form with valid data
- should show error message when email is invalid
- should redirect to home after successful login
- should disable submit button while loading

❌ Bad test names are vague:
- test form
- works
- should work
- checks validation
```

## Coverage Thresholds

Aim for:
| Metric | Target |
|--------|--------|
| Statements | 80%+ |
| Branches | 70%+ |
| Functions | 80%+ |
| Lines | 80%+ |

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Tests timeout | Increase timeout: `it('test', () => {...}, 10000)` |
| Module not found | Clear cache: `rm -rf node_modules && npm install` |
| localStorage undefined | Already handled in `vitest.setup.js` |
| Async test hangs | Make sure to `await` promises |
| Mock not working | Use `vi.fn()` not regular functions |
| Database errors | Start MongoDB: `brew services start mongodb-community` |

## Python unittest Example → JavaScript Conversion

### Python Version (from your document)
```python
# calculator.py
def add(x, y):
    return x + y

# test_calculator.py
import unittest
class TestCalculator(unittest.TestCase):
    def test_add(self):
        self.assertEqual(calculator.add(10, 5), 15)
        self.assertEqual(calculator.add(-1, 1), 0)
```

### JavaScript Version (Vitest)
```javascript
// calculator.js
export const add = (x, y) => x + y;

// calculator.test.js
import { describe, it, expect } from 'vitest';
import { add } from './calculator';

describe('Calculator', () => {
  it('should add two numbers', () => {
    expect(add(10, 5)).toBe(15);
    expect(add(-1, 1)).toBe(0);
  });
});
```

## Full Example: Testing API with Error Handling

```javascript
describe('API Service', () => {
  beforeEach(() => {
    global.fetch = vi.fn();
  });

  it('should fetch data successfully', async () => {
    // Arrange
    const mockData = { id: 1, title: 'Test' };
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => ({ results: [mockData] })
    });

    // Act
    const result = await fetchData();

    // Assert
    expect(result).toEqual([mockData]);
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/data')
    );
  });

  it('should throw error on API failure', async () => {
    // Arrange
    global.fetch.mockResolvedValue({
      ok: false,
      status: 500
    });

    // Act & Assert
    await expect(fetchData()).rejects.toThrow('API Error');
  });
});
```
