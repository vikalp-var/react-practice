# ============================================================
# Difference Between Python Arrays and Lists
# ============================================================

# INTERVIEW ANSWER:
# "List can store different data types, Array stores only same data type.
#  List is built-in, Array needs 'array' module or NumPy.
#  Array is more memory efficient for large numerical data.
#  For most cases, use List. For heavy math, use NumPy array."

# ============================================================
# | Feature     | List                    | Array                    |
# |-------------|-------------------------|--------------------------|
# | Data types  | Mixed (int, str, etc.)  | Same type only           |
# | Import      | Built-in (no import)    | import array / numpy     |
# | Memory      | More                    | Less (efficient)         |
# | Speed       | Slower for math         | Faster for math          |
# | Use case    | General purpose         | Numerical computation    |
# ============================================================

# --- LIST ---
my_list = [1, "hello", 3.14, True]  # Mixed types allowed!
print(f"List: {my_list}")
print(f"Type: {type(my_list)}")

# --- ARRAY (array module) ---
from array import array

my_array = array('i', [1, 2, 3, 4, 5])  # 'i' = integer type only
print(f"\nArray: {my_array}")
print(f"Type: {type(my_array)}")
# my_array.append("hello")  # ERROR! Only integers allowed

# --- NumPy Array ---
# import numpy as np
# np_array = np.array([1, 2, 3, 4, 5])
# Much faster for mathematical operations

# ============================================================
# Key Points:
# - List = flexible, any data type, built-in
# - Array = strict, same type, needs import
# - NumPy Array = best for math/data science
# - Interview mein bolo: "Use list for general, NumPy for math"
# ============================================================
