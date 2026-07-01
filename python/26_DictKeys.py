# ============================================================
# How to Get All Keys in a Dictionary
# ============================================================

# INTERVIEW ANSWER:
# "We use dict.keys() to get all keys, dict.values() for values,
#  and dict.items() for key-value pairs. We can also use list()
#  to convert them to a list, or loop through them directly."

my_dict = {"name": "Rahul", "age": 25, "city": "Delhi", "job": "Developer"}

# Method 1: .keys()
print("Keys:", list(my_dict.keys()))

# Method 2: .values()
print("Values:", list(my_dict.values()))

# Method 3: .items() (key-value pairs)
print("Items:", list(my_dict.items()))

# Method 4: Loop
print("\nLoop through keys:")
for key in my_dict:
    print(f"  {key} = {my_dict[key]}")

# Method 5: Unpacking
print("\nUnpacking:")
for key, value in my_dict.items():
    print(f"  {key}: {value}")

# Method 6: List comprehension
keys_upper = [k.upper() for k in my_dict.keys()]
print(f"\nKeys uppercase: {keys_upper}")

# Check if key exists
print(f"\n'name' exists: {'name' in my_dict}")
print(f"'email' exists: {'email' in my_dict}")
