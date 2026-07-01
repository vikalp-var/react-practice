# ============================================================
# List Comprehension vs Dict Comprehension - Complete Guide
# ============================================================

# ============================================================
# INTERVIEW ANSWER:
# ============================================================
# "List comprehension creates a new list by applying an expression
#  to each item in an iterable, using [] brackets.
#  Dict comprehension creates a new dictionary by generating
#  key-value pairs from an iterable, using {} brackets with a colon.
#  Both are concise, readable one-liner alternatives to for loops."
# ============================================================

# ============================================================
# DEFINITION:
# ============================================================
# List Comprehension:
#   Ek one-liner tarika hai jisse hum ek nayi list bana sakte hain
#   kisi existing iterable se — filter aur transform karke.
#   Syntax: [expression for item in iterable if condition]
#
# Dict Comprehension:
#   Ek one-liner tarika hai jisse hum ek nayi dictionary bana sakte hain
#   jismein key:value pairs hote hain.
#   Syntax: {key: value for item in iterable if condition}
# ============================================================


# ============================================================
# KEY DIFFERENCES (Table Format):
# ============================================================
# | Feature           | List Comprehension      | Dict Comprehension        |
# |-------------------|-------------------------|---------------------------|
# | Brackets          | [] (square brackets)    | {} (curly brackets)       |
# | Output            | List                    | Dictionary                |
# | Syntax            | [expr for x in iter]    | {key:val for x in iter}   |
# | Stores            | Single values           | Key-Value pairs           |
# | Duplicate         | Allowed                 | Keys must be unique       |
# | Access            | By index (list[0])      | By key (dict["name"])     |
# ============================================================


print("=" * 60)
print("LIST COMPREHENSION EXAMPLES")
print("=" * 60)

# ============================================================
# 1. Basic List Comprehension
# ============================================================

# Normal way (for loop)
squares_normal = []
for i in range(1, 6):
    squares_normal.append(i ** 2)
print(f"Normal way: {squares_normal}")

# List Comprehension way (one-liner)
squares = [i ** 2 for i in range(1, 6)]
print(f"List Comprehension: {squares}")
# Output: [1, 4, 9, 16, 25]

print("\n" + "-" * 40)

# ============================================================
# 2. List Comprehension with Condition (Filter)
# ============================================================

# Sirf even numbers nikalo
even_numbers = [x for x in range(1, 11) if x % 2 == 0]
print(f"Even numbers: {even_numbers}")
# Output: [2, 4, 6, 8, 10]

# Sirf 3 se bade numbers
greater_than_3 = [x for x in range(1, 11) if x > 3]
print(f"Greater than 3: {greater_than_3}")
# Output: [4, 5, 6, 7, 8, 9, 10]

print("\n" + "-" * 40)

# ============================================================
# 3. List Comprehension with if-else
# ============================================================

# Even/Odd label lagao
labels = ["Even" if x % 2 == 0 else "Odd" for x in range(1, 6)]
print(f"Labels: {labels}")
# Output: ['Odd', 'Even', 'Odd', 'Even', 'Odd']

print("\n" + "-" * 40)

# ============================================================
# 4. List Comprehension with String
# ============================================================

name = "Python"
letters = [char.upper() for char in name]
print(f"Letters: {letters}")
# Output: ['P', 'Y', 'T', 'H', 'O', 'N']

# Words ki length nikalo
words = ["apple", "banana", "cherry"]
lengths = [len(w) for w in words]
print(f"Lengths: {lengths}")
# Output: [5, 6, 6]

print("\n" + "-" * 40)

# ============================================================
# 5. Nested List Comprehension
# ============================================================

# 2D matrix banana
matrix = [[j for j in range(1, 4)] for i in range(3)]
print(f"Matrix: {matrix}")
# Output: [[1, 2, 3], [1, 2, 3], [1, 2, 3]]

# Flatten a 2D list
matrix2 = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
flat = [num for row in matrix2 for num in row]
print(f"Flat list: {flat}")
# Output: [1, 2, 3, 4, 5, 6, 7, 8, 9]


