"""
=============================================================
PYTHON INTERVIEW QUESTIONS & ANSWERS (Beginner to Advanced)
Hindi + English (Hinglish) with Real-Life Examples
=============================================================
"""

# ==========================================
# 🟢 BEGINNER LEVEL QUESTIONS
# ==========================================

# ============================================================
# Q1: Python kya hai? Python ki key features kya hain?
# ============================================================
"""
Answer:
Python ek high-level, interpreted, general-purpose programming language hai.
Guido van Rossum ne 1991 mein banaya tha.

Key Features:
1. Easy to learn (Simple syntax - English jaisi)
2. Interpreted (Line by line execute hoti hai, compile nahi karni padti)
3. Dynamically typed (Variable ka type declare nahi karna padta)
4. Object-Oriented + Functional dono support karta hai
5. Huge standard library (Batteries included)
6. Platform independent (Windows, Mac, Linux sab pe chalta hai)

Real-Life Example:
- Instagram, YouTube, Spotify, Dropbox sab Python use karte hain
- Data Science, AI/ML, Web Development, Automation sab mein use hota hai
"""

# Example:
name = "Vikas"  # No need to write: str name = "Vikas"
age = 25        # No need to write: int age = 25
print(f"Hello {name}, age: {age}")


# ============================================================
# Q2: Python mein Data Types kya kya hain?
# ============================================================
"""
Answer:
Python mein built-in data types hain:

1. Numeric Types:
   - int (integers: 1, 2, 100)
   - float (decimal: 3.14, 2.5)
   - complex (complex numbers: 3+4j)

2. Sequence Types:
   - str (strings: "hello")
   - list (ordered, mutable: [1, 2, 3])
   - tuple (ordered, immutable: (1, 2, 3))

3. Set Types:
   - set (unordered, unique: {1, 2, 3})
   - frozenset (immutable set)

4. Mapping Type:
   - dict (key-value pairs: {"name": "Vikas"})

5. Boolean Type:
   - bool (True / False)

6. None Type:
   - NoneType (None - kuch nahi hai)

Real-Life Example:
- List = Shopping cart (items add/remove kar sakte ho)
- Tuple = Aadhar Card number (change nahi hoga)
- Dict = Phone book (name -> number mapping)
- Set = Unique visitors on website
"""

# Examples:
integer_val = 42
float_val = 3.14
string_val = "Python"
list_val = [1, 2, 3, 4, 5]
tuple_val = (10, 20, 30)
dict_val = {"name": "Vikas", "age": 25}
set_val = {1, 2, 3, 3, 4}  # Output: {1, 2, 3, 4} - duplicates remove
bool_val = True
none_val = None

print(type(integer_val))  # <class 'int'>
print(type(list_val))     # <class 'list'>


# ============================================================
# Q3: List vs Tuple vs Set vs Dictionary mein kya difference hai?
# ============================================================
"""
Answer:

| Feature     | List        | Tuple       | Set          | Dictionary     |
|-------------|-------------|-------------|--------------|----------------|
| Syntax      | [1,2,3]     | (1,2,3)     | {1,2,3}      | {"a":1}        |
| Ordered     | Yes         | Yes         | No           | Yes (3.7+)     |
| Mutable     | Yes         | No          | Yes          | Yes            |
| Duplicates  | Yes         | Yes         | No           | Keys: No       |
| Indexed     | Yes         | Yes         | No           | By key         |
| Use Case    | Collection  | Fixed data  | Unique items | Key-Value pair |

Real-Life Example:
- List: Students ki attendance list (add/remove ho sakta hai)
- Tuple: GPS coordinates (latitude, longitude) - fix rehti hain
- Set: Email subscribers (duplicate emails nahi chahiye)
- Dict: Student ka report card (subject -> marks)
"""

# List - Mutable
fruits = ["apple", "banana", "cherry"]
fruits.append("mango")  # Add ho jayega
fruits[0] = "orange"    # Change ho jayega

# Tuple - Immutable
coordinates = (28.6139, 77.2090)  # Delhi coordinates
# coordinates[0] = 30  # ERROR! Tuple mein change nahi kar sakte

# Set - No duplicates
emails = {"a@gmail.com", "b@gmail.com", "a@gmail.com"}
print(emails)  # {'a@gmail.com', 'b@gmail.com'} - duplicate removed

# Dictionary - Key-Value
student = {
    "name": "Rahul",
    "marks": 95,
    "grade": "A+"
}
print(student["name"])  # Rahul


# ============================================================
# Q4: Mutable vs Immutable kya hota hai?
# ============================================================
"""
Answer:
Mutable = Jise create karne ke baad change kar sakte hain
Immutable = Jise create karne ke baad change NAHI kar sakte

Mutable: list, dict, set, bytearray
Immutable: int, float, str, tuple, frozenset, bytes

Real-Life Example:
- Mutable = Whiteboard (likho, mitao, dubara likho)
- Immutable = Printed Book (ek baar print ho gaya, change nahi hoga)

Important: Immutable objects memory mein safe hain kyunki koi unhe
accidentally change nahi kar sakta. Isliye tuple list se fast hai.
"""

# Immutable example
a = "hello"
# a[0] = "H"  # ERROR! String immutable hai
a = "Hello"   # Ye naya object create karta hai, purana nahi badalta

# Mutable example
my_list = [1, 2, 3]
my_list[0] = 100  # Ye same object modify karta hai
print(my_list)    # [100, 2, 3]

# id() se verify karo
x = 10
print(id(x))  # Ek address
x = 20
print(id(x))  # Doosra address - naya object bana

my_list = [1, 2, 3]
print(id(my_list))  # Ek address
my_list.append(4)
print(id(my_list))  # SAME address - same object modify hua


# ============================================================
# Q5: Python mein String formatting kaise karte hain?
# ============================================================
"""
Answer:
4 tarike hain Python mein string formatting ke:

1. % operator (Old style - C jaisa)
2. .format() method
3. f-strings (Python 3.6+) - RECOMMENDED
4. Template strings (from string module)

Real-Life Example:
- Email template mein user ka naam daalna
- Invoice generate karna with dynamic data
"""

name = "Vikas"
age = 25
salary = 50000.50

# Method 1: % operator (purana tarika)
print("Name: %s, Age: %d" % (name, age))

# Method 2: .format()
print("Name: {}, Age: {}".format(name, age))
print("Name: {0}, Age: {1}".format(name, age))

# Method 3: f-string (BEST - use this!)
print(f"Name: {name}, Age: {age}")
print(f"Salary: {salary:.2f}")  # 50000.50
print(f"Next year age: {age + 1}")  # Expression bhi likh sakte ho

# Method 4: Template
from string import Template
t = Template("Hello $name, you are $age years old")
print(t.substitute(name=name, age=age))


# ============================================================
# Q6: *args aur **kwargs kya hain?
# ============================================================
"""
Answer:
*args = Multiple positional arguments accept karta hai (tuple ke form mein)
**kwargs = Multiple keyword arguments accept karta hai (dictionary ke form mein)

Jab aapko nahi pata ki function mein kitne arguments aayenge,
tab *args aur **kwargs use karte hain.

Real-Life Example:
- print() function - kitne bhi arguments de sakte ho
- Django views mein **kwargs common hai
"""

# *args - Variable number of positional arguments
def add_numbers(*args):
    """Kitne bhi numbers ka sum nikal do"""
    print(f"args ka type: {type(args)}")  # <class 'tuple'>
    return sum(args)

print(add_numbers(1, 2, 3))        # 6
print(add_numbers(1, 2, 3, 4, 5))  # 15


# **kwargs - Variable number of keyword arguments
def create_profile(**kwargs):
    """Dynamic profile create karo"""
    print(f"kwargs ka type: {type(kwargs)}")  # <class 'dict'>
    for key, value in kwargs.items():
        print(f"{key}: {value}")

create_profile(name="Vikas", age=25, city="Delhi", skill="Python")


# Dono saath mein use karna
def super_function(required, *args, **kwargs):
    print(f"Required: {required}")
    print(f"Extra positional: {args}")
    print(f"Extra keyword: {kwargs}")

super_function("hello", 1, 2, 3, name="Vikas", age=25)
# Required: hello
# Extra positional: (1, 2, 3)
# Extra keyword: {'name': 'Vikas', 'age': 25}


# ============================================================
# Q7: List Comprehension kya hai?
# ============================================================
"""
Answer:
List comprehension ek concise way hai list create karne ka.
Ek line mein loop + condition likh sakte ho.

Syntax: [expression for item in iterable if condition]

Real-Life Example:
- Data filter karna (sirf even numbers chahiye)
- Data transform karna (sab strings ko uppercase banana)
- Matrix operations
"""

# Traditional way
squares = []
for i in range(1, 11):
    squares.append(i ** 2)
print(squares)

# List Comprehension - Same kaam ek line mein!
squares = [i ** 2 for i in range(1, 11)]
print(squares)  # [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]

# With condition - sirf even numbers ke squares
even_squares = [i ** 2 for i in range(1, 11) if i % 2 == 0]
print(even_squares)  # [4, 16, 36, 64, 100]

# Nested list comprehension (Matrix)
matrix = [[i * j for j in range(1, 4)] for i in range(1, 4)]
print(matrix)  # [[1, 2, 3], [2, 4, 6], [3, 6, 9]]

# Dictionary Comprehension
word = "hello"
char_count = {char: word.count(char) for char in set(word)}
print(char_count)  # {'h': 1, 'e': 1, 'l': 2, 'o': 1}

# Set Comprehension
nums = [1, 2, 2, 3, 3, 4, 5, 5]
unique_squares = {x ** 2 for x in nums}
print(unique_squares)  # {1, 4, 9, 16, 25}


# ============================================================
# Q8: Lambda Function kya hai?
# ============================================================
"""
Answer:
Lambda ek anonymous (bina naam ka) function hai jo ek line mein likha jaata hai.
Ye small, throwaway functions ke liye use hota hai.

Syntax: lambda arguments: expression

Real-Life Example:
- Sorting mein custom key dena
- map(), filter(), reduce() ke saath use
- Callback functions
"""

# Normal function
def add(a, b):
    return a + b

# Lambda equivalent
add_lambda = lambda a, b: a + b
print(add_lambda(3, 5))  # 8

# Sorting with lambda
students = [
    {"name": "Rahul", "marks": 85},
    {"name": "Priya", "marks": 92},
    {"name": "Amit", "marks": 78},
]
# Marks ke basis pe sort karo
students.sort(key=lambda x: x["marks"], reverse=True)
print(students)  # Priya first (92), then Rahul (85), then Amit (78)

# map() with lambda - har element pe function apply karo
numbers = [1, 2, 3, 4, 5]
doubled = list(map(lambda x: x * 2, numbers))
print(doubled)  # [2, 4, 6, 8, 10]

# filter() with lambda - condition ke basis pe filter
even_numbers = list(filter(lambda x: x % 2 == 0, numbers))
print(even_numbers)  # [2, 4]

# reduce() with lambda
from functools import reduce
product = reduce(lambda x, y: x * y, numbers)
print(product)  # 120 (1*2*3*4*5)


# ============================================================
# Q9: Exception Handling kaise karte hain Python mein?
# ============================================================
"""
Answer:
Exception handling ka matlab hai - errors ko gracefully handle karna
taaki program crash na ho.

Keywords:
- try: Code jo error de sakta hai
- except: Error handle karo
- else: Jab koi error nahi aaye
- finally: Har haal mein execute hoga (cleanup ke liye)
- raise: Manually error throw karo

Real-Life Example:
- File read karte waqt file na mile
- API call fail ho jaye
- User invalid input de
- Database connection fail ho
"""

