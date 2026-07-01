# ============================================================
# Namespace and Its Types in Python
# ============================================================

# INTERVIEW ANSWER:
# "Namespace is a container that maps names to objects. It prevents
#  naming conflicts. Python has 4 types: Local, Enclosing, Global, Built-in.
#  Python follows LEGB rule to resolve names."

# ============================================================
# LEGB Rule (search order):
# L - Local (inside current function)
# E - Enclosing (outer function in nested)
# G - Global (module level)
# B - Built-in (Python built-in names)
# ============================================================

# Built-in namespace
print(len([1, 2, 3]))  # len is built-in

# Global namespace
x = "Global"

def outer():
    # Enclosing namespace
    y = "Enclosing"

    def inner():
        # Local namespace
        z = "Local"
        print(f"Local: {z}")
        print(f"Enclosing: {y}")
        print(f"Global: {x}")
        print(f"Built-in: {len([1,2])}")

    inner()

outer()

# ============================================================
# LEGB Resolution Example
# ============================================================

print("\n=== LEGB Demo ===")
name = "Global Name"

def func():
    name = "Local Name"  # Ye use hoga (Local > Global)
    print(name)

func()        # Local Name
print(name)   # Global Name

# ============================================================
# Checking namespaces
# ============================================================

print(f"\nGlobal names: {list(globals().keys())[:5]}...")
def demo():
    a = 10
    b = 20
    print(f"Local names: {locals()}")

demo()
