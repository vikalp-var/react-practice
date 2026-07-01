# ============================================================
# PYTHON INTERVIEW QUESTIONS - BEGINNER LEVEL
# ============================================================

# ============================================================
# Q1: What are Python's key features?
# ============================================================
# ANSWER:
# - Easy to learn (simple syntax)
# - Interpreted language (line by line execute hota hai)
# - Dynamically typed (variable ka type declare nahi karna padta)
# - Object-Oriented and Functional programming support
# - Large standard library
# - Platform independent (Windows, Mac, Linux)

# ============================================================
# Q2: What are Python's data types?
# ============================================================
# Numeric Types
a = 10          # int
b = 3.14        # float
c = 2 + 3j     # complex

# Sequence Types
name = "Python"         # str
numbers = [1, 2, 3]    # list
coords = (10, 20)      # tuple

# Mapping Type
person = {"name": "Rahul", "age": 25}  # dict

# Set Types
unique = {1, 2, 3}     # set
frozen = frozenset([1, 2, 3])  # frozenset

# Boolean
is_active = True       # bool

# None Type
result = None          # NoneType

print(f"int: {type(a)}, float: {type(b)}, complex: {type(c)}")
print(f"str: {type(name)}, list: {type(numbers)}, tuple: {type(coords)}")
print(f"dict: {type(person)}, set: {type(unique)}, bool: {type(is_active)}")

# ============================================================
# Q3: Difference between List and Tuple?
# ============================================================
# | Feature    | List              | Tuple              |
# |------------|-------------------|--------------------|
# | Mutable    | Yes (change kar sakte) | No (immutable)  |
# | Syntax     | [1, 2, 3]        | (1, 2, 3)          |
# | Speed      | Slow              | Fast               |
# | Memory     | More              | Less               |
# | Use case   | Dynamic data      | Fixed data         |

my_list = [1, 2, 3]
my_tuple = (1, 2, 3)

my_list[0] = 10  # Allowed
# my_tuple[0] = 10  # ERROR! Tuples are immutable

print(f"List after change: {my_list}")
print(f"Tuple: {my_tuple}")

# ============================================================
# Q4: What is the difference between == and is?
# ============================================================
# == checks VALUE equality
# is checks IDENTITY (same object in memory)

x = [1, 2, 3]
y = [1, 2, 3]
z = x

print(f"x == y: {x == y}")   # True (same value)
print(f"x is y: {x is y}")   # False (different objects)
print(f"x is z: {x is z}")   # True (same object)

# ============================================================
# Q5: What are mutable and immutable objects?
# ============================================================
# Mutable: list, dict, set (change ho sakte hain)
# Immutable: int, float, str, tuple, frozenset (change nahi ho sakte)

# Immutable example
s = "hello"
# s[0] = "H"  # ERROR! Strings are immutable
s = "Hello"    # Ye naya object banata hai

# Mutable example
lst = [1, 2, 3]
lst[0] = 10   # Allowed!
print(f"Modified list: {lst}")

# ============================================================
# Q6: What is PEP 8?
# ============================================================
# ANSWER:
# "PEP 8 is Python's style guide for writing clean, readable code."
# Rules:
# - 4 spaces indentation (tab nahi)
# - Max line length: 79 characters
# - snake_case for functions and variables
# - PascalCase for classes
# - UPPER_CASE for constants
# - 2 blank lines before/after class definitions

MAX_SIZE = 100          # Constant
my_variable = "hello"   # snake_case

class MyClass:          # PascalCase
    def my_method(self):  # snake_case
        pass

# ============================================================
# Q7: What is type conversion (casting)?
# ============================================================
# Implicit conversion (Python automatically karti hai)
x = 10      # int
y = 3.14    # float
z = x + y   # int -> float automatically
print(f"Implicit: {z}, type: {type(z)}")

# Explicit conversion (humein karna padta hai)
num_str = "100"
num_int = int(num_str)      # str -> int
num_float = float(num_str)  # str -> float
back_str = str(num_int)     # int -> str

print(f"str to int: {num_int}, type: {type(num_int)}")
print(f"str to float: {num_float}, type: {type(num_float)}")

