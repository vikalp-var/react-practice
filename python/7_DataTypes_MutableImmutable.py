# ============================================================
# Inbuilt Data Types - Mutable vs Immutable
# ============================================================

# INTERVIEW ANSWER:
# "Mutable objects can be changed after creation (list, dict, set).
#  Immutable objects cannot be changed after creation (int, float, str, tuple).
#  When you modify an immutable object, Python creates a new object in memory."

# ============================================================
# | Mutable (Badal sakte hain) | Immutable (Badal nahi sakte) |
# |----------------------------|-------------------------------|
# | List []                    | Integer (int)                 |
# | Dictionary {}              | Float                         |
# | Set {}                     | String (str)                  |
# |                            | Tuple ()                      |
# |                            | Boolean                       |
# |                            | Frozenset                     |
# ============================================================

# --- IMMUTABLE Examples ---
print("=== IMMUTABLE ===")

# String - change nahi hota
name = "Hello"
print(f"id before: {id(name)}")
name = name + " World"  # Naya object bana
print(f"id after:  {id(name)}")  # Different id = new object!
print(f"Value: {name}")

# Tuple - change nahi hota
t = (1, 2, 3)
# t[0] = 10  # ERROR! TypeError

# Integer
x = 5
print(f"\nx = 5, id = {id(x)}")
x = 10
print(f"x = 10, id = {id(x)}")  # New object!

# --- MUTABLE Examples ---
print("\n=== MUTABLE ===")

# List - change hota hai
my_list = [1, 2, 3]
print(f"id before: {id(my_list)}")
my_list.append(4)
print(f"id after:  {id(my_list)}")  # Same id! Same object modified
print(f"Value: {my_list}")

# Dictionary - change hota hai
my_dict = {"a": 1}
print(f"\nDict id before: {id(my_dict)}")
my_dict["b"] = 2
print(f"Dict id after:  {id(my_dict)}")  # Same id!
print(f"Value: {my_dict}")

# Set - change hota hai
my_set = {1, 2, 3}
my_set.add(4)
print(f"\nSet: {my_set}")

# ============================================================
# Key Point:
# Immutable = id change hota hai (new object banta hai)
# Mutable = id same rehta hai (same object modify hota hai)
# ============================================================
