# ============================================================
# Unit Tests in Python
# ============================================================

# INTERVIEW ANSWER:
# "Unit testing means testing individual functions/methods to verify
#  they work correctly. Python has built-in 'unittest' module.
#  We create test classes inheriting unittest.TestCase and use
#  assert methods like assertEqual, assertTrue, assertRaises."

import unittest

# ============================================================
# Function to test
# ============================================================

def add(a, b):
    return a + b

def is_even(n):
    return n % 2 == 0

def divide(a, b):
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a / b

# ============================================================
# Test Class
# ============================================================

class TestMathFunctions(unittest.TestCase):

    def test_add(self):
        self.assertEqual(add(2, 3), 5)
        self.assertEqual(add(-1, 1), 0)
        self.assertEqual(add(0, 0), 0)

    def test_is_even(self):
        self.assertTrue(is_even(4))
        self.assertFalse(is_even(3))

    def test_divide(self):
        self.assertEqual(divide(10, 2), 5)
        self.assertRaises(ValueError, divide, 10, 0)

# ============================================================
# Run tests
# ============================================================

if __name__ == "__main__":
    unittest.main()

# ============================================================
# Common Assert Methods:
# assertEqual(a, b)     → a == b
# assertNotEqual(a, b)  → a != b
# assertTrue(x)         → x is True
# assertFalse(x)        → x is False
# assertRaises(Error)   → Exception raise hona chahiye
# assertIn(a, b)        → a in b
#
# Run: python -m unittest filename.py
# ============================================================