# Basic try-except
try:
    result = 10 / 0
except ZeroDivisionError:
    print("Zero se divide nahi kar sakte!")

# Multiple exceptions handle karna
def safe_divide(a, b):
    try:
        result = a / b
    except ZeroDivisionError:
        print("Error: Zero se divide nahi kar sakte")
        return None
    except TypeError:
        print("Error: Sirf numbers allowed hain")
        return None
    else:
        print(f"Result: {result}")  # Jab koi error nahi aaye
        return result
    finally:
        print("Function execution complete")  # Har baar chalega

safe_divide(10, 2)   # Result: 5.0
safe_divide(10, 0)   # Error: Zero se divide nahi kar sakte
safe_divide("a", 2)  # Error: Sirf numbers allowed hain


# Custom Exception banana
class InsufficientBalanceError(Exception):
    def __init__(self, balance, amount):
        self.balance = balance
        self.amount = amount
        super().__init__(
            f"Balance {balance} hai, {amount} withdraw nahi kar sakte!"
        )

def withdraw(balance, amount):
    if amount > balance:
        raise InsufficientBalanceError(balance, amount)
    return balance - amount

try:
    new_balance = withdraw(1000, 5000)
except InsufficientBalanceError as e:
    print(f"Error: {e}")
    # Error: Balance 1000 hai, 5000 withdraw nahi kar sakte!


# ============================================================
# Q10: Python mein File Handling kaise karte hain?
# ============================================================
"""
Answer:
Python mein files ko open(), read(), write(), close() se handle karte hain.
Best practice: 'with' statement use karo (auto close ho jaati hai file).

Modes:
- 'r' = Read (default)
- 'w' = Write (overwrite)
- 'a' = Append (add at end)
- 'x' = Create (error if exists)
- 'b' = Binary mode
- '+' = Read + Write

Real-Life Example:
- Log files mein data likhna
- CSV/JSON files read karna
- Configuration files handle karna
"""

# Writing to file
with open("example.txt", "w") as f:
    f.write("Hello Python!\n")
    f.write("File handling is easy.\n")

# Reading from file
with open("example.txt", "r") as f:
    content = f.read()
    print(content)

# Reading line by line
with open("example.txt", "r") as f:
    for line in f:
        print(line.strip())

# Appending to file
with open("example.txt", "a") as f:
    f.write("This is appended line.\n")

# Working with JSON files
import json

data = {
    "students": [
        {"name": "Vikas", "marks": 90},
        {"name": "Rahul", "marks": 85}
    ]
}

# Write JSON
with open("students.json", "w") as f:
    json.dump(data, f, indent=4)

# Read JSON
with open("students.json", "r") as f:
    loaded_data = json.load(f)
    print(loaded_data)


# ==========================================
# 🟡 INTERMEDIATE LEVEL QUESTIONS
# ==========================================

# ============================================================
# Q11: Decorators kya hain Python mein?
# ============================================================
"""
Answer:
Decorator ek function hai jo kisi doosre function ko modify/enhance karta hai
bina uska code change kiye.

@ symbol use karke function ke upar likhte hain.
Ye basically "function ko function mein wrap karna" hai.

Real-Life Example:
- Login required check (Django @login_required)
- API rate limiting
- Execution time measure karna
- Caching
- Logging
"""

import time
from functools import wraps

# Basic Decorator
def timer_decorator(func):
    @wraps(func)  # Original function ka naam preserve karta hai
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        end = time.time()
        print(f"{func.__name__} took {end - start:.4f} seconds")
        return result
    return wrapper

@timer_decorator
def slow_function():
    """This is a slow function"""
    time.sleep(1)
    return "Done!"

result = slow_function()  # slow_function took 1.00xx seconds
print(slow_function.__name__)  # slow_function (wraps ke wajah se)


# Decorator with arguments
def repeat(times):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            for _ in range(times):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@repeat(times=3)
def greet(name):
    print(f"Hello {name}!")

greet("Vikas")  # "Hello Vikas!" 3 baar print hoga


# Real-world example: Login Required Decorator
def login_required(func):
    @wraps(func)
    def wrapper(user, *args, **kwargs):
        if not user.get("is_authenticated"):
            print("Access Denied! Please login first.")
            return None
        return func(user, *args, **kwargs)
    return wrapper

@login_required
def view_dashboard(user):
    print(f"Welcome to dashboard, {user['name']}!")

user1 = {"name": "Vikas", "is_authenticated": True}
user2 = {"name": "Guest", "is_authenticated": False}

view_dashboard(user1)  # Welcome to dashboard, Vikas!
view_dashboard(user2)  # Access Denied! Please login first.


# ============================================================
# Q12: Generators kya hain? yield keyword kya karta hai?
# ============================================================
"""
Answer:
Generator ek special function hai jo values ko ek ek karke generate karta hai
(lazy evaluation). Ye poora data memory mein nahi rakhta.

yield keyword use hota hai (return ki jagah).
Jab yield milta hai, function pause ho jaata hai aur value return karta hai.
Next call pe wahi se resume hota hai.

Advantages:
- Memory efficient (poora data load nahi hota)
- Infinite sequences create kar sakte hain
- Lazy evaluation

Real-Life Example:
- Large file read karna line by line (10GB file)
- Database se records fetch karna batch mein
- Infinite counter
- Fibonacci series
"""

# Basic Generator
def count_up_to(n):
    """1 se n tak count karo"""
    i = 1
    while i <= n:
        yield i  # Pause here, value return karo
        i += 1   # Next call pe yahan se start

# Generator use karna
counter = count_up_to(5)
print(next(counter))  # 1
print(next(counter))  # 2
print(next(counter))  # 3

# Loop mein use
for num in count_up_to(5):
    print(num, end=" ")  # 1 2 3 4 5


# Fibonacci Generator (Infinite!)
def fibonacci():
    a, b = 0, 1
    while True:  # Infinite loop but memory safe!
        yield a
        a, b = b, a + b

fib = fibonacci()
for _ in range(10):
    print(next(fib), end=" ")  # 0 1 1 2 3 5 8 13 21 34


# Generator Expression (List comprehension jaisa but lazy)
# List comprehension - sara data memory mein
squares_list = [x**2 for x in range(1000000)]  # Memory: ~8MB

# Generator expression - ek ek karke
squares_gen = (x**2 for x in range(1000000))   # Memory: ~120 bytes!


# Real-world: Large file read karna
def read_large_file(file_path):
    """10GB file bhi read kar sakte ho bina memory issue ke"""
    with open(file_path, "r") as f:
        for line in f:
            yield line.strip()

# Usage:
# for line in read_large_file("huge_log.txt"):
#     if "ERROR" in line:
#         print(line)


# ============================================================
# Q13: OOP (Object-Oriented Programming) Python mein
# ============================================================
"""
Answer:
OOP ek programming paradigm hai jismein hum real-world objects ko
classes aur objects ke through represent karte hain.

4 Pillars of OOP:
1. Encapsulation - Data ko hide karna (private/protected)
2. Inheritance - Ek class se doosri class properties lena
3. Polymorphism - Same method, different behavior
4. Abstraction - Implementation hide karna, sirf interface dikhana

Real-Life Example:
- Car class: Properties (color, speed), Methods (start, stop)
- Bank Account: Encapsulation (balance private)
- Animal -> Dog, Cat: Inheritance
"""

# Class & Object
class BankAccount:
    """Bank Account class - Encapsulation example"""
    
    bank_name = "SBI"  # Class variable (shared by all objects)
    
    def __init__(self, owner, balance=0):
        self.owner = owner          # Public attribute
        self.__balance = balance    # Private attribute (name mangling)
    
    @property
    def balance(self):
        """Getter - balance read karne ke liye"""
        return self.__balance
    
    def deposit(self, amount):
        if amount > 0:
            self.__balance += amount
            print(f"₹{amount} deposited. New balance: ₹{self.__balance}")
        else:
            print("Invalid amount!")
    
    def withdraw(self, amount):
        if 0 < amount <= self.__balance:
            self.__balance -= amount
            print(f"₹{amount} withdrawn. New balance: ₹{self.__balance}")
        else:
            print("Insufficient balance!")
    
    def __str__(self):
        return f"Account({self.owner}, Balance: ₹{self.__balance})"
    
    def __repr__(self):
        return f"BankAccount('{self.owner}', {self.__balance})"


# Usage
acc = BankAccount("Vikas", 10000)
acc.deposit(5000)    # ₹5000 deposited. New balance: ₹15000
acc.withdraw(3000)   # ₹3000 withdrawn. New balance: ₹12000
print(acc.balance)   # 12000 (property se access)
# print(acc.__balance)  # ERROR! Private hai


# Inheritance
class SavingsAccount(BankAccount):
    """Savings Account with interest"""
    
    def __init__(self, owner, balance=0, interest_rate=0.04):
        super().__init__(owner, balance)
        self.interest_rate = interest_rate
    
    def add_interest(self):
        interest = self.balance * self.interest_rate
        self.deposit(interest)
        print(f"Interest ₹{interest} added!")


savings = SavingsAccount("Rahul", 50000, 0.06)
savings.add_interest()  # Interest calculate karke add karega


# Polymorphism
class Shape:
    def area(self):
        raise NotImplementedError("Subclass must implement area()")

class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius
    
    def area(self):
        return 3.14159 * self.radius ** 2

class Rectangle(Shape):
    def __init__(self, width, height):
        self.width = width
        self.height = height
    
    def area(self):
        return self.width * self.height

# Same method name, different behavior
shapes = [Circle(5), Rectangle(4, 6)]
for shape in shapes:
    print(f"{shape.__class__.__name__} area: {shape.area()}")
# Circle area: 78.54
# Rectangle area: 24


# ============================================================
# Q14: Dunder/Magic Methods kya hain?
# ============================================================
"""
Answer:
Dunder (Double UNDERscore) methods special methods hain jo Python
automatically call karta hai certain operations pe.

Inhe Magic Methods bhi kehte hain.
Format: __method_name__

Common Dunder Methods:
- __init__: Constructor (object create hote waqt)
- __str__: print() ke liye human-readable string
- __repr__: Developer ke liye detailed string
- __len__: len() function ke liye
- __getitem__: indexing [] ke liye
- __add__: + operator ke liye
- __eq__: == comparison ke liye
- __lt__: < comparison ke liye
- __enter__/__exit__: with statement ke liye

Real-Life Example:
- Custom class ko + operator se add karna
- Custom class ko print() se print karna
- Custom container class banana
"""

class Vector:
    """2D Vector class with magic methods"""
    
    def __init__(self, x, y):
        self.x = x
        self.y = y
    
    def __add__(self, other):
        """v1 + v2"""
        return Vector(self.x + other.x, self.y + other.y)
    
    def __sub__(self, other):
        """v1 - v2"""
        return Vector(self.x - other.x, self.y - other.y)
    
    def __mul__(self, scalar):
        """v1 * 3"""
        return Vector(self.x * scalar, self.y * scalar)
    
    def __abs__(self):
        """abs(v1) - magnitude"""
        return (self.x ** 2 + self.y ** 2) ** 0.5
    
    def __eq__(self, other):
        """v1 == v2"""
        return self.x == other.x and self.y == other.y
    
    def __str__(self):
        return f"Vector({self.x}, {self.y})"
    
    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

