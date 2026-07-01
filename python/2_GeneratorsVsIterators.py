# ============================================================
# Difference Between Generators and Iterators
# ============================================================

# INTERVIEW ANSWER:
# "Iterator is an object that implements __iter__() and __next__() methods.
#  Generator is a simpler way to create iterators using 'yield' keyword.
#  Generator automatically implements iterator protocol.
#  Generator uses less memory because it generates values on-the-fly (lazy evaluation)."

# ============================================================
# | Feature      | Iterator                  | Generator               |
# |--------------|---------------------------|-------------------------|
# | Creation     | Class with __iter__,__next__| Function with yield    |
# | Memory       | Stores all values         | One value at a time     |
# | Syntax       | Complex (class based)     | Simple (function based) |
# | Performance  | Slower                    | Faster                  |
# ============================================================

# --- ITERATOR Example ---
class MyIterator:
    def __init__(self, limit):
        self.limit = limit
        self.current = 0

    def __iter__(self):
        return self

    def __next__(self):
        if self.current >= self.limit:
            raise StopIteration
        self.current += 1
        return self.current

print("Iterator:")
for num in MyIterator(5):
    print(num, end=" ")  # 1 2 3 4 5

# --- GENERATOR Example (same kaam, simple code) ---
def my_generator(limit):
    current = 0
    while current < limit:
        current += 1
        yield current  # yield = value return karo aur pause ho jao

print("\n\nGenerator:")
for num in my_generator(5):
    print(num, end=" ")  # 1 2 3 4 5

# --- Memory Difference ---
import sys

# List (sab memory mein)
my_list = [x for x in range(10000)]
print(f"\n\nList size: {sys.getsizeof(my_list)} bytes")

# Generator (ek ek karke)
my_gen = (x for x in range(10000))
print(f"Generator size: {sys.getsizeof(my_gen)} bytes")  # Bahut kam!
