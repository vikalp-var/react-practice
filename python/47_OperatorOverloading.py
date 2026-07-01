# ============================================================
# Operator Overloading & Dunder Methods
# ============================================================

# INTERVIEW ANSWER:
# "Operator overloading lets us define custom behavior for operators
#  (+, -, *, etc.) in our classes using dunder (double underscore) methods.
#  Example: __add__ for +, __str__ for print(), __len__ for len().
#  It makes objects work naturally with Python operators."

# ============================================================
# Example: Custom class with operator overloading
# ============================================================

class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __add__(self, other):       # + operator
        return Point(self.x + other.x, self.y + other.y)

    def __sub__(self, other):       # - operator
        return Point(self.x - other.x, self.y - other.y)

    def __mul__(self, n):           # * operator
        return Point(self.x * n, self.y * n)

    def __eq__(self, other):        # == operator
        return self.x == other.x and self.y == other.y

    def __lt__(self, other):        # < operator
        return (self.x + self.y) < (other.x + other.y)

    def __str__(self):              # print()
        return f"Point({self.x}, {self.y})"

    def __len__(self):              # len()
        return abs(self.x) + abs(self.y)

p1 = Point(2, 3)
p2 = Point(4, 1)

print(f"p1 = {p1}")            # Point(2, 3)
print(f"p2 = {p2}")            # Point(4, 1)
print(f"p1 + p2 = {p1 + p2}") # Point(6, 4)
print(f"p1 - p2 = {p1 - p2}") # Point(-2, 2)
print(f"p1 * 3 = {p1 * 3}")   # Point(6, 9)
print(f"p1 == p2: {p1 == p2}") # False
print(f"p1 < p2: {p1 < p2}")  # True
print(f"len(p1): {len(p1)}")   # 5

# ============================================================
# Common Dunder Methods:
# __init__    → Constructor
# __str__     → print() / str()
# __repr__    → repr() (debug)
# __add__     → +
# __sub__     → -
# __mul__     → *
# __eq__      → ==
# __lt__      → <
# __gt__      → >
# __len__     → len()
# __getitem__ → obj[key]
# __contains__→ in operator
# ============================================================
