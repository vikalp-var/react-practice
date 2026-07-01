# ============================================================
# What is GIL (Global Interpreter Lock)?
# ============================================================

# INTERVIEW ANSWER:
# "GIL is a mutex (lock) in CPython that allows only ONE thread to
#  execute Python bytecode at a time. This means even with multiple
#  threads, only one runs at a time for CPU tasks. It exists because
#  CPython's memory management is not thread-safe. Solution: use
#  multiprocessing for CPU-bound tasks."

# ============================================================
# GIL Impact Example
# ============================================================

import threading
import time

# CPU-bound task (GIL limits this)
def count_up(n):
    count = 0
    while count < n:
        count += 1

# Single thread
start = time.time()
count_up(10000000)
count_up(10000000)
single_time = time.time() - start
print(f"Single thread: {single_time:.2f}s")

# Two threads (NOT faster due to GIL!)
start = time.time()
t1 = threading.Thread(target=count_up, args=(10000000,))
t2 = threading.Thread(target=count_up, args=(10000000,))
t1.start()
t2.start()
t1.join()
t2.join()
thread_time = time.time() - start
print(f"Two threads:   {thread_time:.2f}s")
print(f"Threading faster? {thread_time < single_time}")
# Usually NO or barely - GIL blocks parallel execution!

# ============================================================
# Key Points:
# - GIL = Only 1 thread runs Python code at a time
# - CPU tasks → Multithreading se fayda NAHI (use multiprocessing)
# - I/O tasks → Multithreading works fine (GIL released during I/O)
# - Solution: multiprocessing, C extensions, or other interpreters
# - GIL sirf CPython mein hai (Jython, PyPy mein nahi)
# ============================================================
