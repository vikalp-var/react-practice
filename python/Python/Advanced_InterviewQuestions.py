# ============================================================
# PYTHON INTERVIEW QUESTIONS - ADVANCED LEVEL
# ============================================================

# ============================================================
# Q1: What is GIL (Global Interpreter Lock)?
# ============================================================
# ANSWER:
# "GIL ek mutex (lock) hai jo CPython interpreter mein hota hai.
#  Ye ensure karta hai ki ek waqt mein sirf ek thread Python bytecode
#  execute kare. Iska matlab multithreading CPU-bound tasks ke liye
#  slow hai, but I/O-bound tasks ke liye theek hai."

# GIL Impact demonstration
import threading
import time
import multiprocessing

def cpu_bound_task(n):
    """CPU intensive work"""
    count = 0
    for i in range(n):
        count += i
    return count

# Single thread
start = time.time()
cpu_bound_task(10_000_000)
cpu_bound_task(10_000_000)
single_time = time.time() - start

# Multi thread (GIL ki wajah se faster nahi hoga)
start = time.time()
t1 = threading.Thread(target=cpu_bound_task, args=(10_000_000,))
t2 = threading.Thread(target=cpu_bound_task, args=(10_000_000,))
t1.start()
t2.start()
t1.join()
t2.join()
thread_time = time.time() - start

print(f"Single thread: {single_time:.4f}s")
print(f"Multi thread: {thread_time:.4f}s")
print("(Multi-thread is NOT faster due to GIL for CPU-bound tasks)")

# Solution: Use multiprocessing for CPU-bound tasks
# p1 = multiprocessing.Process(target=cpu_bound_task, args=(10_000_000,))

# ============================================================
# Q2: Multiprocessing vs Multithreading
# ============================================================
# | Feature        | Multithreading         | Multiprocessing          |
# |----------------|------------------------|--------------------------|
# | Memory         | Shared memory          | Separate memory          |
# | GIL            | Affected by GIL        | Not affected             |
# | Best for       | I/O-bound tasks        | CPU-bound tasks          |
# | Overhead       | Low                    | High (process creation)  |
# | Communication  | Easy (shared vars)     | IPC (Queue, Pipe)        |

# I/O-bound - Threading is better
import concurrent.futures

def io_bound_task(url):
    """Simulate I/O operation"""
    time.sleep(0.1)
    return f"Done: {url}"

urls = [f"url_{i}" for i in range(10)]

# ThreadPoolExecutor for I/O bound
start = time.time()
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as executor:
    results = list(executor.map(io_bound_task, urls))
print(f"ThreadPool time: {time.time() - start:.4f}s")

# ============================================================
# Q3: What are Metaclasses?
# ============================================================
# Metaclass = class of a class (class banane wali class)
# type is the default metaclass

# Everything in Python is an object, including classes
print(f"Type of int: {type(int)}")       # <class 'type'>
print(f"Type of str: {type(str)}")       # <class 'type'>

# Custom Metaclass
class SingletonMeta(type):
    _instances = {}

    def __call__(cls, *args, **kwargs):
        if cls not in cls._instances:
            cls._instances[cls] = super().__call__(*args, **kwargs)
        return cls._instances[cls]

class Database(metaclass=SingletonMeta):
    def __init__(self):
        self.connection = "Connected"

db1 = Database()
db2 = Database()
print(f"Singleton: db1 is db2 = {db1 is db2}")  # True

# ============================================================
# Q4: What are Descriptors?
# ============================================================
# Descriptor = object jo __get__, __set__, __delete__ implement kare

class Validator:
    def __init__(self, min_value=None, max_value=None):
        self.min_value = min_value
        self.max_value = max_value

    def __set_name__(self, owner, name):
        self.name = name

    def __get__(self, obj, objtype=None):
        if obj is None:
            return self
        return getattr(obj, f"_{self.name}", None)

    def __set__(self, obj, value):
        if self.min_value is not None and value < self.min_value:
            raise ValueError(f"{self.name} must be >= {self.min_value}")
        if self.max_value is not None and value > self.max_value:
            raise ValueError(f"{self.name} must be <= {self.max_value}")
        setattr(obj, f"_{self.name}", value)

class Student:
    age = Validator(min_value=0, max_value=120)
    marks = Validator(min_value=0, max_value=100)

    def __init__(self, name, age, marks):
        self.name = name
        self.age = age
        self.marks = marks