v1 = Vector(2, 3)
v2 = Vector(4, 1)
print(v1 + v2)    # Vector(6, 4)
print(v1 * 3)     # Vector(6, 9)
print(abs(v1))    # 3.605...
print(v1 == v2)   # False


# Context Manager with dunder methods
class FileManager:
    """Custom context manager"""
    
    def __init__(self, filename, mode):
        self.filename = filename
        self.mode = mode
        self.file = None
    
    def __enter__(self):
        """with block start hote hi call hota hai"""
        self.file = open(self.filename, self.mode)
        return self.file
    
    def __exit__(self, exc_type, exc_val, exc_tb):
        """with block end hote hi call hota hai (cleanup)"""
        if self.file:
            self.file.close()
        return False  # True = exception suppress, False = propagate

# Usage
# with FileManager("test.txt", "w") as f:
#     f.write("Hello!")


# ============================================================
# Q15: Python mein Closures kya hain?
# ============================================================
"""
Answer:
Closure tab hota hai jab ek nested (inner) function apne 
enclosing (outer) function ke variables ko remember karta hai,
even after outer function execute ho chuka ho.

3 Conditions for Closure:
1. Nested function hona chahiye
2. Inner function outer function ke variable use kare
3. Outer function inner function return kare

Real-Life Example:
- Counter banane ke liye
- Factory functions
- Data hiding (encapsulation without class)
"""

# Basic Closure
def outer_function(msg):
    # outer function ka variable
    message = msg
    
    def inner_function():
        # inner function outer ke variable use kar raha hai
        print(message)
    
    return inner_function  # function return (call nahi, reference)

hello_func = outer_function("Hello!")
hello_func()  # "Hello!" - msg still remembered!


# Closure as Counter
def make_counter():
    count = 0
    
    def counter():
        nonlocal count  # outer variable modify karne ke liye
        count += 1
        return count
    
    return counter

my_counter = make_counter()
print(my_counter())  # 1
print(my_counter())  # 2
print(my_counter())  # 3

# Har counter independent hai
another_counter = make_counter()
print(another_counter())  # 1 (apna alag count)


# Closure as Multiplier Factory
def multiplier(factor):
    def multiply(number):
        return number * factor
    return multiply

double = multiplier(2)
triple = multiplier(3)

print(double(5))   # 10
print(triple(5))   # 15


# ============================================================
# Q16: Python mein Multithreading vs Multiprocessing
# ============================================================
"""
Answer:
Threading: Ek process ke andar multiple threads chalte hain (shared memory)
Multiprocessing: Multiple processes chalte hain (separate memory)

GIL (Global Interpreter Lock):
Python mein GIL hai jo ek time pe sirf ek thread ko Python code
execute karne deta hai. Isliye CPU-bound tasks ke liye 
threading kaam nahi karti.

When to use what:
- I/O bound tasks (file read, API calls, DB queries) → Threading
- CPU bound tasks (calculations, image processing) → Multiprocessing

Real-Life Example:
- Threading: Multiple API calls simultaneously (waiting involved)
- Multiprocessing: Image processing on multiple cores
"""

import threading
import multiprocessing
import time

# Threading Example - I/O bound task
def download_file(filename):
    print(f"Downloading {filename}...")
    time.sleep(2)  # Simulate I/O wait
    print(f"{filename} downloaded!")

# Without threading - 6 seconds
start = time.time()
# download_file("file1.pdf")
# download_file("file2.pdf")
# download_file("file3.pdf")
# print(f"Sequential: {time.time() - start:.2f}s")  # ~6 seconds

# With threading - 2 seconds
start = time.time()
threads = []
for f in ["file1.pdf", "file2.pdf", "file3.pdf"]:
    t = threading.Thread(target=download_file, args=(f,))
    threads.append(t)
    t.start()

for t in threads:
    t.join()  # Wait for all threads to finish
# print(f"Threaded: {time.time() - start:.2f}s")  # ~2 seconds


# Multiprocessing Example - CPU bound task
def calculate_square(numbers):
    return [n ** 2 for n in numbers]

# Using multiprocessing Pool
# if __name__ == "__main__":
#     numbers = list(range(1000000))
#     
#     # Split work across 4 CPU cores
#     with multiprocessing.Pool(processes=4) as pool:
#         chunks = [numbers[i::4] for i in range(4)]
#         results = pool.map(calculate_square, chunks)


# ThreadPoolExecutor (Modern way)
from concurrent.futures import ThreadPoolExecutor, as_completed

def fetch_url(url):
    """Simulate API call"""
    time.sleep(1)
    return f"Data from {url}"

urls = ["api.com/1", "api.com/2", "api.com/3", "api.com/4"]

with ThreadPoolExecutor(max_workers=4) as executor:
    futures = {executor.submit(fetch_url, url): url for url in urls}
    for future in as_completed(futures):
        url = futures[future]
        print(f"{url}: {future.result()}")


# ============================================================
# Q17: Python mein Iterators kya hain?
# ============================================================
"""
Answer:
Iterator ek object hai jisme __iter__() aur __next__() methods hain.
Ye ek ek element return karta hai jab tak StopIteration raise na ho.

iter() - Iterator object banata hai
next() - Next element deta hai

for loop internally iterator use karta hai!

Real-Life Example:
- for loop mein list pe iterate karna
- Custom range function banana
- Paginated API data fetch karna
"""

# Manually iterator use karna
my_list = [1, 2, 3, 4, 5]
my_iter = iter(my_list)  # Iterator object banao

print(next(my_iter))  # 1
print(next(my_iter))  # 2
print(next(my_iter))  # 3


# Custom Iterator Class
class Countdown:
    """Countdown iterator - 10 se 0 tak"""
    
    def __init__(self, start):
        self.start = start
    
    def __iter__(self):
        return self
    
    def __next__(self):
        if self.start < 0:
            raise StopIteration
        current = self.start
        self.start -= 1
        return current

# Usage
for num in Countdown(5):
    print(num, end=" ")  # 5 4 3 2 1 0


# Infinite Iterator
class InfiniteCounter:
    def __init__(self, start=0, step=1):
        self.current = start
        self.step = step
    
    def __iter__(self):
        return self
    
    def __next__(self):
        value = self.current
        self.current += self.step
        return value

counter = InfiniteCounter(start=0, step=2)
for _ in range(5):
    print(next(counter), end=" ")  # 0 2 4 6 8


# ============================================================
# Q18: Python mein Context Managers kya hain?
# ============================================================
"""
Answer:
Context Manager ek object hai jo 'with' statement ke saath use hota hai.
Ye resource management ke liye hai - automatically cleanup karta hai.

with statement ke andar:
- __enter__() call hota hai (setup)
- __exit__() call hota hai (cleanup - even if error aaye)

2 Ways to create:
1. Class-based (__enter__ and __exit__)
2. contextlib.contextmanager decorator

Real-Life Example:
- File handling (auto close)
- Database connections (auto close)
- Lock management in threading
- Timer/Performance measurement
"""

from contextlib import contextmanager
import time

# Class-based Context Manager
class Timer:
    """Measure execution time"""
    
    def __enter__(self):
        self.start = time.time()
        return self
    
    def __exit__(self, exc_type, exc_val, exc_tb):
        self.end = time.time()
        self.elapsed = self.end - self.start
        print(f"Time taken: {self.elapsed:.4f} seconds")
        return False

# Usage
with Timer():
    # Ye code ka time measure hoga
    total = sum(range(1000000))
    print(f"Sum: {total}")


# contextmanager decorator (Simpler way)
@contextmanager
def database_connection(db_name):
    """Simulate database connection"""
    print(f"Connecting to {db_name}...")
    connection = {"db": db_name, "connected": True}  # Fake connection
    try:
        yield connection  # Ye return jaisa hai
    except Exception as e:
        print(f"Error occurred: {e}")
        # Rollback logic here
    finally:
        print(f"Closing connection to {db_name}")
        connection["connected"] = False

# Usage
with database_connection("my_database") as conn:
    print(f"Working with {conn['db']}")
    # Database operations here


# Multiple context managers
# with open("input.txt") as infile, open("output.txt", "w") as outfile:
#     for line in infile:
#         outfile.write(line.upper())


# ============================================================
# Q19: Python mein Metaclasses kya hain?
# ============================================================
"""
Answer:
Metaclass "class ka class" hai. Jaise object class se banta hai,
waise class metaclass se banta hai.

Default metaclass = type
type() se dynamically class bana sakte hain

Use Cases:
- Class creation ko customize karna
- API frameworks (Django models, SQLAlchemy)
- Singleton pattern
- Class validation/registration

Real-Life Example:
- Django mein Model class define karte ho, metaclass automatically
  database table create karta hai
- ORM frameworks metaclass use karte hain
"""

# type() se class banana
# type(name, bases, attrs)
MyClass = type("MyClass", (), {"x": 42, "greet": lambda self: "Hello!"})
obj = MyClass()
print(obj.x)       # 42
print(obj.greet()) # Hello!


# Custom Metaclass
class SingletonMeta(type):
    """Singleton pattern using metaclass"""
    _instances = {}
    
    def __call__(cls, *args, **kwargs):
        if cls not in cls._instances:
            cls._instances[cls] = super().__call__(*args, **kwargs)
        return cls._instances[cls]

class Database(metaclass=SingletonMeta):
    def __init__(self):
        self.connection = "Connected!"
        print("Database instance created")

# Sirf ek hi instance banega
db1 = Database()  # "Database instance created"
db2 = Database()  # Nothing printed - same instance returned
print(db1 is db2)  # True - same object!


# Metaclass for validation
class ValidateFieldsMeta(type):
    """Ensure all fields have type annotations"""
    
    def __new__(mcs, name, bases, namespace):
        # Skip validation for base class
        if name != "BaseModel":
            annotations = namespace.get("__annotations__", {})
            for field_name, field_type in annotations.items():
                if field_name not in namespace and field_name != "self":
                    raise TypeError(
                        f"Field '{field_name}' declared but no default value in {name}"
                    )
        return super().__new__(mcs, name, bases, namespace)


# ============================================================
# Q20: Async/Await kya hai Python mein?
# ============================================================
"""
Answer:
async/await Python mein asynchronous programming ke liye hai.
Ye I/O bound tasks ko efficiently handle karta hai bina
multiple threads ke.

Keywords:
- async def: Asynchronous function define karna (coroutine)
- await: Coroutine ka result wait karna (non-blocking)
- asyncio: Python ka async library

Synchronous vs Asynchronous:
- Sync: Ek kaam khatam, tab doosra start (blocking)
- Async: Ek kaam wait kar raha hai to doosra start kar do (non-blocking)

Real-Life Example:
- Multiple API calls simultaneously
- Web scraping
- Chat applications
- WebSocket connections
"""

import asyncio

# Basic async function
async def fetch_data(url, delay):
    """Simulate API call"""
    print(f"Fetching {url}...")
    await asyncio.sleep(delay)  # Non-blocking wait
    print(f"Got data from {url}")
    return f"Data from {url}"

