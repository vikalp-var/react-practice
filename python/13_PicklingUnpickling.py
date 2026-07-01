# ============================================================
# Pickling and Unpickling in Python
# ============================================================

# INTERVIEW ANSWER:
# "Pickling is the process of converting a Python object into a byte stream
#  (serialization) to store it in a file or send over network.
#  Unpickling is the reverse - converting byte stream back to Python object
#  (deserialization). We use the 'pickle' module for this."

# ============================================================
# Pickling   = Object → Byte Stream (serialize)   → pickle.dump()
# Unpickling = Byte Stream → Object (deserialize) → pickle.load()
# ============================================================

import pickle

# --- PICKLING (Object ko file mein save karna) ---
data = {
    "name": "Rahul",
    "age": 25,
    "skills": ["Python", "Django", "SQL"]
}

# Save to file
with open("data.pkl", "wb") as f:  # wb = write binary
    pickle.dump(data, f)
print("Pickling done! Object saved to file.")

# --- UNPICKLING (File se object wapas lena) ---
with open("data.pkl", "rb") as f:  # rb = read binary
    loaded_data = pickle.load(f)

print(f"Unpickling done! Data: {loaded_data}")
print(f"Name: {loaded_data['name']}")
print(f"Skills: {loaded_data['skills']}")

# --- pickle.dumps() and pickle.loads() (string mein) ---
obj = [1, 2, 3, "hello"]
byte_stream = pickle.dumps(obj)  # Object → bytes
print(f"\nByte stream: {byte_stream}")

original = pickle.loads(byte_stream)  # bytes → Object
print(f"Original: {original}")

# Cleanup
import os
os.remove("data.pkl")

# ============================================================
# Key Points:
# - pickle.dump(obj, file)  → file mein save
# - pickle.load(file)       → file se read
# - pickle.dumps(obj)       → bytes mein convert
# - pickle.loads(bytes)     → bytes se object
# - Binary mode (wb/rb) zaroori hai
# - Security: Untrusted pickle files mat load karo!
# ============================================================
