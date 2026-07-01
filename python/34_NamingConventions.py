# ============================================================
# Difference Between a, _a, __a, __a__ in Python
# ============================================================

# INTERVIEW ANSWER:
# "a = normal variable. _a = protected (convention, don't access outside).
#  __a = private (name mangling, can't access directly).
#  __a__ = dunder/magic method (Python built-in special methods like __init__)."

# ============================================================
# | Name     | Meaning                          | Access              |
# |----------|----------------------------------|---------------------|
# | a        | Normal variable                  | Anywhere            |
# | _a       | Protected (convention only)      | Don't use outside   |
# | __a      | Private (name mangling)          | Not directly        |
# | __a__    | Dunder/Magic method (Python)     | Special purpose     |
# ============================================================

class MyClass:
    def __init__(self):
        self.name = "Public"         # Normal - accessible everywhere
        self._age = 25               # Protected - convention (don't access outside)
        self.__salary = 50000        # Private - name mangling

obj = MyClass()

# Normal variable
print(f"name: {obj.name}")          # Works fine

# Protected (_single underscore)
print(f"_age: {obj._age}")          # Works but SHOULDN'T access outside

# Private (__double underscore)
# print(obj.__salary)              # ERROR! AttributeError
print(f"__salary: {obj._MyClass__salary}")  # Works via name mangling

# ============================================================
# Dunder Methods (__name__)
# ============================================================

class Student:
    def __init__(self, name):       # Constructor
        self.name = name

    def __str__(self):              # print() ke liye
        return f"Student: {self.name}"

    def __len__(self):              # len() ke liye
        return len(self.name)

s = Student("Rahul")
print(f"\n{s}")                     # Student: Rahul (__str__)
print(f"Length: {len(s)}")          # 5 (__len__)

# ============================================================
# Summary:
# a       → Normal (public)
# _a      → Protected (convention, "don't touch")
# __a     → Private (name mangling, hidden)
# __a__   → Magic/Dunder (Python internal, like __init__, __str__)
# ============================================================
