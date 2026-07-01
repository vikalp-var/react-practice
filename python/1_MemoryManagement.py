# ============================================================
# How is Memory Managed in Python?
# ============================================================

# INTERVIEW ANSWER:
# "Python memory is managed automatically by Python Memory Manager.
#  It uses Private Heap Space to store objects and data structures.
#  Python has a built-in Garbage Collector that uses Reference Counting
#  and Cycle Detection to free unused memory automatically."

# ============================================================
# Key Components:
# ============================================================
# 1. Private Heap - Saari objects aur data yahan store hoti hai
# 2. Memory Manager - Memory allocate/deallocate karta hai
# 3. Garbage Collector - Unused objects ko delete karta hai
# 4. Reference Counting - Har object ka count rakhta hai

# ============================================================
# Example 1: Reference Counting
# ============================================================

import sys

a = [1, 2, 3]
print(f"Reference count of a: {sys.getrefcount(a)}")  # 2 (a + function argument)

b = a  # ab b bhi same object point karta hai
print(f"Reference count after b=a: {sys.getrefcount(a)}")  # 3

del b  # b delete kiya, count kam hua
print(f"Reference count after del b: {sys.getrefcount(a)}")  # 2

# ============================================================
# Example 2: id() - Memory address dekhna
# ============================================================

x = 10
y = 10
print(f"\nx = {x}, id(x) = {id(x)}")
print(f"y = {y}, id(y) = {id(y)}")
print(f"Same object? {id(x) == id(y)}")  # True - Python reuse karta hai small integers

z = 10000
w = 10000
print(f"\nz = {z}, id(z) = {id(z)}")
print(f"w = {w}, id(w) = {id(w)}")

# ============================================================
# Example 3: Garbage Collection
# ============================================================

import gc

print(f"\nGarbage collector enabled: {gc.isenabled()}")
print(f"Collection counts: {gc.get_count()}")

# Manually trigger garbage collection
collected = gc.collect()
print(f"Garbage collected: {collected} objects")

# ============================================================
# SUMMARY:
# - Python khud memory manage karta hai (automatic)
# - Private Heap mein saara data store hota hai
# - Reference Counting se track karta hai kaunsa object use mein hai
# - Jab reference count 0 hota hai, object delete ho jaata hai
# - Garbage Collector circular references bhi handle karta hai
# - gc module se manually control kar sakte hain
# ============================================================
