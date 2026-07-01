# ============================================================
# PYTHON INTERVIEW QUESTIONS - INTERMEDIATE LEVEL
# ============================================================

# ============================================================
# Q1: What are *args and **kwargs?
# ============================================================
# *args = variable number of positional arguments (tuple)
# **kwargs = variable number of keyword arguments (dict)

def my_function(*args, **kwargs):
    print(f"args: {args}")      # Tuple
    print(f"kwargs: {kwargs}")  # Dictionary

my_function(1, 2, 3, name="Rahul", age=25)
# args: (1, 2, 3)
# kwargs: {'name': 'Rahul', 'age': 25}

# Real use case
def calculate_sum(*numbers):
    return sum(numbers)

print(f"Sum: {calculate_sum(1, 2, 3, 4, 5)}")  # 15

# ============================================================
# Q2: What are Decorators?
# ============================================================
# Decorator = function jo doosri function ko modify kare bina code change kiye

import time

def timer_decorator(func):
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        end = time.time()
        print(f"{func.__name__} took {end - start:.4f} seconds")
        return result
    return wrapper

@timer_decorator
def slow_function():
    time.sleep(0.1)
    return "Done!"

result = slow_function()
print(result)

# Decorator with arguments
def repeat(n):
    def decorator(func):
        def wrapper(*args, **kwargs):
            for _ in range(n):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@repeat(3)
def say_hello():
    print("Hello!")

say_hello()

# ============================================================
# Q3: What are Generators?
# ============================================================
# Generator = function jo yield use kare (lazy evaluation)
# Memory efficient - ek waqt mein ek value generate karta hai

def fibonacci(n):
    a, b = 0, 1
    for _ in range(n):
        yield a
        a, b = b, a + b

# Generator use karo
fib = fibonacci(10)
print(f"Fibonacci: {list(fib)}")

# Generator Expression (like list comprehension but lazy)
squares_gen = (x**2 for x in range(10))  # Generator
squares_list = [x**2 for x in range(10)]  # List

import sys
print(f"Generator size: {sys.getsizeof(squares_gen)} bytes")
print(f"List size: {sys.getsizeof(squares_list)} bytes")

# ============================================================
# Q4: What is List Comprehension?
# ============================================================
# List Comprehension - concise way to create lists

# Normal way
squares = []
for i in range(10):
    squares.append(i**2)

# List comprehension
squares = [i**2 for i in range(10)]
print(f"Squares: {squares}")

# With condition
evens = [i for i in range(20) if i % 2 == 0]
print(f"Evens: {evens}")

# Dict comprehension
word = "hello"
char_count = {char: word.count(char) for char in set(word)}
print(f"Char count: {char_count}")

# Nested list comprehension
matrix = [[i*j for j in range(1, 4)] for i in range(1, 4)]
print(f"Matrix: {matrix}")

# ============================================================
# Q5: What is Exception Handling?
# ============================================================
# try-except-else-finally

def divide(a, b):
    try:
        result = a / b
    except ZeroDivisionError:
        print("Error: Division by zero!")
        return None
    except TypeError as e:
        print(f"Type Error: {e}")
        return None
    else:
        # Jab koi exception NA aaye
        print("Division successful!")
        return result
    finally:
        # Hamesha execute hoga
        print("Finally block executed")

print(divide(10, 2))
print(divide(10, 0))

# Custom Exception
class InsufficientBalanceError(Exception):
    def __init__(self, balance, amount):
        self.balance = balance
        self.amount = amount
        super().__init__(f"Cannot withdraw {amount}. Balance: {balance}")

def withdraw(balance, amount):
    if amount > balance:
        raise InsufficientBalanceError(balance, amount)
    return balance - amount

try:
    withdraw(1000, 1500)
except InsufficientBalanceError as e:
    print(f"Error: {e}")

# ============================================================
# Q6: What is OOP in Python? (Classes and Objects)
# ============================================================
class BankAccount:
    bank_name = "State Bank"  # Class variable

    def __init__(self, owner, balance=0):
        self.owner = owner          # Instance variable
        self.__balance = balance    # Private variable (name mangling)

    @property
    def balance(self):
        return self.__balance

    def deposit(self, amount):
        if amount > 0:
            self.__balance += amount
            return True
        return False

    def withdraw(self, amount):
        if 0 < amount <= self.__balance:
            self.__balance -= amount
            return True
        return False

    def __str__(self):
        return f"Account({self.owner}, Balance: {self.__balance})"

    def __repr__(self):
        return f"BankAccount('{self.owner}', {self.__balance})"

acc = BankAccount("Rahul", 5000)
acc.deposit(2000)
acc.withdraw(1000)
print(acc)  # Account(Rahul, Balance: 6000)

# ============================================================
# Q7: What is Inheritance?
# ============================================================
class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        raise NotImplementedError("Subclass must implement")

class Dog(Animal):
    def speak(self):
        return f"{self.name} says Woof!"

class Cat(Animal):
    def speak(self):
        return f"{self.name} says Meow!"

# Multiple Inheritance
class FlyingDog(Dog):
    def fly(self):
        return f"{self.name} is flying!"

dog = Dog("Buddy")
cat = Cat("Kitty")
print(dog.speak())
print(cat.speak())

# MRO (Method Resolution Order)
print(f"MRO: {FlyingDog.__mro__}")

