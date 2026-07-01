# ============================================================
# What is PYTHONPATH?
# ============================================================

# INTERVIEW ANSWER:
# "PYTHONPATH is an environment variable that tells Python where to look
#  for modules and packages when importing. It adds directories to
#  Python's sys.path list. It's like giving Python extra addresses to
#  search for files."

import sys

# sys.path shows all directories where Python looks for modules
print("Python search paths:")
for path in sys.path:
    print(f"  {path}")

# ============================================================
# How to set PYTHONPATH:
#
# Windows:  set PYTHONPATH=C:\my_modules
# Linux:    export PYTHONPATH=/home/user/my_modules
#
# Or in code:
# sys.path.append("C:\\my_custom_folder")
# ============================================================

# Key Points:
# - PYTHONPATH = Environment variable
# - sys.path = List of all search directories
# - Python pehle current directory check karta hai
# - Fir PYTHONPATH ke directories
# - Fir default installation directories
