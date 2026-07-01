# ============================================================
# What is PIP in Python?
# ============================================================

# INTERVIEW ANSWER:
# "PIP stands for 'Pip Installs Packages'. It is the package manager
#  for Python used to install, update, and remove third-party packages
#  from PyPI (Python Package Index). It comes pre-installed with Python 3.4+."

# ============================================================
# Common PIP Commands:
# ============================================================
# pip install package_name        → Install a package
# pip uninstall package_name      → Remove a package
# pip list                        → Show all installed packages
# pip show package_name           → Package info
# pip install --upgrade package   → Update a package
# pip freeze                      → List packages with versions
# pip freeze > requirements.txt   → Save dependencies to file
# pip install -r requirements.txt → Install from file
# ============================================================

# Example: Using an installed package
import os
import sys

print(f"Python version: {sys.version}")
print(f"PIP location: {os.path.dirname(sys.executable)}")

# Check installed packages programmatically
import pkg_resources
installed = [(d.project_name, d.version) for d in pkg_resources.working_set]
print(f"\nTotal packages installed: {len(installed)}")
print("First 5 packages:")
for name, ver in sorted(installed)[:5]:
    print(f"  {name} == {ver}")

# ============================================================
# Key Points:
# - PIP = Package manager for Python
# - PyPI = Online repository of packages
# - pip install numpy → NumPy install ho jayega
# - requirements.txt = Project ki dependencies list
# - Virtual environment mein pip use karna best practice hai
# ============================================================
