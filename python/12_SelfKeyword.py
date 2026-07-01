# ============================================================
# What is 'self' keyword in Python?
# ============================================================

# INTERVIEW ANSWER:
# "'self' refers to the current instance (object) of the class.
#  It is used to access variables and methods of the current object.
#  It must be the first parameter of every instance method.
#  self is not a keyword, it's a convention (you can use any name)."

# ============================================================
# Example
# ============================================================

class Student:
    def __init__(self, name, marks):
        self.name = name    # self.name = is object ka name
        self.marks = marks

    def show(self):
        print(f"Name: {self.name}, Marks: {self.marks}")

    def is_pass(self):
        return self.marks >= 40

# Jab object banta hai, self = us object ko point karta hai
s1 = Student("Rahul", 85)   # self = s1
s2 = Student("Priya", 35)   # self = s2

s1.show()  # Name: Rahul, Marks: 85
s2.show()  # Name: Priya, Marks: 35

print(f"Rahul passed: {s1.is_pass()}")  # True
print(f"Priya passed: {s2.is_pass()}")  # False

# ============================================================
# Without self - kya hoga?
# ============================================================

class Demo:
    def set_value(self, val):
        self.val = val  # Object ke saath store
        # val = val     # Ye sirf local variable hoga, object se nahi judega

    def get_value(self):
        return self.val

d = Demo()
d.set_value(100)
print(f"\nValue: {d.get_value()}")  # 100

# ============================================================
# Key Points:
# - self = current object (jo bhi call kar raha hai)
# - Har method mein first parameter self hona chahiye
# - self.variable = object attribute
# - Python automatically self pass karta hai, hum nahi karte
#   d.get_value() → internally → Demo.get_value(d)
# ============================================================
