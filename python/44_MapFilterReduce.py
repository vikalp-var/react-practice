# ============================================================
# Map, Filter and Reduce in Python
# ============================================================

# INTERVIEW ANSWER:
# "map() applies a function to every item in iterable and returns map object.
#  filter() filters items based on a condition (returns True items).
#  reduce() applies function cumulatively to reduce list to single value.
#  map/filter are built-in, reduce needs 'from functools import reduce'."

# ============================================================
# MAP - Apply function to all items
# ============================================================

print("=== MAP ===")
numbers = [1, 2, 3, 4, 5]

# Square of all numbers
squared = list(map(lambda x: x**2, numbers))
print(f"Squared: {squared}")  # [1, 4, 9, 16, 25]

# String to uppercase
names = ["rahul", "priya", "amit"]
upper = list(map(str.upper, names))
print(f"Upper: {upper}")  # ['RAHUL', 'PRIYA', 'AMIT']

# ============================================================
# FILTER - Keep items that match condition
# ============================================================

print("\n=== FILTER ===")
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# Even numbers only
even = list(filter(lambda x: x % 2 == 0, numbers))
print(f"Even: {even}")  # [2, 4, 6, 8, 10]

# Names longer than 4 chars
names = ["Rahul", "Jo", "Priyanka", "Amit"]
long_names = list(filter(lambda x: len(x) > 4, names))
print(f"Long names: {long_names}")  # ['Rahul', 'Priyanka']

# ============================================================
# REDUCE - Reduce to single value
# ============================================================

print("\n=== REDUCE ===")
from functools import reduce

numbers = [1, 2, 3, 4, 5]

# Sum of all
total = reduce(lambda a, b: a + b, numbers)
print(f"Sum: {total}")  # 15

# Max value
maximum = reduce(lambda a, b: a if a > b else b, numbers)
print(f"Max: {maximum}")  # 5

# How reduce works: reduce(f, [1,2,3,4])
# Step 1: f(1, 2) = 3
# Step 2: f(3, 3) = 6
# Step 3: f(6, 4) = 10

# ============================================================
# Key Points:
# map(func, iterable)    → transform all items
# filter(func, iterable) → keep matching items
# reduce(func, iterable) → combine to one value
# All return iterators (use list() to see values)
# ============================================================
