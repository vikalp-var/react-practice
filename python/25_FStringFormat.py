# ============================================================
# F-string and format() in Python
# ============================================================

# INTERVIEW ANSWER:
# "F-string (f'') is the fastest and most readable way to format strings
#  in Python 3.6+. format() method uses {} placeholders. % operator is
#  the oldest method. F-string is recommended for modern Python."

# ============================================================
# Method 1: F-string (Python 3.6+) - BEST
# ============================================================

name = "Rahul"
age = 25

print(f"Name: {name}, Age: {age}")
print(f"Sum: {5 + 3}")
print(f"Upper: {name.upper()}")
print(f"Float: {3.14159:.2f}")  # 2 decimal places
print(f"Padding: {name:>10}")   # Right align

# ============================================================
# Method 2: .format() method
# ============================================================

print("\n=== format() ===")
print("Name: {}, Age: {}".format(name, age))
print("Name: {0}, Age: {1}".format(name, age))
print("Name: {n}, Age: {a}".format(n=name, a=age))

# ============================================================
# Method 3: % operator (old style)
# ============================================================

print("\n=== % operator ===")
print("Name: %s, Age: %d" % (name, age))
print("Float: %.2f" % 3.14159)

# ============================================================
# F-string with expressions
# ============================================================

print("\n=== F-string tricks ===")
items = ["apple", "banana"]
print(f"Items: {len(items)}")
print(f"{'Yes' if age >= 18 else 'No'}")
print(f"{1000000:,}")  # 1,000,000 (comma separator)

# ============================================================
# SUMMARY: Use f-string! Fast, readable, powerful
# ============================================================