# Running multiple async tasks
async def main():
    # Sequential (slow) - 6 seconds total
    # result1 = await fetch_data("api.com/users", 2)
    # result2 = await fetch_data("api.com/posts", 2)
    # result3 = await fetch_data("api.com/comments", 2)
    
    # Concurrent (fast) - 2 seconds total!
    tasks = [
        fetch_data("api.com/users", 2),
        fetch_data("api.com/posts", 2),
        fetch_data("api.com/comments", 2),
    ]
    results = await asyncio.gather(*tasks)
    print(results)

# Run the async main function
# asyncio.run(main())


# Real-world: Async Web Scraper
async def fetch_page(session, url):
    """Fetch a single page"""
    # async with session.get(url) as response:
    #     return await response.text()
    await asyncio.sleep(1)
    return f"Content of {url}"

async def scrape_multiple_pages():
    urls = [
        "https://example.com/page1",
        "https://example.com/page2",
        "https://example.com/page3",
    ]
    tasks = [fetch_page(None, url) for url in urls]
    results = await asyncio.gather(*tasks)
    return results


# Async Generator
async def async_range(start, stop):
    """Async version of range"""
    for i in range(start, stop):
        await asyncio.sleep(0.1)
        yield i

# async for i in async_range(0, 5):
#     print(i)


# ==========================================
# 🔴 ADVANCED LEVEL QUESTIONS
# ==========================================

# ============================================================
# Q21: Python mein GIL (Global Interpreter Lock) kya hai?
# ============================================================
"""
Answer:
GIL ek mutex (lock) hai jo CPython interpreter mein hota hai.
Ye ensure karta hai ki ek time pe sirf EK thread Python bytecode
execute kar sake.

Kyun hai GIL:
- CPython ki memory management (reference counting) thread-safe nahi hai
- GIL is reference counting ko protect karta hai
- Simplicity ke liye rakha gaya hai

Impact:
- CPU-bound multi-threaded programs SLOW ho jaate hain
- I/O-bound programs pe zyada impact nahi (kyunki I/O wait mein GIL release hota hai)

Solutions:
1. multiprocessing module use karo (separate processes, separate GIL)
2. C extensions use karo (NumPy GIL release karta hai)
3. asyncio use karo (I/O bound ke liye)
4. PyPy, Jython, IronPython (no GIL)
5. Python 3.13+ mein free-threaded mode available hai

Real-Life Example:
- Image processing: multiprocessing use karo
- API calls: threading ya asyncio use karo
- Data crunching: NumPy/Pandas (internally GIL release karte hain)
"""

import threading
import time

# GIL impact demonstration
def cpu_bound_task(n):
    """CPU intensive task"""
    count = 0
    for i in range(n):
        count += i
    return count

# Single thread
start = time.time()
cpu_bound_task(10**7)
cpu_bound_task(10**7)
single_time = time.time() - start

# Multi thread (NOT faster due to GIL!)
start = time.time()
t1 = threading.Thread(target=cpu_bound_task, args=(10**7,))
t2 = threading.Thread(target=cpu_bound_task, args=(10**7,))
t1.start()
t2.start()
t1.join()
t2.join()
multi_time = time.time() - start

print(f"Single thread: {single_time:.3f}s")
print(f"Multi thread:  {multi_time:.3f}s")
# Multi thread might be SLOWER than single due to GIL overhead!


# ============================================================
# Q22: Python mein Memory Management kaise hoti hai?
# ============================================================
"""
Answer:
Python automatic memory management karta hai through:

1. Reference Counting:
   - Har object ka ek reference count hota hai
   - Jab count 0 ho jaaye, memory free ho jaati hai

2. Garbage Collection (gc module):
   - Circular references detect karta hai
   - Generational garbage collection (Gen 0, 1, 2)
   - Gen 0: New objects (frequently collected)
   - Gen 1: Survived Gen 0
   - Gen 2: Long-lived objects (rarely collected)

3. Memory Pool (PyMalloc):
   - Small objects (< 512 bytes) ke liye memory pool
   - Large objects ke liye direct OS malloc

4. Interning:
   - Small integers (-5 to 256) cached hain
   - Short strings bhi interned hote hain

Real-Life Example:
- Memory leak debug karna
- Large data processing mein memory optimize karna
"""

import sys
import gc

# Reference Counting
a = [1, 2, 3]
print(sys.getrefcount(a))  # 2 (a + function argument)

b = a  # Reference count +1
print(sys.getrefcount(a))  # 3

del b  # Reference count -1
print(sys.getrefcount(a))  # 2


# Integer Interning
x = 256
y = 256
print(x is y)  # True - same object (cached)

x = 257
y = 257
print(x is y)  # False (or True in some cases due to optimization)


# Circular Reference (GC handles this)
class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

# Circular reference
a = Node(1)
b = Node(2)
a.next = b
b.next = a  # Circular! Reference count never reaches 0

# But GC will collect it
del a
del b
gc.collect()  # Force garbage collection


# Memory optimization with __slots__
class WithoutSlots:
    def __init__(self, x, y):
        self.x = x
        self.y = y

class WithSlots:
    __slots__ = ['x', 'y']  # No __dict__, less memory
    
    def __init__(self, x, y):
        self.x = x
        self.y = y

# WithSlots uses ~40% less memory than WithoutSlots
print(sys.getsizeof(WithoutSlots(1, 2).__dict__))  # Has __dict__
# WithSlots objects don't have __dict__ at all


# ============================================================
# Q23: Descriptors kya hain Python mein?
# ============================================================
"""
Answer:
Descriptor ek object hai jismein __get__, __set__, ya __delete__ 
methods defined hain. Ye attribute access ko customize karta hai.

Types:
1. Data Descriptor: __get__ + __set__ (or __delete__)
2. Non-Data Descriptor: Only __get__

Descriptors ka use:
- property() internally descriptor hai
- classmethod, staticmethod bhi descriptors hain
- Django/SQLAlchemy model fields

Real-Life Example:
- Form validation (age must be positive)
- Type checking
- Lazy loading
- Computed properties
"""

# Basic Descriptor
class Validator:
    """Type and range validation descriptor"""
    
    def __init__(self, min_value=None, max_value=None):
        self.min_value = min_value
        self.max_value = max_value
    
    def __set_name__(self, owner, name):
        self.name = name  # Attribute name automatically set
    
    def __get__(self, obj, objtype=None):
        if obj is None:
            return self
        return obj.__dict__.get(self.name)
    
    def __set__(self, obj, value):
        if not isinstance(value, (int, float)):
            raise TypeError(f"{self.name} must be a number")
        if self.min_value is not None and value < self.min_value:
            raise ValueError(f"{self.name} must be >= {self.min_value}")
        if self.max_value is not None and value > self.max_value:
            raise ValueError(f"{self.name} must be <= {self.max_value}")
        obj.__dict__[self.name] = value


class Student:
    age = Validator(min_value=0, max_value=150)
    marks = Validator(min_value=0, max_value=100)
    
    def __init__(self, name, age, marks):
        self.name = name
        self.age = age      # Validator.__set__ call hoga
        self.marks = marks  # Validator.__set__ call hoga

s = Student("Vikas", 25, 95)
print(s.age)    # 25
# s.age = -5   # ValueError: age must be >= 0
# s.marks = 150  # ValueError: marks must be <= 100


# Lazy Loading Descriptor
class LazyProperty:
    """Compute once, then cache"""
    
    def __init__(self, func):
        self.func = func
        self.name = func.__name__
    
    def __get__(self, obj, objtype=None):
        if obj is None:
            return self
        value = self.func(obj)
        setattr(obj, self.name, value)  # Replace descriptor with value
        return value

class DataAnalyzer:
    def __init__(self, data):
        self.data = data
    
    @LazyProperty
    def statistics(self):
        """Heavy computation - sirf pehli baar hogi"""
        print("Computing statistics...")
        return {
            "mean": sum(self.data) / len(self.data),
            "max": max(self.data),
            "min": min(self.data),
        }

analyzer = DataAnalyzer([1, 2, 3, 4, 5])
print(analyzer.statistics)  # "Computing statistics..." + result
print(analyzer.statistics)  # No computation - cached!


# ============================================================
# Q24: Python mein Dataclasses kya hain?
# ============================================================
"""
Answer:
dataclass decorator (Python 3.7+) automatically __init__, __repr__,
__eq__ aur other dunder methods generate karta hai.

Ye boilerplate code reduce karta hai jo data-holding classes mein
likhna padta hai.

Features:
- Auto __init__, __repr__, __eq__
- Default values
- Type hints
- Immutable (frozen=True)
- Post-init processing
- Field customization

Real-Life Example:
- API response models
- Database records
- Configuration objects
- DTOs (Data Transfer Objects)
"""

from dataclasses import dataclass, field, asdict, astuple
from typing import List, Optional

# Basic Dataclass
@dataclass
class Product:
    name: str
    price: float
    quantity: int = 0  # Default value
    
    @property
    def total_value(self):
        return self.price * self.quantity

p1 = Product("Laptop", 50000, 5)
p2 = Product("Laptop", 50000, 5)
print(p1)           # Product(name='Laptop', price=50000, quantity=5)
print(p1 == p2)     # True (auto __eq__)
print(p1.total_value)  # 250000


# Frozen Dataclass (Immutable)
@dataclass(frozen=True)
class Point:
    x: float
    y: float

p = Point(3, 4)
# p.x = 5  # FrozenInstanceError! Cannot modify


# Complex Dataclass
@dataclass
class Order:
    order_id: str
    customer_name: str
    items: List[str] = field(default_factory=list)  # Mutable default
    total: float = 0.0
    is_paid: bool = False
    _internal: str = field(repr=False, default="secret")  # Hidden from repr
    
    def __post_init__(self):
        """__init__ ke baad automatically call hota hai"""
        if not self.order_id:
            raise ValueError("Order ID required hai!")
        self.order_id = self.order_id.upper()

order = Order("ord-001", "Vikas", ["Laptop", "Mouse"])
print(order)  # _internal hidden rahega
print(asdict(order))   # Dictionary mein convert
print(astuple(order))  # Tuple mein convert


# Dataclass Inheritance
@dataclass
class Employee:
    name: str
    emp_id: str
    department: str

@dataclass
class Manager(Employee):
    team_size: int = 0
    reports: List[str] = field(default_factory=list)

mgr = Manager("Vikas", "EMP001", "Engineering", 5, ["Rahul", "Priya"])
print(mgr)


# ============================================================
# Q25: Python mein Type Hints kya hain?
# ============================================================
"""
Answer:
Type hints (Python 3.5+) variables aur functions ke types specify 
karne ka tarika hai. Ye OPTIONAL hai - Python enforce nahi karta,
but tools (mypy, IDE) use karte hain checking ke liye.

Benefits:
- Code readable hota hai
- IDE better autocomplete deta hai
- Bugs early catch hote hain (mypy se)
- Documentation ka kaam karta hai

Real-Life Example:
- Large codebase mein collaboration
- API interfaces define karna
- FastAPI automatically type hints se validation karta hai
"""

from typing import (
    List, Dict, Tuple, Set, Optional, Union,
    Callable, Any, TypeVar, Generic, Protocol
)

# Basic type hints
def greet(name: str) -> str:
    return f"Hello, {name}!"

def add(a: int, b: int) -> int:
    return a + b

# Complex types
def process_data(
    items: List[str],
    config: Dict[str, Any],
    callback: Optional[Callable[[str], None]] = None
) -> Tuple[bool, str]:
    """Process items with optional callback"""
    for item in items:
        if callback:
            callback(item)
    return (True, "Success")


