# ============================================================
# Type Conversion in Python
# ============================================================

# INTERVIEW ANSWER:
# "Type conversion means converting one data type to another.
#  Python has two types: Implicit (automatic by Python) and
#  Explicit (manually using functions like int(), str(), float() etc.)"

# ============================================================
# Implicit Conversion (Python khud karta hai)
# ============================================================

a = 5       # int
b = 2.5     # float
c = a + b   # Python ne int ko float mein convert kiya
print(f"{a} + {b} = {c} (type: {type(c)})")  # float

# ============================================================
# Explicit Conversion Functions
# ============================================================

# --- int() → Integer mein convert ---
print("\n=== int() ===")
print(int(3.9))      # 3 (decimal cut)
print(int("25"))     # 25 (string → int)
print(int(True))     # 1

# --- float() → Float mein convert ---
print("\n=== float() ===")
print(float(5))      # 5.0
print(float("3.14")) # 3.14
print(float(False))  # 0.0

# --- str() → String mein convert ---
print("\n=== str() ===")
print(str(100))      # "100"
print(str(3.14))     # "3.14"
print(str([1,2,3]))  # "[1, 2, 3]"

# --- ord() → Character ka ASCII value ---
print("\n=== ord() ===")
print(ord('A'))      # 65
print(ord('a'))      # 97
print(ord('0'))      # 48

# --- chr() → ASCII se character ---
print("\n=== chr() ===")
print(chr(65))       # A
print(chr(97))       # a

# --- oct() → Octal mein convert ---
print("\n=== oct() ===")
print(oct(8))        # 0o10
print(oct(10))       # 0o12

# --- hex() → Hexadecimal mein convert ---
print("\n=== hex() ===")
print(hex(16))       # 0x10
print(hex(255))      # 0xff

# --- bin() → Binary mein convert ---
print("\n=== bin() ===")
print(bin(10))       # 0b1010
print(bin(255))      # 0b11111111

# --- list(), tuple(), set() ---
print("\n=== list/tuple/set ===")
print(list("hello"))        # ['h','e','l','l','o']
print(tuple([1,2,3]))       # (1, 2, 3)
print(set([1,2,2,3,3]))     # {1, 2, 3}

# --- eval() → String ko expression ki tarah run karo ---
print("\n=== eval() ===")
result = eval("5 + 3 * 2")
print(result)  # 11
