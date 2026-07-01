# ============================================================
# What are Generators? Explain with Example
# ============================================================

# INTERVIEW ANSWER:
# "Generators are functions that use 'yield' instead of 'return'.
#  They generate values one at a time (lazy evaluation) instead of
#  storing all values in memory. When yield is called, function pauses
#  and resumes from where it left off on next call."

# ============================================================
# Example 1: Simple Generator
# ============================================================

def count_up(limit):
    n = 1
    while n <= limit:
        yield n  # Pause here, return value, resume on next call
        n += 1

gen = count_up(5)
print(next(gen))  # 1
print(next(gen))  # 2
print(next(gen))  # 3

print("\nFull loop:")
for num in count_up(5):
    print(num, end=" ")  # 1 2 3 4 5

# ============================================================
# Example 2: Fibonacci Generator
# ============================================================

def fibonacci(limit):
    a, b = 0, 1
    while a < limit:
        yield a
        a, b = b, a + b

print("\n\nFibonacci:")
for num in fibonacci(50):
    print(num, end=" ")  # 0 1 1 2 3 5 8 13 21 34

# ============================================================
# Example 3: Generator Expression (one-liner)
# ============================================================

squares = (x**2 for x in range(1, 6))  # () = generator, [] = list
print("\n\nSquares:")
for s in squares:
    print(s, end=" ")  # 1 4 9 16 25

# ============================================================
# Why use Generators?
# - Memory efficient (ek waqt mein ek value)
# - Infinite sequences bana sakte ho
# - Large files read karne mein useful
# - yield se function pause/resume hota hai
# ============================================================
