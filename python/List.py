# ==================== LIST ====================
# List - Mutable (change kar sakte hain), Square brackets [] se banta hai

# List banana
fruits = ["apple", "banana", "mango"]
print("Original List:", fruits)

# Element access
print("First element:", fruits[0])       # apple
print("Last element:", fruits[-1])       # mango

# Element change (mutable hai)
fruits[1] = "orange"
print("After change:", fruits)           # banana → orange

# Add element
fruits.append("grape")
print("After append:", fruits)

# Insert at position
fruits.insert(1, "kiwi")
print("After insert:", fruits)

# Remove element
fruits.remove("mango")
print("After remove:", fruits)

# Pop - last element remove karta hai
fruits.pop()
print("After pop:", fruits)

# Sort
numbers = [5, 2, 8, 1, 9]
numbers.sort()
print("Sorted:", numbers)

# Reverse
numbers.reverse()
print("Reversed:", numbers)

# List length
print("Length:", len(numbers))

# List slicing
print("Slice [1:3]:", numbers[1:3])


# ==================== TUPLE ====================
# Tuple - Immutable (change NAHI kar sakte), Parentheses () se banta hai
# List se FASTER hai

# Tuple banana
colors = ("red", "green", "blue")
print("\nOriginal Tuple:", colors)

# Element access
print("First element:", colors[0])       # red
print("Last element:", colors[-1])       # blue

# ❌ Change nahi kar sakte
# colors[1] = "yellow"   # TypeError aayega!

# Tuple methods (sirf 2 hain)
print("Count of 'red':", colors.count("red"))    # 1
print("Index of 'green':", colors.index("green")) # 1

# Single element tuple (comma zaroori hai)
single = ("hello",)
print("Single tuple:", single)

# Tuple unpacking
a, b, c = colors
print(f"Unpacking: a={a}, b={b}, c={c}")


# ==================== PRACTICAL EXAMPLE ====================

# List — students jo add/remove hote hain
students = ["Rahul", "Priya", "Amit"]
students.append("Neha")
students.remove("Amit")
print("\nStudents:", students)

# Tuple — coordinates jo fix hain
location = (28.6139, 77.2090)   # Delhi lat, long
print("Location:", location)
# location[0] = 30.0           # ❌ Error!

# Tuple as dictionary key (list nahi ban sakta key)
distances = {
    ("Delhi", "Mumbai"): 1400,
    ("Delhi", "Kolkata"): 1500
}
print("Distances:", distances)

# List to Tuple & Tuple to List
my_list = [1, 2, 3]
my_tuple = tuple(my_list)       # (1, 2, 3)
back_to_list = list(my_tuple)   # [1, 2, 3]
print("List to Tuple:", my_tuple)
print("Tuple to List:", back_to_list)


# ==================== KEY DIFFERENCES (List vs Tuple) ====================
# | Feature        | List []           | Tuple ()          |
# |----------------|-------------------|-------------------|
# | Mutable        | ✅ Haan           | ❌ Nahi           |
# | Speed          | Slow              | Fast              |
# | Memory         | Zyada             | Kam               |
# | Methods        | Many              | Only count, index |
# | Use case       | Data badalna ho   | Data fix ho       |
# | Dict key       | ❌ Nahi ban sakta | ✅ Ban sakta hai  |


# ============================================================
# ==================== ALL PYTHON DATA TYPES =================
# ============================================================

# Python me 8 main data types hote hain:

# -------- 1. int (Integer) - Poore numbers --------
age = 25
negative = -10
big_num = 1000000
print("\n===== DATA TYPES =====")
print("int:", age, type(age))            # <class 'int'>

# -------- 2. float (Decimal numbers) --------
price = 99.99
pi = 3.14159
temperature = -40.5
print("float:", price, type(price))      # <class 'float'>

# -------- 3. str (String) - Text --------
name = "Vikas"
message = 'Hello Python!'
multiline = """Ye ek
multiline string hai"""
print("str:", name, type(name))          # <class 'str'>

# String methods
print("Upper:", name.upper())            # VIKAS
print("Lower:", name.lower())            # vikas
print("Length:", len(name))              # 5
print("Replace:", name.replace("V", "B"))# Bikas
print("Split:", "a,b,c".split(","))      # ['a', 'b', 'c']

# -------- 4. bool (Boolean) - True/False --------
is_active = True
is_deleted = False
print("bool:", is_active, type(is_active))  # <class 'bool'>

# Comparison se bool milta hai
print("5 > 3:", 5 > 3)        # True
print("10 == 20:", 10 == 20)   # False

# -------- 5. list (List) - Ordered, Mutable --------
# (Upar detail me explain ho chuka hai)
items = [1, "hello", 3.14, True]
print("list:", items, type(items))

# -------- 6. tuple (Tuple) - Ordered, Immutable --------
# (Upar detail me explain ho chuka hai)
point = (10, 20)
print("tuple:", point, type(point))

# -------- 7. dict (Dictionary) - Key:Value pairs --------
student = {
    "name": "Rahul",
    "age": 20,
    "city": "Delhi"
}
print("dict:", student, type(student))

# Dict methods
print("Keys:", student.keys())
print("Values:", student.values())
print("Get name:", student["name"])
student["marks"] = 95                    # new key add
student["age"] = 21                      # value update
del student["city"]                      # key delete
print("Updated dict:", student)

# -------- 8. set (Set) - Unordered, No duplicates --------
fruits_set = {"apple", "banana", "apple", "mango"}
print("set:", fruits_set, type(fruits_set))  # duplicate hatega

# Set methods
fruits_set.add("grape")
fruits_set.discard("banana")
print("After add/discard:", fruits_set)

# Set operations
a = {1, 2, 3, 4}
b = {3, 4, 5, 6}
print("Union:", a | b)              # {1,2,3,4,5,6}
print("Intersection:", a & b)       # {3,4}
print("Difference:", a - b)         # {1,2}

# -------- BONUS: NoneType --------
result = None
print("NoneType:", result, type(result))  # <class 'NoneType'>


# -------- Type Conversion (Type Casting) --------
# int to float
print("\n===== TYPE CONVERSION =====")
x = 10
print("int to float:", float(x))    # 10.0

# float to int (decimal cut hota hai)
y = 9.8
print("float to int:", int(y))      # 9

# str to int
num_str = "100"
print("str to int:", int(num_str))   # 100

# int to str
num = 50
print("int to str:", str(num))       # "50"

# Check type
print("Type check:", type(num) == int)  # True
print("isinstance:", isinstance(num, int))  # True


# ==================== ALL DATA TYPES SUMMARY ====================
# | Data Type  | Example              | Mutable | Ordered |
# |------------|----------------------|---------|---------|
# | int        | 10, -5, 0           | ❌      | -       |
# | float      | 3.14, -2.5          | ❌      | -       |
# | str        | "hello", 'hi'       | ❌      | ✅      |
# | bool       | True, False         | ❌      | -       |
# | list       | [1, 2, 3]           | ✅      | ✅      |
# | tuple      | (1, 2, 3)           | ❌      | ✅      |
# | dict       | {"a": 1, "b": 2}    | ✅      | ✅      |
# | set        | {1, 2, 3}           | ✅      | ❌      |
# | NoneType   | None                | ❌      | -       |