# ============================================================
# String Slicing - Explain [::-1]
# ============================================================

# INTERVIEW ANSWER:
# "Slicing extracts a portion of a string/list using [start:stop:step].
#  [::-1] reverses the string because step is -1 (go backwards).
#  start defaults to 0, stop defaults to end, step defaults to 1."

# Syntax: string[start:stop:step]

s = "PYTHON"
#     P Y T H O N
#     0 1 2 3 4 5   (positive index)
#    -6-5-4-3-2-1   (negative index)

print(f"Original: {s}")
print(f"s[0:3]   = {s[0:3]}")     # PYT (index 0,1,2)
print(f"s[2:]    = {s[2:]}")      # THON (index 2 to end)
print(f"s[:4]    = {s[:4]}")      # PYTH (start to index 3)
print(f"s[::2]   = {s[::2]}")    # PTO (step 2, skip one)
print(f"s[::-1]  = {s[::-1]}")   # NOHTYP (REVERSE!)
print(f"s[-3:]   = {s[-3:]}")    # HON (last 3)
print(f"s[1:5:2] = {s[1:5:2]}")  # YH (start=1, stop=5, step=2)

# ============================================================
# [::-1] Explained:
# [start:stop:step]
# start = not given = start from end (because step is -1)
# stop  = not given = go till beginning
# step  = -1 = go backwards one character at a time
# Result = REVERSED string
# ============================================================

print("\n=== Reverse Examples ===")
name = "Hello World"
print(f"Reversed: {name[::-1]}")  # dlroW olleH

numbers = [1, 2, 3, 4, 5]
print(f"Reversed list: {numbers[::-1]}")  # [5, 4, 3, 2, 1]

# Palindrome check
word = "madam"
print(f"\n'{word}' is palindrome: {word == word[::-1]}")  # True