student = Student("Rahul", 20, 85)
print(f"Student: {student.name}, Age: {student.age}, Marks: {student.marks}")

try:
    student.age = -5  # Error!
except ValueError as e:
    print(f"Validation Error: {e}")

# ============================================================
# Q5: What are Coroutines and async/await?
# ============================================================
import asyncio

async def fetch_data(name, delay):
    """Simulate async I/O operation"""
    print(f"Starting {name}...")
    await asyncio.sleep(delay)
    print(f"Finished {name}!")
    return f"{name}: data"

async def main():
    # Run concurrently (not parallel - single thread)
    results = await asyncio.gather(
        fetch_data("API_1", 0.1),
        fetch_data("API_2", 0.1),
        fetch_data("API_3", 0.1),
    )
    print(f"Results: {results}")

# asyncio.run(main())  # Uncomment to run

# Async Generator
async def async_counter(n):
    for i in range(n):
        await asyncio.sleep(0.01)
        yield i

# ============================================================
# Q6: What are Abstract Classes?
# ============================================================
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass

    @abstractmethod
    def perimeter(self):
        pass

    def description(self):
        return f"I am a {self.__class__.__name__}"

class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return 3.14159 * self.radius ** 2

    def perimeter(self):
        return 2 * 3.14159 * self.radius

class Rectangle(Shape):
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

    def perimeter(self):
        return 2 * (self.width + self.height)

# shape = Shape()  # ERROR! Cannot instantiate abstract class
circle = Circle(5)
rect = Rectangle(4, 6)
print(f"Circle area: {circle.area():.2f}")
print(f"Rectangle area: {rect.area()}")
print(circle.description())

# ============================================================
# Q7: What is Monkey Patching?
# ============================================================
# Monkey Patching = runtime pe class/module ko modify karna

class MyClass:
    def original_method(self):
        return "Original"

# Monkey patch - replace method at runtime
def new_method(self):
    return "Patched!"

MyClass.original_method = new_method
obj = MyClass()
print(f"Monkey patched: {obj.original_method()}")  # "Patched!"

# Useful in testing (mocking)
# import unittest.mock
# with unittest.mock.patch('module.function') as mock_func:
#     mock_func.return_value = "mocked"

# ============================================================
# Q8: What are __slots__?
# ============================================================
# __slots__ = memory optimization for classes with fixed attributes

class WithoutSlots:
    def __init__(self, x, y):
        self.x = x
        self.y = y

class WithSlots:
    __slots__ = ['x', 'y']  # No __dict__ created

    def __init__(self, x, y):
        self.x = x
        self.y = y

import sys
obj1 = WithoutSlots(1, 2)
obj2 = WithSlots(1, 2)

print(f"Without slots: {sys.getsizeof(obj1.__dict__)} bytes (dict)")
# With slots: no __dict__, less memory
print(f"With slots: no __dict__ attribute")

# Cannot add new attributes with __slots__
try:
    obj2.z = 3  # ERROR!
except AttributeError as e:
    print(f"Slots error: {e}")

# ============================================================
# Q9: What is the difference between __new__ and __init__?
# ============================================================
# __new__: Creates the instance (called BEFORE __init__)
# __init__: Initializes the instance (called AFTER __new__)

class Singleton:
    _instance = None

    def __new__(cls, *args, **kwargs):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            print("Creating new instance")
        return cls._instance

    def __init__(self, value):
        self.value = value
        print(f"Initializing with value: {value}")

s1 = Singleton(1)
s2 = Singleton(2)
print(f"s1 is s2: {s1 is s2}")  # True
print(f"s1.value: {s1.value}")  # 2 (overwritten by second init)

# ============================================================
# Q10: What are Design Patterns in Python?
# ============================================================

# 1. Factory Pattern
class Animal:
    def speak(self):
        pass

class Dog(Animal):
    def speak(self):
        return "Woof!"

class Cat(Animal):
    def speak(self):
        return "Meow!"

def animal_factory(animal_type):
    animals = {"dog": Dog, "cat": Cat}
    return animals.get(animal_type.lower(), Animal)()

pet = animal_factory("dog")
print(f"Factory: {pet.speak()}")

# 2. Observer Pattern
class EventSystem:
    def __init__(self):
        self._listeners = {}

    def on(self, event, callback):
        self._listeners.setdefault(event, []).append(callback)

    def emit(self, event, *args, **kwargs):
        for callback in self._listeners.get(event, []):
            callback(*args, **kwargs)

