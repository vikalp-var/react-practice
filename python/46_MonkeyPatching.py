# ============================================================
# Monkey Patching in Python
# ============================================================

# INTERVIEW ANSWER:
# "Monkey Patching means modifying a class or module at runtime
#  (dynamically changing its behavior without modifying source code).
#  It's used in testing (mocking) and hotfixes. It's powerful but
#  dangerous - can make code hard to debug."

# ============================================================
# Example 1: Patching a method at runtime
# ============================================================

class Dog:
    def speak(self):
        return "Woof!"

# Original behavior
d = Dog()
print(f"Before patch: {d.speak()}")  # Woof!

# Monkey Patch - change method at runtime!
def new_speak(self):
    return "Meow! (patched)"

Dog.speak = new_speak  # Replace method!

print(f"After patch:  {d.speak()}")  # Meow! (patched)

# ============================================================
# Example 2: Patching a module function
# ============================================================

import math

print(f"\nOriginal pi: {math.pi}")

# Patch it!
math.pi = 3.0
print(f"Patched pi:  {math.pi}")  # 3.0

# Restore
math.pi = 3.141592653589793

# ============================================================
# Example 3: Used in Testing (Mocking)
# ============================================================

class PaymentGateway:
    def charge(self, amount):
        # Real API call (expensive, slow)
        return f"Charged ${amount}"

# In testing, monkey patch to avoid real API call
def mock_charge(self, amount):
    return f"MOCK: Would charge ${amount}"

PaymentGateway.charge = mock_charge
pg = PaymentGateway()
print(f"\n{pg.charge(100)}")  # MOCK: Would charge $100

# ============================================================
# Key Points:
# - Runtime mein class/module ka behavior change karna
# - Used for: testing, hotfixes, third-party library patches
# - Dangerous: hard to debug, unexpected behavior
# - Better alternatives: inheritance, decorators, mocking libraries
# ============================================================
