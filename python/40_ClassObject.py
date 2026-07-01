# ============================================================
# How Class and Object are Created in Python
# ============================================================

# INTERVIEW ANSWER:
# "Class is a blueprint (template) defined using 'class' keyword.
#  Object is an instance of a class created by calling the class name.
#  Class defines attributes and methods. Object has actual values."

# ============================================================
# Class = Blueprint, Object = Real thing
# Class = Car design, Object = Actual car
# ============================================================

class Car:
    # Class variable (shared by all objects)
    wheels = 4

    # Constructor (called when object is created)
    def __init__(self, brand, color):
        # Instance variables (unique to each object)
        self.brand = brand
        self.color = color

    # Method
    def start(self):
        print(f"{self.brand} started! Vroom!")

    def info(self):
        print(f"{self.color} {self.brand} with {self.wheels} wheels")

# Creating Objects (instances)
car1 = Car("Toyota", "Red")
car2 = Car("Honda", "Blue")

car1.info()   # Red Toyota with 4 wheels
car2.info()   # Blue Honda with 4 wheels
car1.start()  # Toyota started! Vroom!

# Each object is different
print(f"\ncar1 is car2? {car1 is car2}")  # False
print(f"car1 id: {id(car1)}")
print(f"car2 id: {id(car2)}")

# Class variable vs Instance variable
print(f"\nClass var (wheels): {Car.wheels}")
print(f"Instance var: {car1.brand}, {car2.brand}")

# ============================================================
# Key Points:
# - class ClassName: → Class define
# - obj = ClassName() → Object create
# - __init__ → Constructor (auto called)
# - self → Current object reference
# - Class variable → Shared (defined outside __init__)
# - Instance variable → Unique (defined in __init__ with self)
# ============================================================
