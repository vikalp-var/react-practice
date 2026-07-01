# ============================================================
# Shallow Copy vs Deep Copy
# ============================================================

# INTERVIEW ANSWER:
# "Shallow copy creates a new object but references the same nested objects.
#  Deep copy creates a completely independent copy (nested objects too).
#  For flat objects both work same. Difference shows with nested objects.
#  Use copy.copy() for shallow, copy.deepcopy() for deep."

import copy

# ============================================================
# Shallow Copy - Nested objects are SHARED
# ============================================================

print("=== Shallow Copy ===")
original = [[1, 2, 3], [4, 5, 6]]
shallow = copy.copy(original)

shallow[0][0] = 999  # Nested list modify kiya
print(f"Original: {original}")  # [[999, 2, 3], ...] CHANGED!
print(f"Shallow:  {shallow}")   # [[999, 2, 3], ...]
# Nested object shared hai!

# ============================================================
# Deep Copy - Completely independent
# ============================================================

print("\n=== Deep Copy ===")
original = [[1, 2, 3], [4, 5, 6]]
deep = copy.deepcopy(original)

deep[0][0] = 999  # Nested list modify kiya
print(f"Original: {original}")  # [[1, 2, 3], ...] SAFE!
print(f"Deep:     {deep}")      # [[999, 2, 3], ...]
# Completely separate!

# ============================================================
# Visual Explanation:
#
# Shallow: original → [ptr1, ptr2]
#          shallow  → [ptr1, ptr2]  (same pointers!)
#
# Deep:    original → [ptr1, ptr2]
#          deep     → [ptr3, ptr4]  (new copies!)
# ============================================================

# ============================================================
# | Feature      | Shallow Copy          | Deep Copy              |
# |--------------|-----------------------|------------------------|
# | Method       | copy.copy()           | copy.deepcopy()        |
# | Nested       | Shared (reference)    | Copied (independent)   |
# | Speed        | Fast                  | Slower                 |
# | Memory       | Less                  | More                   |
# | Use when     | Flat objects          | Nested objects         |
# ============================================================