# Optional = Union[X, None]
def find_user(user_id: int) -> Optional[Dict[str, str]]:
    """User mil sakta hai ya None return ho sakta hai"""
    users = {1: {"name": "Vikas"}, 2: {"name": "Rahul"}}
    return users.get(user_id)


# TypeVar for Generics
T = TypeVar('T')

def first_element(items: List[T]) -> T:
    """List ka pehla element return karo, type preserved"""
    return items[0]

result = first_element([1, 2, 3])      # Type: int
result2 = first_element(["a", "b"])    # Type: str


# Protocol (Structural Typing / Duck Typing)
class Printable(Protocol):
    def __str__(self) -> str: ...

def print_item(item: Printable) -> None:
    """Koi bhi object jo __str__ implement kare"""
    print(str(item))


# Generic Class
class Stack(Generic[T]):
    def __init__(self) -> None:
        self._items: List[T] = []
    
    def push(self, item: T) -> None:
        self._items.append(item)
    
    def pop(self) -> T:
        return self._items.pop()
    
    def is_empty(self) -> bool:
        return len(self._items) == 0

int_stack: Stack[int] = Stack()
int_stack.push(1)
int_stack.push(2)
# int_stack.push("hello")  # mypy error! str expected int


# ============================================================
# Q26: Python mein Design Patterns
# ============================================================
"""
Answer:
Design patterns reusable solutions hain common software design problems ke liye.

Categories:
1. Creational: Object creation (Singleton, Factory, Builder)
2. Structural: Object composition (Adapter, Decorator, Proxy)
3. Behavioral: Object communication (Observer, Strategy, Command)
"""

# 1. SINGLETON PATTERN - Sirf ek instance
class Singleton:
    _instance = None
    
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
        return cls._instance

s1 = Singleton()
s2 = Singleton()
print(s1 is s2)  # True


# 2. FACTORY PATTERN - Object creation logic hide karna
class Animal:
    def speak(self):
        raise NotImplementedError

class Dog(Animal):
    def speak(self):
        return "Woof!"

class Cat(Animal):
    def speak(self):
        return "Meow!"

class AnimalFactory:
    @staticmethod
    def create(animal_type: str) -> Animal:
        animals = {"dog": Dog, "cat": Cat}
        animal_class = animals.get(animal_type.lower())
        if not animal_class:
            raise ValueError(f"Unknown animal: {animal_type}")
        return animal_class()

dog = AnimalFactory.create("dog")
print(dog.speak())  # Woof!


# 3. OBSERVER PATTERN - Event system
class EventEmitter:
    def __init__(self):
        self._listeners = {}
    
    def on(self, event: str, callback):
        if event not in self._listeners:
            self._listeners[event] = []
        self._listeners[event].append(callback)
    
    def emit(self, event: str, *args, **kwargs):
        for callback in self._listeners.get(event, []):
            callback(*args, **kwargs)

# Usage
emitter = EventEmitter()
emitter.on("user_login", lambda user: print(f"{user} logged in!"))
emitter.on("user_login", lambda user: print(f"Send welcome email to {user}"))
emitter.emit("user_login", "Vikas")


# 4. STRATEGY PATTERN - Algorithm swapping
class SortStrategy:
    def sort(self, data):
        raise NotImplementedError

class BubbleSort(SortStrategy):
    def sort(self, data):
        print("Bubble sort used")
        return sorted(data)

class QuickSort(SortStrategy):
    def sort(self, data):
        print("Quick sort used")
        return sorted(data)

class Sorter:
    def __init__(self, strategy: SortStrategy):
        self.strategy = strategy
    
    def sort(self, data):
        return self.strategy.sort(data)

sorter = Sorter(QuickSort())
print(sorter.sort([3, 1, 4, 1, 5]))


# 5. DECORATOR PATTERN (not Python decorator, OOP pattern)
class Coffee:
    def cost(self):
        return 50

class MilkDecorator:
    def __init__(self, coffee):
        self._coffee = coffee
    
    def cost(self):
        return self._coffee.cost() + 20

class SugarDecorator:
    def __init__(self, coffee):
        self._coffee = coffee
    
    def cost(self):
        return self._coffee.cost() + 10

coffee = Coffee()
coffee = MilkDecorator(coffee)
coffee = SugarDecorator(coffee)
print(f"Total: ₹{coffee.cost()}")  # 50 + 20 + 10 = ₹80


# ============================================================
# Q27: Python mein Testing kaise karte hain?
# ============================================================
"""
Answer:
Python mein testing ke liye:
1. unittest (built-in)
2. pytest (most popular, recommended)
3. doctest (documentation mein tests)

Testing Types:
- Unit Testing: Individual functions test
- Integration Testing: Multiple components together
- Functional Testing: End-to-end
- Mock Testing: External dependencies simulate

Real-Life Example:
- CI/CD pipeline mein automated tests
- API endpoints test karna
- Database operations verify karna
"""

import unittest
from unittest.mock import Mock, patch, MagicMock

# Function to test
def calculate_discount(price, discount_percent):
    if price < 0:
        raise ValueError("Price cannot be negative")
    if not 0 <= discount_percent <= 100:
        raise ValueError("Discount must be 0-100")
    return price * (1 - discount_percent / 100)


# unittest example
class TestDiscount(unittest.TestCase):
    
    def test_normal_discount(self):
        self.assertEqual(calculate_discount(100, 10), 90)
    
    def test_zero_discount(self):
        self.assertEqual(calculate_discount(100, 0), 100)
    
    def test_full_discount(self):
        self.assertEqual(calculate_discount(100, 100), 0)
    
    def test_negative_price(self):
        with self.assertRaises(ValueError):
            calculate_discount(-100, 10)
    
    def test_invalid_discount(self):
        with self.assertRaises(ValueError):
            calculate_discount(100, 150)


# Mocking example
class PaymentGateway:
    def charge(self, amount):
        # Real API call - don't want to call in tests
        pass

class OrderService:
    def __init__(self, payment_gateway):
        self.gateway = payment_gateway
    
    def place_order(self, amount):
        result = self.gateway.charge(amount)
        if result == "success":
            return "Order placed!"
        return "Payment failed!"

class TestOrderService(unittest.TestCase):
    
    def test_successful_order(self):
        # Mock the payment gateway
        mock_gateway = Mock()
        mock_gateway.charge.return_value = "success"
        
        service = OrderService(mock_gateway)
        result = service.place_order(500)
        
        self.assertEqual(result, "Order placed!")
        mock_gateway.charge.assert_called_once_with(500)
    
    def test_failed_order(self):
        mock_gateway = Mock()
        mock_gateway.charge.return_value = "failed"
        
        service = OrderService(mock_gateway)
        result = service.place_order(500)
        
        self.assertEqual(result, "Payment failed!")


# pytest style (simpler, recommended)
"""
# test_calculator.py
import pytest

def test_add():
    assert add(2, 3) == 5

def test_divide_by_zero():
    with pytest.raises(ZeroDivisionError):
        divide(10, 0)

# Parametrize - multiple test cases ek function mein
@pytest.mark.parametrize("input,expected", [
    (1, 1),
    (2, 4),
    (3, 9),
    (4, 16),
])
def test_square(input, expected):
    assert input ** 2 == expected

# Fixtures - test setup/teardown
@pytest.fixture
def sample_database():
    db = create_test_db()
    yield db  # Test runs here
    db.cleanup()  # Teardown

def test_query(sample_database):
    result = sample_database.query("SELECT * FROM users")
    assert len(result) > 0
"""


# ============================================================
# Q28: Python mein Concurrency Patterns
# ============================================================
"""
Answer:
Concurrency = Multiple tasks progress kar rahe hain (simultaneously nahi zaruri)
Parallelism = Multiple tasks ACTUALLY simultaneously execute ho rahe hain

Python mein concurrency ke 3 main approaches:
1. asyncio (cooperative multitasking, single thread)
2. threading (pre-emptive multitasking, GIL limited)
3. multiprocessing (true parallelism, separate processes)

Advanced Patterns:
- Producer-Consumer (Queue)
- Worker Pool
- Pub-Sub
- Rate Limiting
"""

import asyncio
import queue
import threading
from concurrent.futures import ProcessPoolExecutor

# Producer-Consumer Pattern with Queue
def producer_consumer_example():
    task_queue = queue.Queue(maxsize=10)
    
    def producer():
        for i in range(20):
            item = f"item_{i}"
            task_queue.put(item)
            print(f"Produced: {item}")
    
    def consumer(name):
        while True:
            try:
                item = task_queue.get(timeout=2)
                print(f"{name} consumed: {item}")
                task_queue.task_done()
            except queue.Empty:
                break
    
    # Start producer
    prod_thread = threading.Thread(target=producer)
    prod_thread.start()
    
    # Start multiple consumers
    consumers = []
    for i in range(3):
        t = threading.Thread(target=consumer, args=(f"Consumer-{i}",))
        consumers.append(t)
        t.start()
    
    prod_thread.join()
    for t in consumers:
        t.join()


# Async Rate Limiter
class AsyncRateLimiter:
    """Per second rate limiting"""
    
    def __init__(self, max_calls: int, period: float = 1.0):
        self.max_calls = max_calls
        self.period = period
        self.semaphore = asyncio.Semaphore(max_calls)
    
    async def acquire(self):
        await self.semaphore.acquire()
        asyncio.get_event_loop().call_later(
            self.period, self.semaphore.release
        )
    
    async def __aenter__(self):
        await self.acquire()
        return self
    
    async def __aexit__(self, *args):
        pass

# Usage:
# limiter = AsyncRateLimiter(max_calls=5, period=1.0)
# async with limiter:
#     await make_api_call()


# ============================================================
# Q29: Python mein Functional Programming
# ============================================================
"""
Answer:
Functional Programming (FP) ek paradigm hai jismein:
1. Pure functions (same input = same output, no side effects)
2. Immutability (data change nahi karna)
3. First-class functions (functions as values)
4. Higher-order functions (functions jo functions accept/return kare)

Python mein FP tools:
- map(), filter(), reduce()
- lambda
- functools module (partial, lru_cache, reduce)
- itertools module
- Comprehensions
"""

from functools import partial, lru_cache, reduce
from itertools import chain, groupby, product, combinations
from operator import add, mul

# Pure Function (no side effects)
def pure_add(a, b):
    return a + b  # Same input always gives same output

# Impure Function (side effects)
total = 0
def impure_add(a, b):
    global total
    total += a + b  # Side effect - global variable modify
    return total


# Higher-Order Functions
def apply_operation(numbers, operation):
    """Function ko argument mein accept karta hai"""
    return [operation(n) for n in numbers]

numbers = [1, 2, 3, 4, 5]
doubled = apply_operation(numbers, lambda x: x * 2)
squared = apply_operation(numbers, lambda x: x ** 2)
print(doubled)  # [2, 4, 6, 8, 10]
print(squared)  # [1, 4, 9, 16, 25]


# Partial Functions
def power(base, exponent):
    return base ** exponent

square = partial(power, exponent=2)  # exponent fix kar diya
cube = partial(power, exponent=3)

print(square(5))  # 25
print(cube(3))    # 27


# Function Composition
def compose(*functions):
    """Multiple functions ko combine karo"""
    def composed(x):
        result = x
        for func in reversed(functions):
            result = func(result)
        return result
    return composed

add_one = lambda x: x + 1
double = lambda x: x * 2
square = lambda x: x ** 2

