# ============================================================
# "open" and "with" Statement in Python
# ============================================================

# INTERVIEW ANSWER:
# "open() is used to open a file and returns a file object.
#  'with' statement is used for resource management - it automatically
#  closes the file after the block ends, even if an error occurs.
#  'with' uses context manager protocol (__enter__ and __exit__)."

# ============================================================
# Without 'with' (manual close zaroori)
# ============================================================

f = open("test.txt", "w")  # Open
f.write("Hello World\n")
f.close()  # Manually close karna padta hai (bhool sakte hain!)

# ============================================================
# With 'with' statement (auto close - BEST PRACTICE)
# ============================================================

with open("test.txt", "w") as f:
    f.write("Hello World\n")
    f.write("Python is great\n")
# File automatically close ho gayi — no need for f.close()

# Read the file
with open("test.txt", "r") as f:
    content = f.read()
    print(content)

# ============================================================
# File Modes:
# "r"  - Read (default)
# "w"  - Write (overwrite)
# "a"  - Append (add at end)
# "x"  - Create (error if exists)
# "rb" - Read binary
# "wb" - Write binary
# ============================================================

# ============================================================
# Why 'with' is better:
# 1. Auto close (even if error occurs)
# 2. Cleaner code
# 3. No resource leak
# 4. Exception safe
# ============================================================

# Cleanup
import os
os.remove("test.txt")