events = EventSystem()
events.on("login", lambda user: print(f"User logged in: {user}"))
events.on("login", lambda user: print(f"Send welcome email to: {user}"))
events.emit("login", "Rahul")

# 3. Strategy Pattern
class SortStrategy:
    def sort(self, data):
        raise NotImplementedError

class BubbleSort(SortStrategy):
    def sort(self, data):
        # Simplified bubble sort
        arr = data.copy()
        n = len(arr)
        for i in range(n):
            for j in range(0, n-i-1):
                if arr[j] > arr[j+1]:
                    arr[j], arr[j+1] = arr[j+1], arr[j]
        return arr

class QuickSort(SortStrategy):
    def sort(self, data):
        return sorted(data)  # Using built-in for simplicity

class Sorter:
    def __init__(self, strategy):
        self.strategy = strategy

    def sort(self, data):
        return self.strategy.sort(data)

sorter = Sorter(QuickSort())
print(f"Sorted: {sorter.sort([5, 2, 8, 1, 9])}")

# ============================================================
# Q11: What is Memoization and Caching?
# ============================================================
from functools import lru_cache

# Without memoization - very slow for large n
def fib_slow(n):
    if n <= 1:
        return n
    return fib_slow(n-1) + fib_slow(n-2)

# With memoization - O(n) instead of O(2^n)
@lru_cache(maxsize=None)
def fib_fast(n):
    if n <= 1:
        return n
    return fib_fast(n-1) + fib_fast(n-2)

start = time.time()
print(f"fib_fast(100): {fib_fast(100)}")
print(f"Time: {time.time() - start:.6f}s")
print(f"Cache info: {fib_fast.cache_info()}")

# Manual memoization with decorator
def memoize(func):
    cache = {}
    def wrapper(*args):
        if args not in cache:
            cache[args] = func(*args)
        return cache[args]
    return wrapper

@memoize
def expensive_calculation(n):
    time.sleep(0.01)
    return n ** 2

# ============================================================
# Q12: What are Python Iterators (Protocol)?
# ============================================================
# Iterator Protocol: __iter__() and __next__()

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