# Right to left: square → double → add_one
transform = compose(add_one, double, square)
print(transform(3))  # square(3)=9, double(9)=18, add_one(18)=19


# lru_cache - Memoization (caching)
@lru_cache(maxsize=128)
def fibonacci(n):
    if n < 2:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

print(fibonacci(100))  # Instant! Cached results use hote hain


# itertools examples
# chain - Multiple iterables ko ek mein combine
combined = list(chain([1, 2], [3, 4], [5, 6]))
print(combined)  # [1, 2, 3, 4, 5, 6]

# groupby - Group elements
data = sorted([
    {"city": "Delhi", "name": "Vikas"},
    {"city": "Mumbai", "name": "Rahul"},
    {"city": "Delhi", "name": "Priya"},
    {"city": "Mumbai", "name": "Amit"},
], key=lambda x: x["city"])

for city, group in groupby(data, key=lambda x: x["city"]):
    print(f"{city}: {[p['name'] for p in group]}")


# ============================================================
# Q30: Python mein Dependency Injection
# ============================================================
"""
Answer:
Dependency Injection (DI) ek design pattern hai jismein objects
apni dependencies khud create nahi karte, bahar se inject ki jaati hain.

Benefits:
- Loose coupling
- Easy testing (mock inject kar sakte ho)
- Code reusable hota hai
- Single Responsibility Principle follow hota hai

Python mein DI:
- Constructor injection (most common)
- Method injection
- Property injection
- DI containers (dependency-injector library)

Real-Life Example:
- Database connection inject karna
- Email service inject karna
- Payment gateway inject karna
"""

from abc import ABC, abstractmethod

# Without DI (tightly coupled) - BAD
class BadOrderService:
    def __init__(self):
        self.db = MySQLDatabase()  # Hardcoded dependency!
        self.email = GmailService()  # Hardcoded!
    
    def place_order(self, order):
        self.db.save(order)
        self.email.send(f"Order {order} placed!")


# With DI (loosely coupled) - GOOD
class DatabaseInterface(ABC):
    @abstractmethod
    def save(self, data): pass
    
    @abstractmethod
    def find(self, query): pass

class EmailInterface(ABC):
    @abstractmethod
    def send(self, message): pass

class MySQLDatabase(DatabaseInterface):
    def save(self, data):
        print(f"MySQL: Saved {data}")
    
    def find(self, query):
        print(f"MySQL: Finding {query}")
        return []

class MongoDatabase(DatabaseInterface):
    def save(self, data):
        print(f"MongoDB: Saved {data}")
    
    def find(self, query):
        print(f"MongoDB: Finding {query}")
        return []

class GmailService(EmailInterface):
    def send(self, message):
        print(f"Gmail: {message}")

class SendGridService(EmailInterface):
    def send(self, message):
        print(f"SendGrid: {message}")


# Good OrderService with DI
class GoodOrderService:
    def __init__(self, db: DatabaseInterface, email: EmailInterface):
        self.db = db        # Injected!
        self.email = email  # Injected!
    
    def place_order(self, order):
        self.db.save(order)
        self.email.send(f"Order {order} placed!")

# Production
service = GoodOrderService(MySQLDatabase(), GmailService())
service.place_order("ORD-001")

# Testing - Mock inject karo!
# mock_db = Mock(spec=DatabaseInterface)
# mock_email = Mock(spec=EmailInterface)
# test_service = GoodOrderService(mock_db, mock_email)


# ============================================================
# Q31: Python mein Concurrency with asyncio Advanced
# ============================================================
"""
Answer:
Advanced asyncio patterns:
1. Semaphore - Concurrent tasks limit karna
2. Event - Tasks ke beech signal dena
3. Lock - Shared resource protect karna
4. Queue - Async producer-consumer
5. TaskGroup - Structured concurrency (Python 3.11+)
"""

import asyncio

# Semaphore - API rate limiting
async def fetch_with_limit(semaphore, url):
    async with semaphore:  # Max 3 concurrent requests
        print(f"Fetching {url}")
        await asyncio.sleep(1)
        return f"Data from {url}"

async def rate_limited_fetcher():
    semaphore = asyncio.Semaphore(3)  # Max 3 at a time
    urls = [f"api.com/{i}" for i in range(10)]
    
    tasks = [fetch_with_limit(semaphore, url) for url in urls]
    results = await asyncio.gather(*tasks)
    return results


# Async Queue - Producer Consumer
async def async_producer(queue):
    for i in range(10):
        await queue.put(f"item_{i}")
        print(f"Produced item_{i}")
        await asyncio.sleep(0.1)
    
    # Signal end
    await queue.put(None)

async def async_consumer(queue, name):
    while True:
        item = await queue.get()
        if item is None:
            await queue.put(None)  # Signal other consumers
            break
        print(f"{name} processing {item}")
        await asyncio.sleep(0.2)
        queue.task_done()


# TaskGroup (Python 3.11+) - Structured concurrency
async def task_group_example():
    async with asyncio.TaskGroup() as tg:
        task1 = tg.create_task(asyncio.sleep(1))
        task2 = tg.create_task(asyncio.sleep(2))
        # All tasks must complete or all are cancelled


# ============================================================
# Q32: Python mein Web Development (Flask/FastAPI)
# ============================================================
"""
Answer:
Python mein popular web frameworks:
1. Flask - Lightweight, simple, microframework
2. FastAPI - Modern, fast, async support, automatic docs
3. Django - Full-featured, batteries-included

FastAPI vs Flask:
- FastAPI: Faster, async, type hints se validation, auto Swagger docs
- Flask: Simple, large ecosystem, more mature

Real-Life Example:
- REST API banani ho to FastAPI best hai
- Simple website + API to Flask
- Full web app with admin panel to Django
"""

# ============ FLASK EXAMPLE ============
"""
from flask import Flask, jsonify, request

app = Flask(__name__)

# In-memory database
todos = []

@app.route('/todos', methods=['GET'])
def get_todos():
    return jsonify(todos)

@app.route('/todos', methods=['POST'])
def create_todo():
    data = request.get_json()
    todo = {
        'id': len(todos) + 1,
        'title': data['title'],
        'completed': False
    }
    todos.append(todo)
    return jsonify(todo), 201

@app.route('/todos/<int:todo_id>', methods=['PUT'])
def update_todo(todo_id):
    todo = next((t for t in todos if t['id'] == todo_id), None)
    if not todo:
        return jsonify({'error': 'Not found'}), 404
    data = request.get_json()
    todo.update(data)
    return jsonify(todo)

if __name__ == '__main__':
    app.run(debug=True)
"""

# ============ FASTAPI EXAMPLE ============
"""
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI(title="Todo API")

# Pydantic model for validation
class TodoCreate(BaseModel):
    title: str
    description: Optional[str] = None

class TodoResponse(BaseModel):
    id: int
    title: str
    description: Optional[str]
    completed: bool

todos_db = []

@app.get("/todos", response_model=List[TodoResponse])
async def get_todos():
    return todos_db

@app.post("/todos", response_model=TodoResponse, status_code=201)
async def create_todo(todo: TodoCreate):
    new_todo = {
        "id": len(todos_db) + 1,
        "title": todo.title,
        "description": todo.description,
        "completed": False
    }
    todos_db.append(new_todo)
    return new_todo

@app.get("/todos/{todo_id}", response_model=TodoResponse)
async def get_todo(todo_id: int):
    todo = next((t for t in todos_db if t["id"] == todo_id), None)
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    return todo

@app.put("/todos/{todo_id}")
async def update_todo(todo_id: int, todo: TodoCreate):
    existing = next((t for t in todos_db if t["id"] == todo_id), None)
    if not existing:
        raise HTTPException(status_code=404, detail="Todo not found")
    existing["title"] = todo.title
    existing["description"] = todo.description
    return existing

# Run: uvicorn main:app --reload
# Docs: http://localhost:8000/docs (Swagger UI automatic!)
"""


# ============================================================
# Q33: Python mein Database Operations (SQLAlchemy)
# ============================================================
"""
Answer:
SQLAlchemy Python ka most popular ORM (Object Relational Mapper) hai.
Ye Python objects ko database tables mein map karta hai.

Components:
1. Engine: Database connection
2. Session: Transaction management
3. Model: Table definition
4. Query: Data fetch/modify

Real-Life Example:
- E-commerce app ka database
- User management system
- Blog with posts and comments
"""

"""
from sqlalchemy import create_engine, Column, Integer, String, ForeignKey, Float
from sqlalchemy.orm import declarative_base, sessionmaker, relationship

# Database setup
engine = create_engine("sqlite:///shop.db", echo=True)
Session = sessionmaker(bind=engine)
Base = declarative_base()

# Models
class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True)
    name = Column(String(100), nullable=False)
    email = Column(String(200), unique=True, nullable=False)
    
    # Relationship
    orders = relationship("Order", back_populates="user")
    
    def __repr__(self):
        return f"User(id={self.id}, name={self.name})"

class Product(Base):
    __tablename__ = "products"
    
    id = Column(Integer, primary_key=True)
    name = Column(String(200), nullable=False)
    price = Column(Float, nullable=False)
    stock = Column(Integer, default=0)

class Order(Base):
    __tablename__ = "orders"
    
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    total = Column(Float)
    
    user = relationship("User", back_populates="orders")

# Create tables
Base.metadata.create_all(engine)

# CRUD Operations
session = Session()

# Create
new_user = User(name="Vikas", email="vikas@example.com")
session.add(new_user)
session.commit()

# Read
users = session.query(User).filter(User.name == "Vikas").all()
user = session.query(User).get(1)

# Update
user.name = "Vikas Kumar"
session.commit()

# Delete
session.delete(user)
session.commit()

session.close()
"""


# ============================================================
# Q34: Python mein Comprehensions Advanced
# ============================================================
"""
Answer:
Advanced comprehension patterns jo interviews mein poochhe jaate hain.
"""

# Nested comprehension with condition
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]

# Flatten matrix
flat = [num for row in matrix for num in row]
print(flat)  # [1, 2, 3, 4, 5, 6, 7, 8, 9]

# Transpose matrix
transposed = [[row[i] for row in matrix] for i in range(3)]
print(transposed)  # [[1, 4, 7], [2, 5, 8], [3, 6, 9]]

# Walrus operator in comprehension (Python 3.8+)
import math
numbers = [2, -1, 4, -3, 5, -2, 8]
# Sirf positive numbers ka square root, aur result bhi store karo
results = [
    (n, sqrt) 
    for n in numbers 
    if n > 0 
    if (sqrt := math.sqrt(n)) > 1.5
]
print(results)  # [(4, 2.0), (5, 2.236...), (8, 2.828...)]


# Dict comprehension - Invert dictionary
original = {"a": 1, "b": 2, "c": 3}
inverted = {v: k for k, v in original.items()}
print(inverted)  # {1: 'a', 2: 'b', 3: 'c'}

# Group by first letter
words = ["apple", "banana", "avocado", "blueberry", "cherry", "apricot"]
grouped = {}
for word in words:
    grouped.setdefault(word[0], []).append(word)
print(grouped)
# {'a': ['apple', 'avocado', 'apricot'], 'b': ['banana', 'blueberry'], 'c': ['cherry']}


