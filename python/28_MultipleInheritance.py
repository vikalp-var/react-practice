# ============================================================
# Multiple Inheritance & Diamond Problem
# ============================================================

# INTERVIEW ANSWER:
# "Yes, Python supports multiple inheritance. A class can inherit from
#  multiple parent classes. The Diamond Problem occurs when two parent
#  classes inherit from the same grandparent. Python solves this using
#  MRO (Method Resolution Order) with C3 Linearization algorithm."

# ============================================================
# Multiple Inheritance
# ============================================================

class Father:
    def skills(self):
        print("Coding")

class Mother:
    def talents(self):
        print("Painting")

class Child(Father, Mother):  # Multiple inheritance
    def hobby(self):
        print("Gaming")

c = Child()
c.skills()   # Father se
c.talents()  # Mother se
c.hobby()    # Apna

# ============================================================
# Diamond Problem
# ============================================================
print("\n=== Diamond Problem ===")

class A:
    def show(self):
        print("A")

class B(A):
    def show(self):
        print("B")

class C(A):
    def show(self):
        print("C")

class D(B, C):  # Diamond! B aur C dono A se inherit karte hain
    pass

d = D()
d.show()  # B (MRO follows left-to-right order)

# MRO dekho
print(f"MRO: {[cls.__name__ for cls in D.__mro__]}")
# Output: ['D', 'B', 'C', 'A', 'object']

# ============================================================
# super() with Multiple Inheritance
# ============================================================
print("\n=== super() with MRO ===")

class X:
    def show(self):
        print("X", end=" → ")

class Y(X):
    def show(self):
        print("Y", end=" → ")
        super().show()

class Z(X):
    def show(self):
        print("Z", end=" → ")
        super().show()

class W(Y, Z):
    def show(self):
        print("W", end=" → ")
        super().show()

W().show()  # W → Y → Z → X →
print(f"\nMRO: {[cls.__name__ for cls in W.__mro__]}")