# ============================================================
# Q8: What is the difference between @staticmethod and @classmethod?
# ============================================================
class MyClass:
    count = 0

    def __init__(self):
        MyClass.count += 1

    @classmethod
    def get_count(cls):
        # cls = class itself (MyClass)
        return f"Total objects: {cls.count}"

    @staticmethod
    def utility_method(x, y):
        # No self/cls - independent function
        return x + y

    def instance_method(self):
        # self = instance of the class
        return "I'm an instance method"

obj1 = MyClass()
obj2 = MyClass()
print(MyClass.get_count())           # Total objects: 2
print(MyClass.utility_method(5, 3))  # 8

# ============================================================
# Q9: What is map(), filter(), and reduce()?
# ============================================================
from functools import reduce

numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# map() - apply function to each element
squared = list(map(lambda x: x**2, numbers))
print(f"map (squared): {squared}")

# filter() - filter elements based on condition
evens = list(filter(lambda x: x % 2 == 0, numbers))
print(f"filter (evens): {evens}")

# reduce() - reduce to single value
total = reduce(lambda x, y: x + y, numbers)
print(f"reduce (sum): {total}")

# Combined example
result = reduce(lambda x, y: x + y,
                map(lambda x: x**2,
                    filter(lambda x: x % 2 == 0, numbers)))
print(f"Sum of squares of evens: {result}")

# ============================================================
# Q10: What is Shallow Copy vs Deep Copy?
# ============================================================
import copy

original = [[1, 2, 3], [4, 5, 6]]

# Shallow copy - copies outer list, inner lists are still references
shallow = copy.copy(original)
shallow[0][0] = 99
print(f"Original after shallow change: {original}")  # [[99, 2, 3], [4, 5, 6]]

# Deep copy - completely independent copy
original = [[1, 2, 3], [4, 5, 6]]
deep = copy.deepcopy(original)
deep[0][0] = 99
print(f"Original after deep change: {original}")  # [[1, 2, 3], [4, 5, 6]]

# ============================================================
# Q11: What is a Lambda Function?
# ============================================================
# Lambda = anonymous function (one-line function)

# Normal function
def add(a, b):
    return a + b

# Lambda equivalent
add_lambda = lambda a, b: a + b

print(f"Normal: {add(5, 3)}")
print(f"Lambda: {add_lambda(5, 3)}")

# Sorting with lambda
students = [("Rahul", 85), ("Priya", 92), ("Amit", 78)]
students.sort(key=lambda x: x[1], reverse=True)
print(f"Sorted by marks: {students}")

# ============================================================
# Q12: What are Closures?
# ============================================================
# Closure = inner function jo outer function ki variables remember kare

def multiplier(n):
    def multiply(x):
        return x * n  # n ko remember karta hai
    return multiply

double = multiplier(2)
triple = multiplier(3)
print(f"double(5): {double(5)}")  # 10
print(f"triple(5): {triple(5)}")  # 15

# ============================================================
# Q13: What is the 'with' statement (Context Manager)?
# ============================================================
# with statement automatically handles resource cleanup

# File handling with 'with'
# with open("test.txt", "w") as f:
#     f.write("Hello World")
# File automatically closed after block

# Custom context manager
class FileManager:
    def __init__(self, filename, mode):
        self.filename = filename
        self.mode = mode
        self.file = None

    def __enter__(self):
        self.file = open(self.filename, self.mode)
        return self.file

    def __exit__(self, exc_type, exc_val, exc_tb):
        if self.file:
            self.file.close()
        return False  # Don't suppress exceptions

# Using contextlib
from contextlib import contextmanager

@contextmanager
def timer_context():
    start = time.time()
    yield
    end = time.time()
    print(f"Time taken: {end - start:.4f}s")

with timer_context():
    total = sum(range(1000000))

# ============================================================
# Q14: What are Dunder/Magic Methods?
# ============================================================
class Vector:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)

    def __sub__(self, other):
        return Vector(self.x - other.x, self.y - other.y)

    def __mul__(self, scalar):
        return Vector(self.x * scalar, self.y * scalar)

    def __len__(self):
        return int((self.x**2 + self.y**2)**0.5)

    def __eq__(self, other):
        return self.x == other.x and self.y == other.y

    def __str__(self):
        return f"Vector({self.x}, {self.y})"

    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

v1 = Vector(3, 4)
v2 = Vector(1, 2)
print(f"v1 + v2 = {v1 + v2}")
print(f"v1 - v2 = {v1 - v2}")
print(f"v1 * 3 = {v1 * 3}")
print(f"len(v1) = {len(v1)}")

# ============================================================
# Q15: What is Pickling and Unpickling?
# ============================================================
import pickle

# Pickling = Python object -> byte stream (serialization)
data = {"name": "Rahul", "scores": [90, 85, 92]}

# Save to file
# with open("data.pkl", "wb") as f:
#     pickle.dump(data, f)

# Unpickling = byte stream -> Python object (deserialization)
# with open("data.pkl", "rb") as f:
#     loaded_data = pickle.load(f)

# In-memory pickling
pickled = pickle.dumps(data)
unpickled = pickle.loads(pickled)
print(f"Pickled size: {len(pickled)} bytes")
print(f"Unpickled: {unpickled}")

# ============================================================
# SUMMARY - INTERMEDIATE TIPS:
# - Decorators samjho (function ko modify karna)
# - Generators memory save karte hain (yield)
# - OOP concepts (inheritance, encapsulation, polymorphism)
# - Exception handling properly use karo
# - List/Dict comprehension practice karo
# - map/filter/reduce vs comprehension
# - Shallow vs Deep copy ka difference clear rakho
# ============================================================
