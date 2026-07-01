# ============================================================
# Multiprocessing and Multithreading in Python
# ============================================================

# INTERVIEW ANSWER:
# "Multithreading runs multiple threads in ONE process (shared memory).
#  Best for I/O bound tasks (file reading, API calls).
#  Multiprocessing runs multiple processes (separate memory).
#  Best for CPU bound tasks (calculations). Python's GIL limits
#  threading for CPU tasks, so use multiprocessing for CPU work."

# ============================================================
# | Feature     | Multithreading           | Multiprocessing          |
# |-------------|--------------------------|--------------------------|
# | Memory      | Shared (same process)    | Separate (each process)  |
# | GIL         | Affected by GIL          | Not affected             |
# | Best for    | I/O bound tasks          | CPU bound tasks          |
# | Speed       | Fast start, GIL limited  | Slower start, true parallel|
# | Module      | threading                | multiprocessing          |
# ============================================================

# --- MULTITHREADING ---
import threading
import time

def download(file_name):
    print(f"Downloading {file_name}...")
    time.sleep(1)
    print(f"Done: {file_name}")

print("=== Multithreading ===")
t1 = threading.Thread(target=download, args=("file1.pdf",))
t2 = threading.Thread(target=download, args=("file2.pdf",))

t1.start()
t2.start()
t1.join()  # Wait for completion
t2.join()
print("All downloads complete!\n")

# --- MULTIPROCESSING ---
from multiprocessing import Process

def calculate(n):
    result = sum(range(n))
    print(f"Sum of 1 to {n} = {result}")

if __name__ == "__main__":
    print("=== Multiprocessing ===")
    p1 = Process(target=calculate, args=(1000000,))
    p2 = Process(target=calculate, args=(2000000,))

    p1.start()
    p2.start()
    p1.join()
    p2.join()
    print("All calculations done!")

# ============================================================
# Key Points:
# - Threading → I/O tasks (downloading, reading files)
# - Multiprocessing → CPU tasks (heavy calculations)
# - GIL prevents true parallel threading for CPU work
# - Use concurrent.futures for easier syntax
# ============================================================
