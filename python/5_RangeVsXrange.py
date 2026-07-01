# ============================================================
# Difference Between range() and xrange()
# ============================================================

# INTERVIEW ANSWER:
# "range() in Python 3 returns a range object (lazy evaluation, memory efficient).
#  xrange() existed in Python 2 and did the same thing.
#  In Python 3, xrange() is REMOVED and range() works like xrange().
#  In Python 2, range() returned a full list (used more memory)."

# ============================================================
# | Feature     | range() (Python 2)  | xrange() (Python 2) | range() (Python 3) |
# |-------------|---------------------|----------------------|---------------------|
# | Returns     | List                | xrange object        | range object        |
# | Memory      | High (stores all)   | Low (one at a time)  | Low (one at a time) |
# | Speed       | Slow for large      | Fast                 | Fast                |
# | Exists in   | Python 2 & 3        | Only Python 2        | Python 3            |
# ============================================================

# Python 3 mein sirf range() hai (xrange jaisa kaam karta hai)

import sys

# range() is memory efficient in Python 3
r = range(1000000)
print(f"range(1000000) size: {sys.getsizeof(r)} bytes")  # Very small!

# List banane mein zyada memory lagti hai
l = list(range(1000000))
print(f"list(range(1000000)) size: {sys.getsizeof(l)} bytes")  # Very large!

# range() ke features
print(f"\nrange(1,10): {list(range(1, 10))}")
print(f"range(0,10,2): {list(range(0, 10, 2))}")  # Step of 2
print(f"5 in range(10): {5 in range(10)}")  # Membership check

# ============================================================
# SUMMARY:
# - Python 3 mein sirf range() use karo
# - xrange() Python 2 mein tha, ab exist nahi karta
# - range() lazy hai - sab memory mein nahi rakhta
# - Agar interviewer puche, bolo:
#   "In Python 3, range() replaced xrange(). It returns an immutable
#    sequence object that generates numbers on demand."
# ============================================================