# ============================================================
# Q8: String formatting methods?
# ============================================================
name = "Rahul"
age = 25

# Method 1: f-string (Best - Python 3.6+)
print(f"Name: {name}, Age: {age}")

# Method 2: .format()
print("Name: {}, Age: {}".format(name, age))

# Method 3: % operator (old style)
print("Name: %s, Age: %d" % (name, age))

# ============================================================
# Q9: What are Python's conditional statements?
# ============================================================
marks = 75

if marks >= 90:
    grade = "A+"
elif marks >= 80:
    grade = "A"
elif marks >= 70:
    grade = "B"
elif marks >= 60:
    grade = "C"
else:
    grade = "F"

print(f"Marks: {marks}, Grade: {grade}")

# Ternary operator
status = "Pass" if marks >= 40 else "Fail"
print(f"Status: {status}")

# ============================================================
# Q10: What are Python loops?
# ============================================================
# For loop
print("For loop:")
for i in range(5):
    print(i, end=" ")
print()

# While loop
print("While loop:")
count = 0
while count < 5:
    print(count, end=" ")
    count += 1
print()

# Loop with else (unique to Python!)
print("Loop with else:")
for i in range(3):
    print(i, end=" ")
else:
    print("- Loop completed without break")

# ============================================================
# Q11: What is the difference between append() and extend()?
# ============================================================
list1 = [1, 2, 3]
list2 = [1, 2, 3]

list1.append([4, 5])    # Adds as single element
list2.extend([4, 5])    # Adds each element individually

print(f"append: {list1}")   # [1, 2, 3, [4, 5]]
print(f"extend: {list2}")   # [1, 2, 3, 4, 5]

# ============================================================
# Q12: How to take user input?
# ============================================================
# name = input("Enter your name: ")
# age = int(input("Enter your age: "))  # Convert to int

# Multiple inputs in one line
# a, b = map(int, input("Enter two numbers: ").split())

# ============================================================
# Q13: What are Python's built-in functions?
# ============================================================
numbers = [5, 2, 8, 1, 9, 3]

print(f"len: {len(numbers)}")       # 6
print(f"max: {max(numbers)}")       # 9
print(f"min: {min(numbers)}")       # 1
print(f"sum: {sum(numbers)}")       # 28
print(f"sorted: {sorted(numbers)}") # [1, 2, 3, 5, 8, 9]
print(f"reversed: {list(reversed(numbers))}")

# enumerate - index ke saath iterate
for idx, val in enumerate(numbers):
    print(f"Index {idx}: {val}")

# zip - combine two lists
names = ["A", "B", "C"]
scores = [90, 80, 70]
for name, score in zip(names, scores):
    print(f"{name}: {score}")

# ============================================================
# Q14: What is a function in Python?
# ============================================================
# Function definition
def greet(name, greeting="Hello"):
    """This function greets a person"""
    return f"{greeting}, {name}!"

# Function call
print(greet("Rahul"))
print(greet("Rahul", "Namaste"))

# Function with multiple return values
def calculate(a, b):
    return a + b, a - b, a * b, a / b

add, sub, mul, div = calculate(10, 5)
print(f"Add: {add}, Sub: {sub}, Mul: {mul}, Div: {div}")

# ============================================================
# Q15: What is the difference between del, remove(), and pop()?
# ============================================================
lst = [10, 20, 30, 40, 50]

lst.remove(30)       # Remove by VALUE
print(f"After remove(30): {lst}")   # [10, 20, 40, 50]

popped = lst.pop(1)  # Remove by INDEX, returns removed item
print(f"After pop(1): {lst}, popped: {popped}")  # [10, 40, 50]

del lst[0]           # Remove by INDEX, no return
print(f"After del lst[0]: {lst}")  # [40, 50]

# ============================================================
# SUMMARY - BEGINNER TIPS:
# - Data types yaad rakho (int, str, list, tuple, dict, set)
# - Mutable vs Immutable samjho
# - List methods (append, extend, pop, remove) practice karo
# - String formatting mein f-string use karo
# - == vs is ka difference clear rakho
# - PEP 8 follow karo
# ============================================================
