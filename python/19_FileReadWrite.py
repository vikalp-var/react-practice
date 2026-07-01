# ============================================================
# Different Ways to Read and Write in a File
# ============================================================

# INTERVIEW ANSWER:
# "Python provides open() function with different modes to read/write files.
#  Read: read(), readline(), readlines()
#  Write: write(), writelines()
#  Best practice is using 'with' statement for auto-closing."

# ============================================================
# WRITE Methods
# ============================================================

# write() - ek string likho
with open("sample.txt", "w") as f:
    f.write("Line 1\n")
    f.write("Line 2\n")
    f.write("Line 3\n")

# writelines() - list of strings likho
lines = ["Apple\n", "Banana\n", "Cherry\n"]
with open("fruits.txt", "w") as f:
    f.writelines(lines)

# ============================================================
# READ Methods
# ============================================================

# read() - poora file ek string mein
with open("sample.txt", "r") as f:
    content = f.read()
    print("=== read() ===")
    print(content)

# readline() - ek line read karo
with open("sample.txt", "r") as f:
    print("=== readline() ===")
    print(f.readline(), end="")  # Line 1
    print(f.readline(), end="")  # Line 2

# readlines() - saari lines ek list mein
with open("sample.txt", "r") as f:
    print("\n=== readlines() ===")
    lines = f.readlines()
    print(lines)  # ['Line 1\n', 'Line 2\n', 'Line 3\n']

# Line by line (best for large files)
with open("sample.txt", "r") as f:
    print("=== line by line ===")
    for line in f:
        print(line.strip())

# ============================================================
# APPEND Mode
# ============================================================

with open("sample.txt", "a") as f:
    f.write("Line 4 (appended)\n")

# Cleanup
import os
os.remove("sample.txt")
os.remove("fruits.txt")