print("\n" + "=" * 60)
print("DICT COMPREHENSION EXAMPLES")
print("=" * 60)

# ============================================================
# 6. Basic Dict Comprehension
# ============================================================

# Normal way (for loop)
squares_dict_normal = {}
for i in range(1, 6):
    squares_dict_normal[i] = i ** 2
print(f"Normal way: {squares_dict_normal}")

# Dict Comprehension way (one-liner)
squares_dict = {i: i ** 2 for i in range(1, 6)}
print(f"Dict Comprehension: {squares_dict}")
# Output: {1: 1, 2: 4, 3: 9, 4: 16, 5: 25}

print("\n" + "-" * 40)

# ============================================================
# 7. Dict Comprehension with Condition
# ============================================================

# Sirf even numbers ka square
even_squares = {x: x ** 2 for x in range(1, 11) if x % 2 == 0}
print(f"Even squares: {even_squares}")
# Output: {2: 4, 4: 16, 6: 36, 8: 64, 10: 100}

print("\n" + "-" * 40)

# ============================================================
# 8. Dict Comprehension - List se Dictionary banana
# ============================================================

fruits = ["apple", "banana", "cherry"]
fruit_length = {fruit: len(fruit) for fruit in fruits}
print(f"Fruit lengths: {fruit_length}")
# Output: {'apple': 5, 'banana': 6, 'cherry': 6}

print("\n" + "-" * 40)

# ============================================================
# 9. Dict Comprehension - Two Lists se Dictionary
# ============================================================

keys = ["name", "age", "city"]
values = ["Rahul", 25, "Delhi"]
my_dict = {k: v for k, v in zip(keys, values)}
print(f"From two lists: {my_dict}")
# Output: {'name': 'Rahul', 'age': 25, 'city': 'Delhi'}

print("\n" + "-" * 40)

# ============================================================
# 10. Dict Comprehension - Swap Keys and Values
# ============================================================

original = {"a": 1, "b": 2, "c": 3}
swapped = {v: k for k, v in original.items()}
print(f"Original: {original}")
print(f"Swapped:  {swapped}")
# Output: {1: 'a', 2: 'b', 3: 'c'}

print("\n" + "-" * 40)

# ============================================================
# 11. Dict Comprehension with if-else
# ============================================================

numbers = range(1, 11)
result = {x: ("Even" if x % 2 == 0 else "Odd") for x in numbers}
print(f"Even/Odd dict: {result}")
# Output: {1: 'Odd', 2: 'Even', 3: 'Odd', ...}

print("\n" + "-" * 40)

# ============================================================
# 12. Nested Dict Comprehension
# ============================================================

students = {"Rahul": 85, "Priya": 92, "Amit": 78}
grade_dict = {name: ("Pass" if marks >= 80 else "Fail") for name, marks in students.items()}
print(f"Grades: {grade_dict}")
# Output: {'Rahul': 'Pass', 'Priya': 'Pass', 'Amit': 'Fail'}


print("\n" + "=" * 60)
print("SIDE BY SIDE COMPARISON")
print("=" * 60)

# ============================================================
# 13. Same data - List vs Dict
# ============================================================

numbers = [1, 2, 3, 4, 5]

# List Comprehension - sirf values
list_result = [x * 2 for x in numbers]
print(f"List: {list_result}")
# Output: [2, 4, 6, 8, 10]

# Dict Comprehension - key:value pairs
dict_result = {x: x * 2 for x in numbers}
print(f"Dict: {dict_result}")
# Output: {1: 2, 2: 4, 3: 6, 4: 8, 5: 10}

print("\n" + "=" * 60)

# ============================================================
# SUMMARY:
# ============================================================
# List Comprehension:  [expression for item in iterable if condition]
# Dict Comprehension:  {key: value for item in iterable if condition}
#
# - List = ordered collection of values → access by index
# - Dict = key-value pairs → access by key
# - Dono mein for loop + condition use hota hai
# - Dono normal loop se fast aur readable hain
# - List mein [] use hota hai, Dict mein {} with colon (:)
# ============================================================
