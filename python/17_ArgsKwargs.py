# ============================================================
# *args and **kwargs in Python
# ============================================================

# INTERVIEW ANSWER:
# "*args allows a function to accept any number of positional arguments as a tuple.
#  **kwargs allows a function to accept any number of keyword arguments as a dictionary.
#  They make functions flexible to handle variable number of arguments."

# ============================================================
# *args - Multiple positional arguments (tuple mein aate hain)
# ============================================================

def add(*args):
    print(f"args = {args}, type = {type(args)}")
    return sum(args)

print(add(1, 2))          # 3
print(add(1, 2, 3, 4, 5)) # 15

# ============================================================
# **kwargs - Multiple keyword arguments (dict mein aate hain)
# ============================================================

def show_info(**kwargs):
    print(f"kwargs = {kwargs}, type = {type(kwargs)}")
    for key, value in kwargs.items():
        print(f"  {key} = {value}")

print()
show_info(name="Rahul", age=25, city="Delhi")

# ============================================================
# Both together
# ============================================================

def my_func(a, b, *args, **kwargs):
    print(f"\na = {a}")
    print(f"b = {b}")
    print(f"args = {args}")
    print(f"kwargs = {kwargs}")

my_func(1, 2, 3, 4, 5, name="Rahul", age=25)
# a = 1
# b = 2
# args = (3, 4, 5)
# kwargs = {'name': 'Rahul', 'age': 25}

# ============================================================
# Real Use: Flexible function
# ============================================================

def greet(*names):
    for name in names:
        print(f"Hello {name}!")

print()
greet("Rahul", "Priya", "Amit")

# ============================================================
# Order: def func(normal, *args, **kwargs)
# * = tuple, ** = dictionary
# ============================================================
