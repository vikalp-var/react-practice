# ============================================================
# How to Initialize Empty List, Tuple, Dict or Set
# ============================================================

# INTERVIEW ANSWER:
# "Empty list: [] or list(). Empty tuple: () or tuple().
#  Empty dict: {} or dict(). Empty set: set() (NOT {} - that's dict!).
#  This is a tricky question because {} creates dict, not set."

# Empty List
empty_list1 = []
empty_list2 = list()
print(f"List: {empty_list1}, type: {type(empty_list1)}")

# Empty Tuple
empty_tuple1 = ()
empty_tuple2 = tuple()
print(f"Tuple: {empty_tuple1}, type: {type(empty_tuple1)}")

# Empty Dictionary
empty_dict1 = {}
empty_dict2 = dict()
print(f"Dict: {empty_dict1}, type: {type(empty_dict1)}")

# Empty Set - TRICKY!
empty_set = set()  # ONLY way! {} makes dict, not set!
print(f"Set: {empty_set}, type: {type(empty_set)}")

# Proof that {} is dict, not set
tricky = {}
print(f"\n{{}} is: {type(tricky)}")  # <class 'dict'> NOT set!

# ============================================================
# Key Point:
# {} → Dict (NOT Set!)
# set() → Empty Set (only way)
# ============================================================
