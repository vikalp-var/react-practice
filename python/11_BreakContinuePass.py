# ============================================================
# Break, Continue and Pass Statement
# ============================================================

# INTERVIEW ANSWER:
# "break - exits the loop completely.
#  continue - skips current iteration, moves to next.
#  pass - does nothing, used as a placeholder."

# ============================================================
# --- BREAK ---
# Loop ko turant band kar deta hai
# ============================================================

print("=== BREAK ===")
for i in range(1, 11):
    if i == 5:
        break  # 5 aate hi loop khatam
    print(i, end=" ")
# Output: 1 2 3 4

# ============================================================
# --- CONTINUE ---
# Current iteration skip karo, agle pe jao
# ============================================================

print("\n\n=== CONTINUE ===")
for i in range(1, 11):
    if i == 5:
        continue  # 5 ko skip karo
    print(i, end=" ")
# Output: 1 2 3 4 6 7 8 9 10

# ============================================================
# --- PASS ---
# Kuch mat karo (placeholder)
# ============================================================

print("\n\n=== PASS ===")
for i in range(1, 6):
    if i == 3:
        pass  # Kuch nahi hoga, aage badhega
    print(i, end=" ")
# Output: 1 2 3 4 5 (3 bhi print hua!)

# Pass ka real use - empty function/class
class MyClass:
    pass  # Abhi kuch nahi likhna, baad mein likhenge

def future_function():
    pass  # TODO: implement later

# ============================================================
# SUMMARY:
# break    → Loop se bahar niklo
# continue → Is iteration ko skip karo
# pass     → Kuch mat karo (placeholder)
# ============================================================
