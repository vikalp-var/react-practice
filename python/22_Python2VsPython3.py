# ============================================================
# Difference Between Python 2 and Python 3
# ============================================================

# INTERVIEW ANSWER:
# "Python 3 is the current version. Key differences:
#  print is a function in Py3, statement in Py2.
#  Integer division returns float in Py3.
#  All strings are Unicode in Py3.
#  range() returns iterator in Py3 (xrange removed).
#  Python 2 reached end-of-life in 2020."

# ============================================================
# | Feature          | Python 2              | Python 3              |
# |------------------|-----------------------|-----------------------|
# | print            | print "hello"         | print("hello")        |
# | Division         | 7/2 = 3              | 7/2 = 3.5             |
# | Strings          | ASCII default         | Unicode default       |
# | Input            | raw_input()           | input()               |
# | range            | range() → list        | range() → iterator    |
# | xrange           | Available             | Removed               |
# | Exception        | except E, e:          | except E as e:        |
# | Support          | End of life (2020)    | Active development    |
# ============================================================

# Python 3 Examples:

# Print is a function
print("Hello World")

# Division returns float
print(7 / 2)    # 3.5
print(7 // 2)   # 3 (floor division)

# Strings are Unicode
name = "नमस्ते"  # Hindi works directly
print(name)

# input() returns string
# age = input("Enter age: ")  # Always returns str in Py3

# SUMMARY: Always use Python 3!