# ============================================================
# Q35: Python mein Error Handling Best Practices
# ============================================================
"""
Answer:
Error handling ke best practices:
1. Specific exceptions catch karo (bare except NEVER use karo)
2. Custom exceptions banao
3. Context managers use karo (resource cleanup)
4. Logging use karo (print nahi)
5. Fail fast - jaldi error raise karo
6. Exception chaining (from keyword)
"""

import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# BAD - Bare except
# try:
#     something()
# except:  # NEVER do this! Catches SystemExit, KeyboardInterrupt too
#     pass

# GOOD - Specific exception
try:
    value = int("abc")
except ValueError as e:
    logger.error(f"Invalid value: {e}")


# Exception Chaining
class DatabaseError(Exception):
    pass

def connect_database(url):
    try:
        # Simulate connection error
        raise ConnectionError("Cannot connect to server")
    except ConnectionError as e:
        raise DatabaseError(f"Database connection failed: {url}") from e

# try:
#     connect_database("localhost:5432")
# except DatabaseError as e:
#     print(f"Error: {e}")
#     print(f"Caused by: {e.__cause__}")


# Custom Exception Hierarchy
class AppError(Exception):
    """Base application error"""
    def __init__(self, message, code=None):
        super().__init__(message)
        self.code = code

class ValidationError(AppError):
    """Input validation failed"""
    pass

class NotFoundError(AppError):
    """Resource not found"""
    pass

class AuthenticationError(AppError):
    """Authentication failed"""
    pass

def get_user(user_id):
    if not isinstance(user_id, int):
        raise ValidationError("User ID must be integer", code="INVALID_ID")
    if user_id <= 0:
        raise ValidationError("User ID must be positive", code="INVALID_ID")
    # Simulate not found
    raise NotFoundError(f"User {user_id} not found", code="USER_NOT_FOUND")


# ============================================================
# Q36: Python Internals - How Python Works
# ============================================================
"""
Answer:
Python code execution flow:

1. Source Code (.py) 
   ↓ Lexer (Tokenization)
2. Tokens 
   ↓ Parser (AST generation)
3. Abstract Syntax Tree (AST)
   ↓ Compiler
4. Bytecode (.pyc) 
   ↓ Python Virtual Machine (PVM)
5. Machine Code → Execution

Key Concepts:
- Everything is an object (int, str, function, class sab objects hain)
- Name binding (variables are labels, not boxes)
- Namespace & Scope (LEGB rule)
- Python is both compiled AND interpreted
"""

import dis  # Disassembler - bytecode dekhne ke liye

# Bytecode dekhna
def add(a, b):
    return a + b

print("Bytecode of add():")
dis.dis(add)
# LOAD_FAST    0 (a)
# LOAD_FAST    1 (b)  
# BINARY_ADD
# RETURN_VALUE


# LEGB Rule (Variable Lookup Order)
"""
L - Local: Function ke andar
E - Enclosing: Outer function (closure)
G - Global: Module level
B - Built-in: Python built-ins (print, len, etc.)
"""

x = "global"

def outer():
    x = "enclosing"
    
    def inner():
        x = "local"
        print(x)  # "local" (L)
    
    inner()
    print(x)  # "enclosing" (E)

outer()
print(x)  # "global" (G)


# Object Identity and Equality
a = [1, 2, 3]
b = [1, 2, 3]
c = a

print(a == b)   # True (same value)
print(a is b)   # False (different objects)
print(a is c)   # True (same object)
print(id(a) == id(c))  # True


# ============================================================
# Q37: Python mein Regular Expressions (Regex)
# ============================================================
"""
Answer:
Regex (Regular Expressions) text pattern matching ke liye use hota hai.
Python mein 're' module use karte hain.

Common Patterns:
. = Any character
\d = Digit [0-9]
\w = Word character [a-zA-Z0-9_]
\s = Whitespace
* = 0 or more
+ = 1 or more
? = 0 or 1
{n} = Exactly n times
[] = Character class
^ = Start of string
$ = End of string
() = Group

Real-Life Example:
- Email validation
- Phone number extract
- Log file parsing
- Data cleaning
"""

import re

# Basic matching
text = "My phone number is 9876543210 and email is vikas@gmail.com"

# Find phone number
phone = re.search(r'\d{10}', text)
if phone:
    print(f"Phone: {phone.group()}")  # 9876543210

# Find email
email = re.search(r'[\w.]+@[\w.]+', text)
if email:
    print(f"Email: {email.group()}")  # vikas@gmail.com


# Email validation
def validate_email(email):
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return bool(re.match(pattern, email))

print(validate_email("vikas@gmail.com"))     # True
print(validate_email("invalid@.com"))         # False


# Find all matches
text = "Prices: $10, $25.50, $100, $3.99"
prices = re.findall(r'\$[\d.]+', text)
print(prices)  # ['$10', '$25.50', '$100', '$3.99']


# Substitution
text = "Hello    World    Python"
clean = re.sub(r'\s+', ' ', text)  # Multiple spaces → single space
print(clean)  # "Hello World Python"


# Named groups
log_line = "2024-01-15 10:30:45 ERROR Database connection failed"
pattern = r'(?P<date>\d{4}-\d{2}-\d{2}) (?P<time>\d{2}:\d{2}:\d{2}) (?P<level>\w+) (?P<message>.*)'

match = re.match(pattern, log_line)
if match:
    print(f"Date: {match.group('date')}")      # 2024-01-15
    print(f"Level: {match.group('level')}")    # ERROR
    print(f"Message: {match.group('message')}")  # Database connection failed


# Password validation
def validate_password(password):
    """
    At least 8 chars, 1 uppercase, 1 lowercase, 1 digit, 1 special char
    """
    if len(password) < 8:
        return False
    if not re.search(r'[A-Z]', password):
        return False
    if not re.search(r'[a-z]', password):
        return False
    if not re.search(r'\d', password):
        return False
    if not re.search(r'[!@#$%^&*]', password):
        return False
    return True

print(validate_password("Vikas@123"))  # True
print(validate_password("weak"))       # False


# ============================================================
# Q38: Python mein Important Built-in Functions
# ============================================================
"""
Answer:
Python ki important built-in functions jo interview mein poochi jaati hain.
"""

# enumerate() - Index ke saath iterate
fruits = ["apple", "banana", "cherry"]
for index, fruit in enumerate(fruits, start=1):
    print(f"{index}. {fruit}")

# zip() - Multiple lists ko combine
names = ["Vikas", "Rahul", "Priya"]
scores = [95, 87, 92]
grades = ["A+", "B+", "A"]

for name, score, grade in zip(names, scores, grades):
    print(f"{name}: {score} ({grade})")

# any() and all()
numbers = [1, 2, 3, 4, 5]
print(any(n > 4 for n in numbers))  # True (koi ek bhi > 4)
print(all(n > 0 for n in numbers))  # True (sab > 0)
print(all(n > 3 for n in numbers))  # False (sab > 3 nahi)

# sorted() with key
students = [("Rahul", 85), ("Priya", 92), ("Amit", 78)]
by_marks = sorted(students, key=lambda x: x[1], reverse=True)
print(by_marks)  # [('Priya', 92), ('Rahul', 85), ('Amit', 78)]

# map() - Apply function to all elements
words = ["hello", "world", "python"]
upper_words = list(map(str.upper, words))
print(upper_words)  # ['HELLO', 'WORLD', 'PYTHON']

# filter() - Filter elements
numbers = range(1, 21)
even = list(filter(lambda x: x % 2 == 0, numbers))
print(even)  # [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]

# isinstance() and issubclass()
print(isinstance(42, int))        # True
print(isinstance("hi", (str, int)))  # True (any of these types)
print(issubclass(bool, int))      # True (bool is subclass of int)

# getattr(), setattr(), hasattr()
class Config:
    debug = True
    port = 8080

config = Config()
print(getattr(config, "port"))           # 8080
print(getattr(config, "host", "localhost"))  # "localhost" (default)
setattr(config, "host", "0.0.0.0")
print(hasattr(config, "host"))           # True


# ============================================================
# Q39: Python Interview Coding Problems
# ============================================================
"""
Answer:
Common coding problems jo Python interviews mein pooche jaate hain.
"""

# 1. Two Sum
def two_sum(nums, target):
    """Find two indices whose values sum to target"""
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []

print(two_sum([2, 7, 11, 15], 9))  # [0, 1]


# 2. Reverse a string without built-in reverse
def reverse_string(s):
    return s[::-1]

# Or manually:
def reverse_string_manual(s):
    result = ""
    for char in s:
        result = char + result
    return result

print(reverse_string("Python"))  # nohtyP


# 3. Check Palindrome
def is_palindrome(s):
    s = s.lower().replace(" ", "")
    return s == s[::-1]

print(is_palindrome("racecar"))  # True
print(is_palindrome("A man a plan a canal Panama".replace(" ", "")))  # True


# 4. Fibonacci (Multiple approaches)
# Iterative
def fib_iterative(n):
    if n <= 1:
        return n
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b

# With memoization
@lru_cache(maxsize=None)
def fib_memo(n):
    if n <= 1:
        return n
    return fib_memo(n-1) + fib_memo(n-2)


# 5. Find duplicates in a list
def find_duplicates(lst):
    seen = set()
    duplicates = set()
    for item in lst:
        if item in seen:
            duplicates.add(item)
        seen.add(item)
    return list(duplicates)

print(find_duplicates([1, 2, 3, 2, 4, 3, 5]))  # [2, 3]


# 6. Flatten nested list
def flatten(lst):
    result = []
    for item in lst:
        if isinstance(item, list):
            result.extend(flatten(item))
        else:
            result.append(item)
    return result

print(flatten([1, [2, 3], [4, [5, 6]], 7]))  # [1, 2, 3, 4, 5, 6, 7]


# 7. Anagram check
def are_anagrams(s1, s2):
    return sorted(s1.lower()) == sorted(s2.lower())

print(are_anagrams("listen", "silent"))  # True


# 8. Find missing number in 1 to n
def find_missing(nums, n):
    expected_sum = n * (n + 1) // 2
    actual_sum = sum(nums)
    return expected_sum - actual_sum

print(find_missing([1, 2, 4, 5, 6], 6))  # 3


# 9. Matrix rotation (90 degrees clockwise)
def rotate_matrix(matrix):
    n = len(matrix)
    # Transpose
    for i in range(n):
        for j in range(i, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    # Reverse each row
    for row in matrix:
        row.reverse()
    return matrix


# 10. LRU Cache implementation
from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity):
        self.cache = OrderedDict()
        self.capacity = capacity
    
    def get(self, key):
        if key not in self.cache:
            return -1
        self.cache.move_to_end(key)
        return self.cache[key]
    
    def put(self, key, value):
        if key in self.cache:
            self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.capacity:
            self.cache.popitem(last=False)  # Remove oldest

cache = LRUCache(3)
cache.put("a", 1)
cache.put("b", 2)
cache.put("c", 3)
print(cache.get("a"))  # 1 (moves 'a' to end)
cache.put("d", 4)      # Removes 'b' (oldest)
print(cache.get("b"))  # -1 (removed)


# ============================================================
# Q40: Python mein Pandas & NumPy Basics (Data Science)
# ============================================================
"""
Answer:
NumPy: Numerical computing library (arrays, math operations)
Pandas: Data manipulation library (DataFrames, like Excel in Python)

Ye dono Data Science aur Backend development mein bahut use hote hain.

Real-Life Example:
- CSV file read karke analysis
- Database data process karna
- API response data transform karna
"""

