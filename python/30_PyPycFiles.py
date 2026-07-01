# ============================================================
# .py and .pyc Files in Python
# ============================================================

# INTERVIEW ANSWER:
# ".py files are source code files (human readable Python code).
#  .pyc files are compiled bytecode files (machine optimized, faster loading).
#  Python automatically creates .pyc files in __pycache__ folder when you
#  import a module. .pyc is platform independent bytecode."

# ============================================================
# | Feature  | .py file               | .pyc file                    |
# |----------|------------------------|------------------------------|
# | Content  | Source code (readable) | Bytecode (compiled)          |
# | Created  | By developer           | Automatically by Python      |
# | Location | Project folder         | __pycache__ folder           |
# | Purpose  | Write/edit code        | Faster loading next time     |
# | Readable | Yes (human readable)   | No (binary)                  |
# ============================================================

# How it works:
# 1. You write code in .py file
# 2. Python compiles it to bytecode (.pyc)
# 3. Bytecode runs on Python Virtual Machine (PVM)
# 4. .pyc is cached for faster next import

import py_compile
import sys

# Compile a .py file manually
# py_compile.compile("your_file.py")

print(f"Python version: {sys.version}")
print(f"Bytecode cache dir: __pycache__/")
print(f"Implementation: {sys.implementation.name}")

# ============================================================
# Key Points:
# - .py = Source code (you write this)
# - .pyc = Compiled bytecode (Python creates this)
# - __pycache__ folder mein .pyc files hoti hain
# - .pyc se program fast load hota hai (next time)
# - Delete .pyc? No problem, Python dubara bana lega
# ============================================================
