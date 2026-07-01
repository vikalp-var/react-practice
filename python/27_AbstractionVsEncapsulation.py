# ============================================================
# Abstraction vs Encapsulation
# ============================================================

# INTERVIEW ANSWER:
# "Abstraction hides complexity and shows only essential features (WHAT to do).
#  Encapsulation hides data by wrapping it in a class with access control (HOW it's done).
#  Abstraction = ABC module, abstract methods.
#  Encapsulation = private/protected variables using _ and __."

# ============================================================
# | Feature       | Abstraction                | Encapsulation            |
# |---------------|----------------------------|--------------------------|
# | Purpose       | Hide complexity            | Hide data                |
# | Focus         | WHAT (interface)           | HOW (implementation)     |
# | Implementation| Abstract classes/methods   | Private variables (_ __) |
# | Example       | Car steering (hide engine) | ATM (hide internal logic)|
# ============================================================

# --- ABSTRACTION ---
from abc import ABC, abstractmethod

class Shape(ABC):  # Abstract class - object nahi ban sakta
    @abstractmethod
    def area(self):  # Child ko ye implement karna padega
        pass

    @abstractmethod
    def perimeter(self):
        pass

class Rectangle(Shape):
    def __init__(self, length, width):
        self.length = length
        self.width = width

    def area(self):
        return self.length * self.width

    def perimeter(self):
        return 2 * (self.length + self.width)

r = Rectangle(5, 3)
print(f"Area: {r.area()}")
print(f"Perimeter: {r.perimeter()}")
# s = Shape()  # ERROR! Abstract class ka object nahi ban sakta

# --- ENCAPSULATION ---
print("\n=== Encapsulation ===")

class BankAccount:
    def __init__(self, balance):
        self.__balance = balance  # Private (__ se hide)

    def deposit(self, amount):
        if amount > 0:
            self.__balance += amount

    def get_balance(self):  # Controlled access
        return self.__balance

acc = BankAccount(1000)
acc.deposit(500)
print(f"Balance: {acc.get_balance()}")  # 1500
# print(acc.__balance)  # ERROR! Private hai, direct access nahi

# ============================================================
# _ single underscore  = Protected (convention, access ho sakta hai)
# __ double underscore = Private (name mangling, direct access nahi)
# ============================================================
