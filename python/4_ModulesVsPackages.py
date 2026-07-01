# ============================================================
# Difference Between Modules and Packages in Python
# ============================================================

# INTERVIEW ANSWER:
# "A Module is a single .py file containing Python code (functions, classes).
#  A Package is a collection/folder of modules that contains an __init__.py file.
#  Module = single file, Package = folder of files."

# ============================================================
# | Feature    | Module                    | Package                     |
# |------------|---------------------------|-----------------------------|
# | What       | Single .py file           | Folder with __init__.py     |
# | Contains   | Functions, classes, vars  | Multiple modules            |
# | Import     | import math               | from package import module  |
# | Example    | math.py, os.py            | numpy/, django/             |
# ============================================================

# --- MODULE Example ---
# math ek module hai (single file)
import math
print(f"Square root of 16: {math.sqrt(16)}")
print(f"Pi value: {math.pi}")

# --- How to create your own module ---
# Step 1: Create a file called mymodule.py
# Step 2: Write functions in it
# Step 3: import mymodule

# --- PACKAGE Structure ---
# mypackage/              <-- Package (folder)
#     __init__.py         <-- Ye file package banati hai
#     module1.py          <-- Module 1
#     module2.py          <-- Module 2
#     subpackage/         <-- Sub-package
#         __init__.py
#         module3.py

# --- Import ways ---
# import mypackage.module1
# from mypackage import module1
# from mypackage.module1 import my_function

# --- Real Example ---
import os
print(f"\nOS module - Current directory: {os.getcwd()}")

import json
data = {"name": "Rahul", "age": 25}
print(f"JSON module - {json.dumps(data)}")

# ============================================================
# SUMMARY:
# Module = Ek .py file (like math.py)
# Package = Ek folder jismein multiple modules + __init__.py
# Library = Collection of packages (like NumPy, Pandas)
# ============================================================