# Custom range implementation
class MyRange:
    def __init__(self, start, stop, step=1):
        self.start = start
        self.stop = stop
        self.step = step

    def __iter__(self):
        current = self.start
        while current < self.stop:
            yield current
            current += self.step

    def __len__(self):
        return max(0, (self.stop - self.start + self.step - 1) // self.step)

    def __contains__(self, value):
        return self.start <= value < self.stop and (value - self.start) % self.step == 0

my_range = MyRange(0, 10, 2)
print(f"MyRange: {list(my_range)}")
print(f"5 in MyRange(0,10,2): {5 in my_range}")
print(f"4 in MyRange(0,10,2): {4 in my_range}")

# ============================================================
# Q13: What is the LEGB Rule (Scope)?
# ============================================================
# L - Local (function ke andar)
# E - Enclosing (outer function)
# G - Global (module level)
# B - Built-in (Python built-ins)

x = "global"  # Global

def outer():
    x = "enclosing"  # Enclosing

    def inner():
        x = "local"  # Local
        print(f"Inner: {x}")

    inner()
    print(f"Outer: {x}")

outer()
print(f"Global: {x}")

# nonlocal and global keywords
def counter():
    count = 0

    def increment():
        nonlocal count  # Access enclosing variable
        count += 1
        return count

    return increment

c = counter()
print(f"Count: {c()}, {c()}, {c()}")  # 1, 2, 3

# ============================================================
# Q14: What is dataclass (Python 3.7+)?
# ============================================================
from dataclasses import dataclass, field

@dataclass
class Point:
    x: float
    y: float

    def distance_from_origin(self):
        return (self.x**2 + self.y**2) ** 0.5

@dataclass(frozen=True)  # Immutable
class Color:
    r: int
    g: int
    b: int

@dataclass
class Inventory:
    name: str
    items: list = field(default_factory=list)
    quantity: int = 0

    def add_item(self, item):
        self.items.append(item)
        self.quantity += 1

p1 = Point(3, 4)
p2 = Point(3, 4)
print(f"Point: {p1}")
print(f"p1 == p2: {p1 == p2}")  # True (auto __eq__)
print(f"Distance: {p1.distance_from_origin():.2f}")

inv = Inventory("Warehouse")
inv.add_item("Laptop")
inv.add_item("Phone")
print(f"Inventory: {inv}")

# ============================================================
# Q15: What is the Walrus Operator (:=) Python 3.8+?
# ============================================================
# Walrus operator assigns AND returns value in expression

# Without walrus
data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
filtered = [x for x in data if x > 5]
length = len(filtered)
if length > 3:
    print(f"Found {length} items > 5")

# With walrus operator
if (n := len([x for x in data if x > 5])) > 3:
    print(f"Walrus: Found {n} items > 5")

# In while loops
import io
# while (line := input("Enter: ")) != "quit":
#     print(f"You entered: {line}")

# In comprehensions
results = [y for x in range(10) if (y := x**2) > 20]
print(f"Walrus in comprehension: {results}")

# ============================================================
# Q16: What are Type Hints (Python 3.5+)?
# ============================================================
from typing import List, Dict, Optional, Union, Tuple, Callable

def greet(name: str) -> str:
    return f"Hello, {name}!"

def process_items(items: List[int]) -> Dict[str, int]:
    return {
        "sum": sum(items),
        "count": len(items),
        "max": max(items)
    }

def find_user(user_id: int) -> Optional[str]:
    users = {1: "Rahul", 2: "Priya"}
    return users.get(user_id)

def apply_func(func: Callable[[int], int], value: int) -> int:
    return func(value)

print(greet("World"))
print(process_items([1, 2, 3, 4, 5]))
print(find_user(1))
print(apply_func(lambda x: x * 2, 5))

# ============================================================
# Q17: What is GC (Garbage Collection)?
# ============================================================
import gc

# Python uses Reference Counting + Cyclic GC

# Reference counting
class MyObj:
    def __init__(self, name):
        self.name = name

    def __del__(self):
        print(f"Destroying {self.name}")

# Circular reference problem
class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

# Create circular reference
a = Node(1)
b = Node(2)
a.next = b
b.next = a  # Circular!

# Reference counting can't handle this
# GC's cycle detector handles it
del a
del b
gc.collect()  # Force garbage collection

print(f"GC stats: {gc.get_stats()}")
print(f"GC threshold: {gc.get_threshold()}")

# ============================================================
# Q18: What are Weak References?
# ============================================================
import weakref

class ExpensiveObject:
    def __init__(self, name):
        self.name = name

    def __repr__(self):
        return f"ExpensiveObject({self.name})"

obj = ExpensiveObject("heavy")
weak_ref = weakref.ref(obj)

print(f"Weak ref alive: {weak_ref()}")  # ExpensiveObject(heavy)
del obj
print(f"Weak ref after del: {weak_ref()}")  # None

# WeakValueDictionary - cache that doesn't prevent GC
cache = weakref.WeakValueDictionary()

# ============================================================
# Q19: What are Protocol Classes (Structural Subtyping)?
# ============================================================
from typing import Protocol, runtime_checkable

@runtime_checkable
class Drawable(Protocol):
    def draw(self) -> str:
        ...

class Circle2:
    def draw(self) -> str:
        return "Drawing circle"

class Square:
    def draw(self) -> str:
        return "Drawing square"

# No inheritance needed! Just implement the method
def render(shape: Drawable) -> None:
    print(shape.draw())

render(Circle2())
render(Square())
print(f"Is Circle Drawable? {isinstance(Circle2(), Drawable)}")

# ============================================================
# Q20: What are Context Variables (Python 3.7+)?
# ============================================================
import contextvars

# Like thread-local but works with asyncio too
request_id = contextvars.ContextVar('request_id', default='unknown')

def process_request():
    print(f"Processing request: {request_id.get()}")

request_id.set("REQ-001")
process_request()

# Each async task can have its own context
request_id.set("REQ-002")
process_request()

# ============================================================
# SUMMARY - ADVANCED TIPS:
# - GIL samjho (CPU-bound = multiprocessing, I/O-bound = threading)
# - Metaclasses = class ki class (type)
# - async/await for concurrent I/O operations
# - Design Patterns practice karo (Singleton, Factory, Observer)
# - Memory management: reference counting + cyclic GC
# - __slots__ for memory optimization
# - __new__ vs __init__ clear rakho
# - Type hints code readability improve karte hain
# - Walrus operator (:=) for assignment in expressions
# - Protocol classes for structural subtyping (duck typing)
# ============================================================
