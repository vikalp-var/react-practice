# ============================================================
# How to Read Multiple Values from Single Input - split()
# ============================================================

# INTERVIEW ANSWER:
# "We use input().split() to read multiple values from a single input.
#  split() breaks a string by spaces (or any delimiter) into a list.
#  Then we can use map() to convert them to required data type."

# ============================================================
# Example 1: Basic split
# ============================================================

text = "Hello World Python"
words = text.split()  # Default: space se split
print(f"Split: {words}")  # ['Hello', 'World', 'Python']

# ============================================================
# Example 2: Split with delimiter
# ============================================================

csv_data = "apple,banana,cherry"
fruits = csv_data.split(",")
print(f"CSV split: {fruits}")  # ['apple', 'banana', 'cherry']

# ============================================================
# Example 3: Multiple input values
# ============================================================

# a, b = input("Enter two numbers: ").split()
# Simulating input:
user_input = "10 20"
a, b = user_input.split()
print(f"\na = {a}, b = {b}")  # strings!

# Convert to int using map
a, b = map(int, user_input.split())
print(f"a = {a}, b = {b}, sum = {a + b}")

# ============================================================
# Example 4: Read list of numbers
# ============================================================

numbers_input = "1 2 3 4 5"
numbers = list(map(int, numbers_input.split()))
print(f"\nNumbers: {numbers}")  # [1, 2, 3, 4, 5]

# ============================================================
# Example 5: Multiple values different types
# ============================================================

data = "Rahul 25 Delhi"
name, age, city = data.split()
age = int(age)
print(f"\nName: {name}, Age: {age}, City: {city}")

# ============================================================
# Key Points:
# - split() → string ko list mein todta hai
# - split(",") → comma se split
# - map(int, ...) → saare elements ko int mein convert
# - a, b = input().split() → 2 values ek line mein
# ============================================================
