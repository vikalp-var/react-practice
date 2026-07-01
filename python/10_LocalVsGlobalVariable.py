# ============================================================
# Local Variable vs Global Variable
# ============================================================

# INTERVIEW ANSWER:
# "Local variable is defined inside a function and accessible only within it.
#  Global variable is defined outside all functions and accessible everywhere.
#  To modify a global variable inside a function, use the 'global' keyword."

# ============================================================
# | Feature     | Local Variable          | Global Variable          |
# |-------------|-------------------------|--------------------------|
# | Scope       | Inside function only    | Entire program           |
# | Defined     | Inside function         | Outside all functions    |
# | Lifetime    | Function execution      | Program lifetime         |
# | Access      | Only in that function   | Anywhere                 |
# ============================================================

# --- Global Variable ---
name = "Python"  # Global

def greet():
    print(f"Hello {name}")  # Global access ho raha hai

greet()
print(f"Outside: {name}")

# --- Local Variable ---
def my_function():
    x = 10  # Local - sirf isi function mein
    print(f"Inside: x = {x}")

my_function()
# print(x)  # ERROR! x is not defined (local hai)

# --- global keyword ---
print("\n=== global keyword ===")
counter = 0  # Global

def increment():
    global counter  # Bina global ke modify nahi kar sakte
    counter += 1
    print(f"Inside: counter = {counter}")

increment()
increment()
print(f"Outside: counter = {counter}")  # 2

# --- Same name, different scope ---
print("\n=== Same name ===")
msg = "Global msg"

def test():
    msg = "Local msg"  # Ye alag variable hai
    print(f"Inside: {msg}")

test()
print(f"Outside: {msg}")  # Global wala unchanged
