# ============================================================
# Ternary Operator in Python
# ============================================================

# INTERVIEW ANSWER:
# "Ternary operator is a one-line shortcut for if-else statement.
#  Syntax: value_if_true if condition else value_if_false
#  It makes code more concise and readable for simple conditions."

# ============================================================
# Syntax: result = value1 if condition else value2
# ============================================================

# Normal if-else
age = 20
if age >= 18:
    status = "Adult"
else:
    status = "Minor"
print(f"Normal: {status}")

# Ternary Operator (same kaam, one line)
age = 20
status = "Adult" if age >= 18 else "Minor"
print(f"Ternary: {status}")

# ============================================================
# More Examples
# ============================================================

# Even or Odd
num = 7
result = "Even" if num % 2 == 0 else "Odd"
print(f"\n{num} is {result}")

# Max of two numbers
a, b = 10, 20
max_val = a if a > b else b
print(f"Max of {a},{b} = {max_val}")

# Pass or Fail
marks = 65
grade = "Pass" if marks >= 40 else "Fail"
print(f"Marks {marks}: {grade}")

# Nested Ternary (avoid in real code)
marks = 85
grade = "A" if marks >= 80 else "B" if marks >= 60 else "C"
print(f"Grade: {grade}")
