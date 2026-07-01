# ============================================================
# What is __init__ in Python?
# ============================================================

# INTERVIEW ANSWER:
# "__init__ is a constructor method in Python that is automatically called
#  when a new object of a class is created. It is used to initialize
#  the object's attributes (variables). It takes 'self' as the first
#  parameter which refers to the current object being created."

# ============================================================
# Example 1: Basic __init__
# ============================================================

class Student:
    def __init__(self, name, age):
        self.name = name  # object ka attribute set kiya
        self.age = age

    def show(self):
        print(f"Name: {self.name}, Age: {self.age}")

# Object banate hi __init__ automatically call hota hai
s1 = Student("Rahul", 22)
s2 = Student("Priya", 21)

s1.show()  # Name: Rahul, Age: 22
s2.show()  # Name: Priya, Age: 21

# ============================================================
# Example 2: Default values in __init__
# ============================================================

class Car:
    def __init__(self, brand, color="White"):
        self.brand = brand
        self.color = color

    def info(self):
        print(f"{self.brand} - {self.color}")

c1 = Car("Toyota", "Red")
c2 = Car("Honda")  # Default color = White

c1.info()  # Toyota - Red
c2.info()  # Honda - White

# ============================================================
# Key Points:
# - __init__ constructor hai (object banate waqt call hota hai)
# - self = current object ko refer karta hai
# - Har object ke apne alag attributes hote hain
# - Default values de sakte hain parameters mein
# - __init__ kuch return NAHI karta (sirf None)
# ============================================================
