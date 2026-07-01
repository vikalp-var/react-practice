# ============================================================
# Functions of List, Set, Tuple and Dictionary
# ============================================================

# INTERVIEW ANSWER:
# "List is ordered, mutable, allows duplicates - [].
#  Tuple is ordered, immutable, allows duplicates - ().
#  Set is unordered, mutable, NO duplicates - {}.
#  Dictionary stores key-value pairs, keys are unique - {key:value}."

# ============================================================
# LIST - Ordered, Mutable, Duplicates Allowed
# ============================================================
print("=== LIST ===")
my_list = [1, 2, 3, 4, 5]

my_list.append(6)        # End mein add
my_list.insert(0, 0)    # Index pe add
my_list.remove(3)       # Value remove
my_list.pop()           # Last item remove
my_list.sort()          # Sort karo
my_list.reverse()       # Ulta karo
print(f"List: {my_list}")
print(f"Length: {len(my_list)}")
print(f"Count of 2: {my_list.count(2)}")
print(f"Index of 4: {my_list.index(4)}")

# ============================================================
# TUPLE - Ordered, Immutable, Duplicates Allowed
# ============================================================
print("\n=== TUPLE ===")
my_tuple = (1, 2, 3, 2, 4, 2)

print(f"Tuple: {my_tuple}")
print(f"Count of 2: {my_tuple.count(2)}")
print(f"Index of 3: {my_tuple.index(3)}")
print(f"Length: {len(my_tuple)}")
# my_tuple[0] = 10  # ERROR! Immutable hai

# ============================================================
# SET - Unordered, Mutable, NO Duplicates
# ============================================================
print("\n=== SET ===")
my_set = {1, 2, 3, 4, 5}

my_set.add(6)           # Add
my_set.discard(3)       # Remove (no error if absent)
my_set.remove(4)        # Remove (error if absent)
print(f"Set: {my_set}")

set_a = {1, 2, 3}
set_b = {3, 4, 5}
print(f"Union: {set_a | set_b}")          # {1,2,3,4,5}
print(f"Intersection: {set_a & set_b}")   # {3}
print(f"Difference: {set_a - set_b}")     # {1,2}

# ============================================================
# DICTIONARY - Key:Value Pairs, Keys Unique
# ============================================================
print("\n=== DICTIONARY ===")
my_dict = {"name": "Rahul", "age": 25, "city": "Delhi"}

print(f"Keys: {list(my_dict.keys())}")
print(f"Values: {list(my_dict.values())}")
print(f"Items: {list(my_dict.items())}")
print(f"Get name: {my_dict.get('name')}")

my_dict["email"] = "rahul@gmail.com"  # Add
my_dict.pop("city")                    # Remove
my_dict.update({"age": 26})           # Update
print(f"Dict: {my_dict}")
