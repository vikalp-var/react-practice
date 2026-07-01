# ============================================================
# Anonymous Function (Lambda) in Python
# ============================================================

# INTERVIEW ANSWER:
# "Lambda is an anonymous (nameless) function defined in one line.
#  Syntax: lambda arguments: expression. It can have multiple arguments
#  but only ONE expression. Used with map(), filter(), sorted().
#  Normal function uses 'def', lambda uses 'lambda' keyword."

# ============================================================
# | Feature      | Normal Function (def) | Lambda Function         |
# |--------------|----------------------|-------------------------|
# | Name         | Has a name           | Anonymous (no name)     |
# | Syntax       | def func():          | lambda x: x+1          |
# | Body         | Multiple lines       | Single expression only  |
# | Return       | Explicit return      | Implicit return         |
# | Use          | Complex logic        | Small, one-time ops     |
# ============================================================

# --- Normal Function ---
def square(x):
    return x ** 2

# --- Lambda (same kaam) ---
square_lambda = lambda x: x ** 2

print(f"Normal: {square(5)}")        # 25
print(f"Lambda: {square_lambda(5)}") # 25

# --- Multiple Arguments ---
add = lambda a, b: a + b
print(f"Add: {add(3, 5)}")  # 8

# --- With map() ---
numbers = [1, 2, 3, 4, 5]
doubled = list(map(lambda x: x * 2, numbers))
print(f"\nmap: {doubled}")  # [2, 4, 6, 8, 10]

# --- With filter() ---
even = list(filter(lambda x: x % 2 == 0, numbers))
print(f"filter: {even}")  # [2, 4]

# --- With sorted() ---
students = [("Rahul", 85), ("Priya", 92), ("Amit", 78)]
sorted_students = sorted(students, key=lambda x: x[1])
print(f"sorted: {sorted_students}")

# ============================================================
# Key Points:
# - lambda = one-line anonymous function
# - Only single expression (no if-else block, no loops)
# - Best with map(), filter(), sorted()
# - Don't overuse - if complex, use def
# ============================================================