"""
import numpy as np
import pandas as pd

# ===== NumPy =====
# Create arrays
arr = np.array([1, 2, 3, 4, 5])
print(arr * 2)       # [2, 4, 6, 8, 10] - vectorized operation
print(arr.mean())    # 3.0
print(arr.std())     # 1.414

# 2D array
matrix = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
print(matrix.shape)  # (3, 3)
print(matrix[0:2, 1:3])  # Slicing: [[2,3], [5,6]]

# Random numbers
random_arr = np.random.randint(1, 100, size=(3, 4))
print(random_arr)

# ===== Pandas =====
# Create DataFrame
data = {
    'Name': ['Vikas', 'Rahul', 'Priya', 'Amit'],
    'Age': [25, 28, 23, 30],
    'City': ['Delhi', 'Mumbai', 'Delhi', 'Pune'],
    'Salary': [50000, 60000, 45000, 70000]
}
df = pd.DataFrame(data)
print(df)

# Basic operations
print(df.describe())      # Statistics
print(df['Salary'].mean())  # Average salary

# Filtering
delhi_people = df[df['City'] == 'Delhi']
high_salary = df[df['Salary'] > 50000]

# GroupBy
city_avg = df.groupby('City')['Salary'].mean()
print(city_avg)

# Read CSV
# df = pd.read_csv('data.csv')
# df.to_csv('output.csv', index=False)

# Apply function
df['Tax'] = df['Salary'].apply(lambda x: x * 0.1)
print(df)
"""


# ============================================================
# Q41: Python mein Important Tricks & Tips
# ============================================================
"""
Answer:
Python ke useful tricks jo interviews mein impress karte hain.
"""

# 1. Swap without temp variable
a, b = 10, 20
a, b = b, a
print(a, b)  # 20, 10

# 2. Multiple assignment
x = y = z = 0
a, b, c = 1, 2, 3

# 3. Ternary operator
age = 20
status = "Adult" if age >= 18 else "Minor"

# 4. Chained comparison
x = 15
print(10 < x < 20)  # True (10 < 15 AND 15 < 20)

# 5. Unpacking
first, *middle, last = [1, 2, 3, 4, 5]
print(first)   # 1
print(middle)  # [2, 3, 4]
print(last)    # 5

# 6. Dictionary merge (Python 3.9+)
dict1 = {"a": 1, "b": 2}
dict2 = {"b": 3, "c": 4}
merged = dict1 | dict2  # {'a': 1, 'b': 3, 'c': 4}
# Or: merged = {**dict1, **dict2}

# 7. String multiplication
print("Ha" * 3)  # HaHaHa
print("-" * 50)  # Line separator

# 8. Reverse anything with slicing
my_list = [1, 2, 3, 4, 5]
print(my_list[::-1])  # [5, 4, 3, 2, 1]
print("Python"[::-1])  # nohtyP

# 9. Check if list is empty (Pythonic way)
my_list = []
if not my_list:  # Pythonic!
    print("List is empty")
# DON'T: if len(my_list) == 0

# 10. collections module
from collections import Counter, defaultdict, deque, namedtuple

# Counter - element frequency
words = ["apple", "banana", "apple", "cherry", "banana", "apple"]
count = Counter(words)
print(count)  # Counter({'apple': 3, 'banana': 2, 'cherry': 1})
print(count.most_common(2))  # [('apple', 3), ('banana', 2)]

# defaultdict - missing key pe default value
word_lengths = defaultdict(list)
for word in ["hi", "hello", "hey", "world", "win"]:
    word_lengths[len(word)].append(word)
print(dict(word_lengths))  # {2: ['hi'], 5: ['hello', 'world'], 3: ['hey', 'win']}

# deque - efficient append/pop from both ends
d = deque([1, 2, 3])
d.appendleft(0)  # [0, 1, 2, 3]
d.pop()          # [0, 1, 2]
d.rotate(1)      # [2, 0, 1]

# namedtuple - lightweight class
Point = namedtuple('Point', ['x', 'y'])
p = Point(3, 4)
print(p.x, p.y)  # 3 4


# ============================================================
# Q42: Python vs Other Languages - Interview Comparison
# ============================================================
"""
Answer:

Python vs Java:
- Python: Dynamic typing, less code, slower execution
- Java: Static typing, verbose, faster (JIT), better for enterprise

Python vs JavaScript:
- Python: Backend/ML/Data Science, indentation-based
- JS: Full-stack (frontend+backend), event-driven, async by nature

Python vs C++:
- Python: Easy, slow, high-level, garbage collected
- C++: Complex, fast, low-level, manual memory management

Python vs Go:
- Python: Versatile, large ecosystem, GIL issue
- Go: Concurrent (goroutines), compiled, fast, simpler concurrency

When to use Python:
1. Data Science / Machine Learning
2. Scripting & Automation
3. Web Development (Django/FastAPI)
4. Prototyping (quick development)
5. DevOps / Infrastructure

When NOT to use Python:
1. Mobile apps (use Swift/Kotlin)
2. Real-time systems (use C/C++)
3. Heavy frontend (use JavaScript)
4. System programming (use Rust/C)
"""


# ============================================================
# Q43: Python mein Walrus Operator (:=) - Python 3.8+
# ============================================================
"""
Answer:
Walrus operator (:=) assignment expression hai. Ye ek expression ke
andar value assign karta hai.

Naam isliye "walrus" hai kyunki := emoji walrus jaisa dikhta hai.

Use Cases:
- while loops mein
- if conditions mein
- List comprehensions mein
"""

# Without walrus
data = input("Enter: ") if False else "hello"
# if len(data) > 5:
#     print(f"Too long: {len(data)} chars")

# With walrus - assignment + check ek line mein
if (n := len("hello world")) > 5:
    print(f"String is {n} characters long")  # n already assigned!

# While loop - common pattern
# Without walrus:
# line = input()
# while line != "quit":
#     process(line)
#     line = input()

# With walrus:
# while (line := input()) != "quit":
#     process(line)

# List comprehension with walrus
import math
numbers = [2, 4, 7, 16, 25, 30]
results = [
    (n, sqrt)
    for n in numbers
    if (sqrt := math.sqrt(n)) == int(sqrt)  # Perfect squares only
]
print(results)  # [(4, 2.0), (16, 4.0), (25, 5.0)]


# ============================================================
# Q44: Python mein match-case (Structural Pattern Matching) 3.10+
# ============================================================
"""
Answer:
Python 3.10 mein match-case aaya (JavaScript ke switch jaisa but POWERFUL).
Ye sirf value match nahi karta, structure bhi match karta hai.
"""

# Basic pattern matching
def http_status(status):
    match status:
        case 200:
            return "OK"
        case 404:
            return "Not Found"
        case 500:
            return "Internal Server Error"
        case _:  # default (wildcard)
            return "Unknown"

print(http_status(200))  # OK
print(http_status(404))  # Not Found


# Structural matching - ye powerful hai!
def process_command(command):
    match command.split():
        case ["quit"]:
            print("Quitting...")
        case ["hello", name]:
            print(f"Hello, {name}!")
        case ["add", *numbers]:
            total = sum(int(n) for n in numbers)
            print(f"Sum: {total}")
        case _:
            print("Unknown command")

process_command("hello Vikas")  # Hello, Vikas!
process_command("add 1 2 3 4")  # Sum: 10


# Matching with guards (conditions)
def categorize_age(person):
    match person:
        case {"name": name, "age": age} if age < 18:
            print(f"{name} is a minor")
        case {"name": name, "age": age} if age >= 18:
            print(f"{name} is an adult")

categorize_age({"name": "Vikas", "age": 25})  # Vikas is an adult
categorize_age({"name": "Rahul", "age": 15})  # Rahul is a minor


# ============================================================
# Q45: Python mein Abstract Base Classes (ABC)
# ============================================================
"""
Answer:
ABC (Abstract Base Class) ek blueprint/contract hai jo define karta hai
ki child classes ko kya kya methods implement karne ZARURI hain.

Abstract class ka direct object NAHI bana sakte.
Child class mein abstract methods implement karna mandatory hai.

Real-Life Example:
- Payment gateway interface (Razorpay, Stripe dono implement kare)
- Shape class (har shape ko area() implement karna hi hoga)
- Database interface (MySQL, Postgres dono same interface follow kare)
"""

from abc import ABC, abstractmethod

class PaymentGateway(ABC):
    """Abstract class - ye ek contract hai"""
    
    @abstractmethod
    def process_payment(self, amount: float) -> bool:
        """Har gateway ko ye implement karna hoga"""
        pass
    
    @abstractmethod
    def refund(self, transaction_id: str) -> bool:
        pass
    
    def log_transaction(self, details: str):
        """Non-abstract method - common functionality"""
        print(f"[LOG] {details}")

# gateway = PaymentGateway()  # ERROR! Cannot instantiate abstract class

class RazorpayGateway(PaymentGateway):
    def process_payment(self, amount: float) -> bool:
        print(f"Razorpay: Processing ₹{amount}")
        self.log_transaction(f"Payment of ₹{amount}")
        return True
    
    def refund(self, transaction_id: str) -> bool:
        print(f"Razorpay: Refunding {transaction_id}")
        return True

class StripeGateway(PaymentGateway):
    def process_payment(self, amount: float) -> bool:
        print(f"Stripe: Processing ${amount}")
        return True
    
    def refund(self, transaction_id: str) -> bool:
        print(f"Stripe: Refunding {transaction_id}")
        return True

# Polymorphism in action
def checkout(gateway: PaymentGateway, amount: float):
    """Koi bhi gateway pass karo - same code chalega"""
    return gateway.process_payment(amount)

checkout(RazorpayGateway(), 500)  # Razorpay: Processing ₹500
checkout(StripeGateway(), 500)    # Stripe: Processing $500


# ============================================================
# BONUS: Quick Reference - Python One Liners
# ============================================================
"""
Useful Python one-liners for interviews:
"""

# 1. Reverse a list
reversed_list = [1, 2, 3, 4, 5][::-1]

# 2. Check palindrome
is_palindrome = lambda s: s == s[::-1]

# 3. Flatten list
flat = [x for sub in [[1,2],[3,4],[5,6]] for x in sub]

# 4. Remove duplicates preserving order
unique = list(dict.fromkeys([1, 2, 2, 3, 3, 4]))

# 5. Find most common element
most_common = max(set([1,2,2,3,3,3]), key=[1,2,2,3,3,3].count)

# 6. Transpose matrix
transposed = list(map(list, zip(*[[1,2],[3,4],[5,6]])))

# 7. FizzBuzz one-liner
fizzbuzz = ['FizzBuzz' if i%15==0 else 'Fizz' if i%3==0 else 'Buzz' if i%5==0 else i for i in range(1,101)]

# 8. Read file into list
# lines = open('file.txt').read().splitlines()

# 9. Merge two dicts
merged = {**{"a": 1}, **{"b": 2}}

# 10. Create dict from two lists
d = dict(zip(["a", "b", "c"], [1, 2, 3]))

print("""
============================================
🎉 PYTHON INTERVIEW PREPARATION COMPLETE!
============================================
Topics Covered:
✅ Basic: Data types, strings, file handling
✅ Intermediate: OOP, decorators, generators, closures
✅ Advanced: Metaclasses, async/await, GIL, memory management
✅ Patterns: Design patterns, DI, functional programming
✅ Practical: Testing, web frameworks, databases, regex
✅ Coding: Common interview problems with solutions
============================================
""")
