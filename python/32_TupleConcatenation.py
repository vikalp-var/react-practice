# ============================================================
# Can You Concatenate Two Tuples? (Tuple is Immutable!)
# ============================================================

# INTERVIEW ANSWER:
# "Yes! We can concatenate tuples using + operator. This doesn't modify
#  the original tuples (they're immutable). Instead, it creates a NEW tuple.
#  Original tuples remain unchanged. This is not modification, it's creation."

# ============================================================
# Concatenation with +
# ============================================================

t1 = (1, 2, 3)
t2 = (4, 5, 6)
t3 = t1 + t2  # NEW tuple banta hai

print(f"t1 = {t1}")
print(f"t2 = {t2}")
print(f"t1 + t2 = {t3}")  # (1, 2, 3, 4, 5, 6)

# Original tuples unchanged (immutable hai!)
print(f"\nt1 still = {t1}")
print(f"t2 still = {t2}")

# IDs check - new object bana
print(f"\nid(t1) = {id(t1)}")
print(f"id(t3) = {id(t3)}")  # Different! New object hai

# ============================================================
# Other Tuple Operations (that create NEW tuples)
# ============================================================

# Repetition
t4 = (1, 2) * 3
print(f"\n(1,2) * 3 = {t4}")  # (1, 2, 1, 2, 1, 2)

# Slicing
t5 = (10, 20, 30, 40, 50)
print(f"t5[1:4] = {t5[1:4]}")  # (20, 30, 40) - new tuple

# ============================================================
# WHY is this possible if Tuple is Immutable?
# Answer: We are NOT modifying any tuple.
# We are CREATING a new tuple from existing ones.
# Immutable = cannot change existing object
# But can always create new objects!
# ============================================================

# This will FAIL (actual modification):
# t1[0] = 100  # TypeError: 'tuple' object does not support item assignment
