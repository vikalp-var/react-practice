# ============================================================
# How to Copy and Delete a Dictionary
# ============================================================

# INTERVIEW ANSWER:
# "To copy: use dict.copy() (shallow copy) or copy.deepcopy() (deep copy).
#  To delete: use del dict[key], dict.pop(key), dict.clear(), or del dict.
#  Direct assignment (d2 = d1) does NOT copy - both point to same object!"

# ============================================================
# COPY Methods
# ============================================================

# WRONG way (not a copy, both point to same object!)
original = {"name": "Rahul", "age": 25}
wrong_copy = original  # Same object!
wrong_copy["age"] = 30
print(f"Original changed! {original}")  # age = 30 (BAD!)

# Method 1: .copy() - Shallow copy
original = {"name": "Rahul", "age": 25}
copy1 = original.copy()
copy1["age"] = 30
print(f"\ncopy(): Original = {original}")  # age = 25 (SAFE!)
print(f"copy(): Copy = {copy1}")           # age = 30

# Method 2: dict() constructor
copy2 = dict(original)

# Method 3: ** unpacking
copy3 = {**original}

# Method 4: Deep copy (for nested dicts)
import copy
nested = {"data": [1, 2, 3], "name": "test"}
deep = copy.deepcopy(nested)
deep["data"].append(4)
print(f"\nDeep copy: Original = {nested}")  # [1,2,3] unchanged!
print(f"Deep copy: Copy = {deep}")          # [1,2,3,4]

# ============================================================
# DELETE Methods
# ============================================================

print("\n=== DELETE ===")
my_dict = {"a": 1, "b": 2, "c": 3, "d": 4}

# del - specific key
del my_dict["a"]
print(f"After del 'a': {my_dict}")

# pop() - remove and return value
val = my_dict.pop("b")
print(f"pop('b') returned: {val}, dict: {my_dict}")

# popitem() - remove last item
item = my_dict.popitem()
print(f"popitem() removed: {item}, dict: {my_dict}")

# clear() - empty the dict
my_dict.clear()
print(f"After clear(): {my_dict}")

# del dict - delete entire variable
# del my_dict
# print(my_dict)  # NameError! Variable doesn't exist
