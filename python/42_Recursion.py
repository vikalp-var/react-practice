# ============================================================
# Recursion - Reversing a List
# ============================================================

# INTERVIEW ANSWER:
# "Recursion is when a function calls itself to solve a smaller
#  sub-problem. It needs a base case (stop condition) to avoid
#  infinite loop. Example: reversing a list by recursion takes
#  last element and appends result of reversing the rest."

# ============================================================
# Example 1: Reverse a List using Recursion
# ============================================================

def reverse_list(lst):
    if len(lst) <= 1:  # Base case
        return lst
    return [lst[-1]] + reverse_list(lst[:-1])  # Last + reverse(rest)

my_list = [1, 2, 3, 4, 5]
print(f"Original: {my_list}")
print(f"Reversed: {reverse_list(my_list)}")

# ============================================================
# Example 2: Factorial
# ============================================================

def factorial(n):
    if n == 0 or n == 1:  # Base case
        return 1
    return n * factorial(n - 1)

print(f"\n5! = {factorial(5)}")  # 120

# ============================================================
# Example 3: Fibonacci
# ============================================================

def fibonacci(n):
    if n <= 1:  # Base case
        return n
    return fibonacci(n-1) + fibonacci(n-2)

print(f"\nFibonacci(7) = {fibonacci(7)}")  # 13

# ============================================================
# Example 4: Sum of List
# ============================================================

def sum_list(lst):
    if not lst:  # Base case: empty list
        return 0
    return lst[0] + sum_list(lst[1:])

print(f"\nSum of [1,2,3,4,5] = {sum_list([1,2,3,4,5])}")  # 15

# ============================================================
# Key Points:
# - Base case ZAROORI hai (warna infinite loop)
# - Har call mein problem chhota hona chahiye
# - Python mein recursion limit: 1000 (sys.setrecursionlimit)
# - Recursion vs Loop: Recursion = clean code, Loop = better performance
# ============================================================
