# ============================================
# PYTHON DECORATOR - Complete Guide (Hindi)
# ============================================

# ============================================
# INTERVIEW ANSWER - What is a Decorator?
# ============================================
#
# English Answer (Interview mein bolo):
# "A decorator in Python is a design pattern that allows us to
#  add new functionality to an existing function or method
#  without modifying its source code. It takes a function as
#  an argument, adds some extra behavior using a wrapper function,
#  and returns the modified function. We use the @symbol syntax
#  to apply decorators. Common real-world uses include logging,
#  authentication, caching, and measuring execution time."
#
# Hindi mein samjho:
# "Decorator ek aisa function hai jo kisi dusre function ko
#  as argument leta hai, uske upar extra kaam (wrapper) lagata hai,
#  aur naya function return karta hai — bina original code change kiye."
#
# Follow-up points (interviewer impressed hoga):
# 1. Decorators use closures internally
# 2. @decorator syntax is just syntactic sugar for: func = decorator(func)
# 3. We use *args, **kwargs to make decorators work with any function
# 4. functools.wraps preserves the original function's metadata
# 5. Decorators can be stacked (multiple decorators on one function)
# 6. Used in Flask(@app.route), Django(@login_required), etc.
#
# ============================================

# ============================================
# Image Example: Decorator without @ syntax
# ============================================

def decorator_func(func):
    def wrapper_func():
        print("wrapper_func Worked")
        return func()
    print("decorator_func worked")
    return wrapper_func


def show():
    print("Show Worked")

decorator_show = decorator_func(show)
decorator_show()

# Output:
# decorator_func worked
# wrapper_func Worked
# Show Worked

print("\n" + "="*50)

# Alternative - Using @ syntax (same kaam, short tarika)
@decorator_func
def display():
    print('display worked')

display()

# Output:
# decorator_func worked
# wrapper_func Worked
# display worked

print("\n" + "="*50)

# ============================================
# 1. Basic Concept - Function inside Function
# ============================================


def outer():
    def inner():
        print("Main inner hoon")
    inner()

outer()  # Output: Main inner hoon

print("\n" + "="*50)

# ============================================
# 2. Function as Argument
# ============================================

def greet():
    print("Hello!")

def call_function(func):
    func()

call_function(greet)  # Output: Hello!

print("\n" + "="*50)

# ============================================
# 3. Simple Decorator Banana
# ============================================

def my_decorator(func):
    def wrapper():
        print("--- Kaam shuru ---")
        func()
        print("--- Kaam khatam ---")
    return wrapper

@my_decorator
def say_hello():
    print("Hello Bhai!")

say_hello()
# Output:
# --- Kaam shuru ---
# Hello Bhai!
# --- Kaam khatam ---

print("\n" + "="*50)

# ============================================
# 4. Real Example: Timer Decorator
#    (Function kitna time leti hai)
# ============================================

import time

def timer(func):
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        end = time.time()
        print(f"{func.__name__} ne {end - start:.2f} seconds liye")
        return result
    return wrapper

@timer
def heavy_work():
    time.sleep(1)
    print("Kaam ho gaya!")

heavy_work()
# Output:
# Kaam ho gaya!
# heavy_work ne 1.00 seconds liye

print("\n" + "="*50)

# ============================================
# 5. Real Example: Login Check (Authorization)
# ============================================

def login_required(func):
    def wrapper(user):
        if user == "admin":
            func(user)
        else:
            print("Access Denied! Pehle login karo.")
    return wrapper

@login_required
def dashboard(user):
    print(f"Welcome {user}! Ye tumhara dashboard hai.")

dashboard("admin")   # Welcome admin! Ye tumhara dashboard hai.
dashboard("guest")   # Access Denied! Pehle login karo.

print("\n" + "="*50)

# ============================================
# 6. Real Example: Debug Decorator
#    (Arguments wale function pe)
# ============================================

def debug(func):
    def wrapper(*args, **kwargs):
        print(f"Calling: {func.__name__}({args}, {kwargs})")
        result = func(*args, **kwargs)
        print(f"Result: {result}")
        return result
    return wrapper

@debug
def add(a, b):
    return a + b

@debug
def multiply(a, b):
    return a * b

add(3, 5)
# Output:
# Calling: add((3, 5), {})
# Result: 8

multiply(4, 6)
# Output:
# Calling: multiply((4, 6), {})
# Result: 24

print("\n" + "="*50)

# ============================================
# 7. Decorator with Arguments
# ============================================

def repeat(times):
    def decorator(func):
        def wrapper(*args, **kwargs):
            for i in range(times):
                print(f"Run {i+1}:")
                func(*args, **kwargs)
        return wrapper
    return decorator

@repeat(times=3)
def say_hi():
    print("Hi!")

say_hi()
# Output:
# Run 1: Hi!
# Run 2: Hi!
# Run 3: Hi!

print("\n" + "="*50)

# ============================================
# 8. Multiple Decorators ek saath
# ============================================

def bold(func):
    def wrapper():
        return f"<b>{func()}</b>"
    return wrapper

def italic(func):
    def wrapper():
        return f"<i>{func()}</i>"
    return wrapper

@bold
@italic
def get_text():
    return "Hello World"

print(get_text())  # Output: <b><i>Hello World</i></b>

print("\n" + "="*50)

# ============================================
# SUMMARY:
# - @decorator lagao = function wrap ho jaata hai
# - Original function change nahi hota
# - *args, **kwargs se koi bhi arguments handle hote hain
# - Real use: logging, timer, auth, caching
# - @decorator = func = decorator(func) (dono same hai)
# ============================================
