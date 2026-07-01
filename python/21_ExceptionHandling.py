# ============================================================
# Exception Handling - Try, Except, Else, Finally
# ============================================================

# INTERVIEW ANSWER:
# "Exception handling prevents program from crashing on errors.
#  try - code that might cause error
#  except - handles the error
#  else - runs if NO error occurred
#  finally - ALWAYS runs (cleanup code)"

# ============================================================
# Basic try-except
# ============================================================

try:
    result = 10 / 0
except ZeroDivisionError:
    print("Cannot divide by zero!")

# ============================================================
# try-except-else-finally
# ============================================================

print("\n=== Full Block ===")
try:
    num = int("25")
    result = 100 / num
except ValueError:
    print("Invalid number!")
except ZeroDivisionError:
    print("Cannot divide by zero!")
else:
    print(f"Success! Result = {result}")  # Ye tab chale jab NO error
finally:
    print("Finally always runs!")  # Ye HAMESHA chalega

# ============================================================
# Multiple Exceptions
# ============================================================

print("\n=== Multiple Exceptions ===")
try:
    my_list = [1, 2, 3]
    print(my_list[10])
except (IndexError, ValueError) as e:
    print(f"Error: {e}")

# ============================================================
# Raise Exception (Khud error throw karo)
# ============================================================

print("\n=== Raise ===")
def check_age(age):
    if age < 0:
        raise ValueError("Age cannot be negative!")
    return f"Age is {age}"

try:
    print(check_age(-5))
except ValueError as e:
    print(f"Caught: {e}")

# ============================================================
# Key Points:
# try     → Code jo fail ho sakta hai
# except  → Error handle karo
# else    → Sirf tab chale jab error NA aaye
# finally → Hamesha chale (file close, cleanup etc.)
# raise   → Khud error throw karo
# ============================================================
