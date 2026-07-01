# ============================================================
# Inheritance in Python
# ============================================================

# INTERVIEW ANSWER:
# "Inheritance allows a child class to inherit properties and methods
#  from a parent class. It promotes code reusability. Python supports
#  single, multiple, multilevel, hierarchical and hybrid inheritance."

# ============================================================
# Types: Single, Multiple, Multilevel, Hierarchical, Hybrid
# ============================================================

# --- 1. Single Inheritance ---
print("=== Single Inheritance ===")

class Animal:
    def speak(self):
        print("Animal speaks")

class Dog(Animal):  # Dog inherits Animal
    def bark(self):
        print("Dog barks")

d = Dog()
d.speak()  # Parent ka method
d.bark()   # Apna method

# --- 2. Multiple Inheritance ---
print("\n=== Multiple Inheritance ===")

class Father:
    def skill(self):
        print("Coding")

class Mother:
    def talent(self):
        print("Singing")

class Child(Father, Mother):  # Dono se inherit
    pass

c = Child()
c.skill()   # Father se
c.talent()  # Mother se

# --- 3. Multilevel Inheritance ---
print("\n=== Multilevel Inheritance ===")

class Grandpa:
    def house(self):
        print("Big house")

class Father2(Grandpa):
    def car(self):
        print("Nice car")

class Son(Father2):
    def bike(self):
        print("Sports bike")

s = Son()
s.house()  # Grandpa se
s.car()    # Father se
s.bike()   # Apna

# --- 4. Method Overriding ---
print("\n=== Method Overriding ===")

class Parent:
    def show(self):
        print("Parent method")

class Child2(Parent):
    def show(self):  # Same method override
        print("Child method")

c = Child2()
c.show()  # Child method (override hua)

# --- super() keyword ---
print("\n=== super() ===")

class Base:
    def __init__(self, name):
        self.name = name

class Derived(Base):
    def __init__(self, name, age):
        super().__init__(name)  # Parent ka init call
        self.age = age

    def show(self):
        print(f"{self.name}, Age: {self.age}")

obj = Derived("Rahul", 25)
obj.show()
