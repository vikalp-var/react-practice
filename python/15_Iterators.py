# ============================================================
# Python Iterators
# ============================================================

# INTERVIEW ANSWER:
# "An Iterator is an object that implements __iter__() and __next__() methods.
#  __iter__() returns the iterator object itself.
#  __next__() returns the next value. When no more values, raises StopIteration.
#  Every generator is an iterator, but not every iterator is a generator."

# ============================================================
# Example 1: Using built-in iterator
# ============================================================

my_list = [10, 20, 30]
my_iter = iter(my_list)  # Iterator object banaya

print(next(my_iter))  # 10
print(next(my_iter))  # 20
print(next(my_iter))  # 30
# print(next(my_iter))  # StopIteration error!

# ============================================================
# Example 2: Custom Iterator (class se)
# ============================================================

class EvenNumbers:
    def __init__(self, limit):
        self.limit = limit
        self.current = 0

    def __iter__(self):
        return self

    def __next__(self):
        self.current += 2
        if self.current > self.limit:
            raise StopIteration
        return self.current

print("\nEven numbers till 10:")
for num in EvenNumbers(10):
    print(num, end=" ")  # 2 4 6 8 10

# ============================================================
# Example 3: String is also iterable
# ============================================================

print("\n\nString iteration:")
word = "Python"
it = iter(word)
print(next(it))  # P
print(next(it))  # y
print(next(it))  # t

# ============================================================
# Key Points:
# - iter() → iterator object banata hai
# - next() → agle value deta hai
# - for loop internally iter() aur next() use karta hai
# - StopIteration exception se loop khatam hota hai
# ============================================================
