# ============================================================
# PYTHON INTERVIEW QUESTIONS - ORM & SQL INJECTION / DATA INJECTION
# ============================================================

# ============================================================
# SECTION 1: SQL INJECTION (Data Injection)
# ============================================================

# ============================================================
# Q1: What is SQL Injection?
# ============================================================
# ANSWER:
# "SQL Injection ek security vulnerability hai jahan attacker
#  malicious SQL code input fields mein daal ke database manipulate
#  karta hai. Ye tab hota hai jab user input directly SQL query
#  mein bina sanitization ke use hota hai."

# VULNERABLE CODE (NEVER DO THIS!)
import sqlite3

def vulnerable_login(username, password):
    """YE GALAT HAI - SQL Injection possible!"""
    conn = sqlite3.connect(":memory:")
    cursor = conn.cursor()
    
    # Create table for demo
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY,
            username TEXT,
            password TEXT,
            role TEXT
        )
    """)
    cursor.execute("INSERT INTO users VALUES (1, 'admin', 'secret123', 'admin')")
    cursor.execute("INSERT INTO users VALUES (2, 'user1', 'pass123', 'user')")
    conn.commit()
    
    # VULNERABLE! - Direct string formatting
    query = f"SELECT * FROM users WHERE username='{username}' AND password='{password}'"
    print(f"[VULNERABLE] Query: {query}")
    cursor.execute(query)
    result = cursor.fetchone()
    conn.close()
    return result

# Attack examples:
# username: ' OR '1'='1' --
# password: anything
# Query becomes: SELECT * FROM users WHERE username='' OR '1'='1' --' AND password='anything'
# This returns ALL users!

print("=" * 60)
print("SQL INJECTION DEMO (Vulnerable)")
print("=" * 60)

# Normal login
result = vulnerable_login("admin", "secret123")
print(f"Normal login: {result}")

# SQL Injection attack
result = vulnerable_login("' OR '1'='1' --", "anything")
print(f"Injection attack: {result}")

# ============================================================
# Q2: How to PREVENT SQL Injection?
# ============================================================

def safe_login(username, password):
    """YE SAHI HAI - Parameterized queries use karo!"""
    conn = sqlite3.connect(":memory:")
    cursor = conn.cursor()
    
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY,
            username TEXT,
            password TEXT,
            role TEXT
        )
    """)
    cursor.execute("INSERT INTO users VALUES (1, 'admin', 'secret123', 'admin')")
    cursor.execute("INSERT INTO users VALUES (2, 'user1', 'pass123', 'user')")
    conn.commit()
    
    # SAFE! - Parameterized query (placeholders)
    query = "SELECT * FROM users WHERE username=? AND password=?"
    print(f"[SAFE] Query with params: {query}")
    cursor.execute(query, (username, password))
    result = cursor.fetchone()
    conn.close()
    return result

print("\n" + "=" * 60)
print("SAFE LOGIN DEMO (Parameterized)")
print("=" * 60)

# Normal login works
result = safe_login("admin", "secret123")
print(f"Normal login: {result}")

# Injection attack FAILS
result = safe_login("' OR '1'='1' --", "anything")
print(f"Injection attack blocked: {result}")  # None

# ============================================================
# Q3: Types of SQL Injection
# ============================================================
# ANSWER:
# 1. Classic SQL Injection - direct query manipulation
# 2. Blind SQL Injection - no error shown, true/false based
# 3. Union-based Injection - UNION SELECT to extract data
# 4. Time-based Blind - uses SLEEP() to confirm injection
# 5. Second-order Injection - stored input used later in query

# Example of different injection payloads:
injection_examples = {
    "Authentication Bypass": "' OR '1'='1' --",
    "Union Attack": "' UNION SELECT username, password FROM users --",
    "Drop Table": "'; DROP TABLE users; --",
    "Data Extraction": "' UNION SELECT null, sql FROM sqlite_master --",
    "Boolean Blind": "' AND 1=1 --",
    "Time Based": "' OR SLEEP(5) --",
}

print("\n" + "=" * 60)
print("COMMON SQL INJECTION PAYLOADS (for awareness)")
print("=" * 60)
for attack_type, payload in injection_examples.items():
    print(f"  {attack_type}: {payload}")

# ============================================================
# Q4: Prevention Methods Summary
# ============================================================
# 1. Parameterized Queries (Prepared Statements) ✅
# 2. ORM use karo (SQLAlchemy, Django ORM) ✅
# 3. Input Validation and Sanitization ✅
# 4. Stored Procedures ✅
# 5. Least Privilege (DB user ko minimum permissions) ✅
# 6. WAF (Web Application Firewall) ✅
# 7. Escape special characters ✅

# Input validation example
import re

def validate_input(user_input):
    """Basic input validation"""
    # Only allow alphanumeric and limited special chars
    if not re.match(r'^[a-zA-Z0-9_@.]+$', user_input):
        raise ValueError("Invalid characters in input!")
    if len(user_input) > 50:
        raise ValueError("Input too long!")
    return user_input

try:
    validate_input("normal_user123")  # OK
    print("Valid input accepted")
    validate_input("' OR '1'='1")     # REJECTED
except ValueError as e:
    print(f"Input rejected: {e}")


# ============================================================
# SECTION 2: ORM (Object Relational Mapping)
# ============================================================

# ============================================================
# Q5: What is ORM?
# ============================================================
# ANSWER:
# "ORM (Object Relational Mapping) ek technique hai jisme
#  database tables ko Python classes mein map kiya jata hai.
#  Hum SQL likhne ki jagah Python objects use karte hain.
#  Popular ORMs: SQLAlchemy, Django ORM, Peewee, Tortoise ORM"

# | Feature          | Raw SQL              | ORM                     |
# |------------------|----------------------|-------------------------|
# | SQL Injection    | Manual prevention    | Auto-prevented          |
# | Portability      | DB-specific          | DB-independent          |
# | Readability      | SQL syntax           | Python syntax           |
# | Performance      | Fast (direct)        | Slightly slower         |
# | Complex queries  | Easy                 | Can be complex          |

# ============================================================
# Q6: SQLAlchemy ORM (Most Popular Python ORM)
# ============================================================
# pip install sqlalchemy

# SQLAlchemy Example (Complete CRUD)
try:
    from sqlalchemy import create_engine, Column, Integer, String, Float, ForeignKey
    from sqlalchemy.orm import declarative_base, sessionmaker, relationship

    Base = declarative_base()

    # Model Definition (Table = Class)
    class User(Base):
        __tablename__ = 'users'

        id = Column(Integer, primary_key=True, autoincrement=True)
        username = Column(String(50), unique=True, nullable=False)
        email = Column(String(100), unique=True, nullable=False)
        age = Column(Integer)

        # Relationship
        posts = relationship("Post", back_populates="author", cascade="all, delete-orphan")

        def __repr__(self):
            return f"User(id={self.id}, username='{self.username}', email='{self.email}')"

    class Post(Base):
        __tablename__ = 'posts'

        id = Column(Integer, primary_key=True, autoincrement=True)
        title = Column(String(200), nullable=False)
        content = Column(String(1000))
        user_id = Column(Integer, ForeignKey('users.id'), nullable=False)

        # Relationship
        author = relationship("User", back_populates="posts")

        def __repr__(self):
            return f"Post(id={self.id}, title='{self.title}')"

    # Database setup
    engine = create_engine("sqlite:///orm_demo.db", echo=False)
    Base.metadata.create_all(engine)
    Session = sessionmaker(bind=engine)
    session = Session()

    print("\n" + "=" * 60)
    print("SQLAlchemy ORM CRUD Operations")
    print("=" * 60)

    # CREATE
    user1 = User(username="rahul", email="rahul@email.com", age=25)
    user2 = User(username="priya", email="priya@email.com", age=22)
    session.add(user1)
    session.add(user2)
    session.commit()
    print(f"Created: {user1}, {user2}")

    # Add posts
    post1 = Post(title="Python ORM Guide", content="Learn SQLAlchemy", user_id=user1.id)
    post2 = Post(title="SQL Injection Prevention", content="Stay safe", user_id=user1.id)
    session.add_all([post1, post2])
    session.commit()
    print(f"Created posts: {post1}, {post2}")

    # READ - Different query methods
    # Get all users
    all_users = session.query(User).all()
    print(f"\nAll users: {all_users}")

    # Filter (WHERE clause)
    young_users = session.query(User).filter(User.age < 25).all()
    print(f"Users age < 25: {young_users}")

    # Get by primary key
    user = session.query(User).get(1)
    print(f"User with id=1: {user}")

    # Filter with multiple conditions
    result = session.query(User).filter(
        User.age >= 20,
        User.username.like("%rah%")
    ).first()
    print(f"Filtered: {result}")

    # JOIN - Get user with posts
    user_with_posts = session.query(User).filter(User.username == "rahul").first()
    print(f"\n{user_with_posts.username}'s posts: {user_with_posts.posts}")

    # UPDATE
    user_to_update = session.query(User).filter(User.username == "rahul").first()
    user_to_update.age = 26
    session.commit()
    print(f"\nUpdated: {user_to_update}")

    # Bulk update
    session.query(User).filter(User.age < 25).update({"age": 25})
    session.commit()

    # DELETE
    # session.query(User).filter(User.username == "priya").delete()
    # session.commit()

    # Cleanup
    session.close()

    # Remove demo database
    import os
    if os.path.exists("orm_demo.db"):
        os.remove("orm_demo.db")

    print("\nSQLAlchemy demo completed!")

except ImportError:
    print("\n[INFO] SQLAlchemy not installed. Install with: pip install sqlalchemy")
    print("Showing code structure only...")

# ============================================================
# Q7: Django ORM (Used with Django Framework)
# ============================================================
# Django ORM example (conceptual - needs Django project)

"""
# models.py
from django.db import models

class Product(models.Model):
    name = models.CharField(max_length=200)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    category = models.ForeignKey('Category', on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return self.name

class Category(models.Model):
    name = models.CharField(max_length=100)
    
    def __str__(self):
        return self.name

# CRUD Operations in Django ORM:

# CREATE
product = Product.objects.create(name="Laptop", price=50000, category_id=1)
# OR
product = Product(name="Laptop", price=50000)
product.save()

# READ
all_products = Product.objects.all()
cheap = Product.objects.filter(price__lt=1000)
expensive = Product.objects.filter(price__gte=50000)
search = Product.objects.filter(name__icontains="lap")
first = Product.objects.first()
product = Product.objects.get(id=1)  # Raises DoesNotExist if not found

# Advanced queries
from django.db.models import Q, Avg, Count, Sum

# OR condition
results = Product.objects.filter(Q(price__lt=100) | Q(name="Laptop"))

# Aggregation
avg_price = Product.objects.aggregate(Avg('price'))
total = Product.objects.aggregate(Sum('price'))

# Annotation
categories = Category.objects.annotate(product_count=Count('product'))

# UPDATE
Product.objects.filter(id=1).update(price=45000)

# DELETE
Product.objects.filter(price__lt=100).delete()

# SQL Injection is AUTOMATICALLY PREVENTED in Django ORM!
# Django uses parameterized queries internally.
"""

# ============================================================
# Q8: ORM vs Raw SQL - When to use what?
# ============================================================
print("\n" + "=" * 60)
print("ORM vs Raw SQL Comparison")
print("=" * 60)

comparison = """
| Scenario                    | Use ORM          | Use Raw SQL       |
|-----------------------------|------------------|-------------------|
| Simple CRUD                 | ✅ Best          | Overkill          |
| Complex JOINs               | Possible         | ✅ Better         |
| Bulk operations (millions)  | Slow             | ✅ Fast           |
| Database migrations         | ✅ Easy          | Manual            |
| Cross-DB compatibility      | ✅ Automatic     | Rewrite needed    |
| SQL Injection prevention    | ✅ Automatic     | Manual effort     |
| Learning curve              | Medium           | ✅ SQL knowledge  |
| Performance critical        | Overhead         | ✅ Direct         |
| Rapid development           | ✅ Fast          | Slower            |
"""
print(comparison)

# ============================================================
# Q9: N+1 Query Problem (Common ORM Issue)
# ============================================================
# ANSWER:
# "N+1 problem tab hota hai jab ORM related objects ke liye
#  extra queries fire karta hai. Jaise 10 users ke posts fetch
#  karne ke liye 1 (users) + 10 (har user ke posts) = 11 queries."

"""
# N+1 Problem Example (Django):

# BAD - N+1 queries (1 for users + N for each user's posts)
users = User.objects.all()  # 1 query
for user in users:
    print(user.posts.all())  # N queries! (one per user)

# SOLUTION 1: select_related (for ForeignKey, OneToOne - JOIN)
users = User.objects.select_related('profile').all()

# SOLUTION 2: prefetch_related (for ManyToMany, reverse FK - separate query)
users = User.objects.prefetch_related('posts').all()

# SQLAlchemy equivalent:
# Eager loading
from sqlalchemy.orm import joinedload, subqueryload

# JOIN load
users = session.query(User).options(joinedload(User.posts)).all()

# Subquery load
users = session.query(User).options(subqueryload(User.posts)).all()
"""

# ============================================================
# Q10: Database Migrations
# ============================================================
# ANSWER:
# "Migrations = database schema changes ko version control karna.
#  Jab model change karo, migration create karo, phir apply karo."

"""
# Django Migrations:
python manage.py makemigrations   # Create migration files
python manage.py migrate          # Apply migrations
python manage.py showmigrations   # Show status

# SQLAlchemy with Alembic:
pip install alembic
alembic init migrations           # Initialize
alembic revision --autogenerate -m "add user table"  # Create
alembic upgrade head              # Apply
alembic downgrade -1              # Rollback
"""

# ============================================================
# Q11: Connection Pooling
# ============================================================
# ANSWER:
# "Connection pooling = database connections ko reuse karna
#  instead of har request pe naya connection banana.
#  Ye performance improve karta hai."

"""
# SQLAlchemy Connection Pool
from sqlalchemy import create_engine

engine = create_engine(
    "postgresql://user:pass@localhost/db",
    pool_size=10,          # Number of connections to keep
    max_overflow=20,       # Extra connections when pool is full
    pool_timeout=30,       # Wait time for connection
    pool_recycle=3600,     # Recycle connections after 1 hour
    pool_pre_ping=True,    # Check connection health before use
)
"""

# ============================================================
# Q12: ORM Transactions
# ============================================================
print("\n" + "=" * 60)
print("ORM Transactions")
print("=" * 60)

# Transaction = group of operations jo sab succeed ya sab fail

# SQLAlchemy Transaction
try:
    from sqlalchemy import create_engine, Column, Integer, String
    from sqlalchemy.orm import declarative_base, sessionmaker

    Base2 = declarative_base()

    class Account(Base2):
        __tablename__ = 'accounts'
        id = Column(Integer, primary_key=True)
        name = Column(String(50))
        balance = Column(Integer)

        def __repr__(self):
            return f"Account({self.name}, balance={self.balance})"

    engine2 = create_engine("sqlite:///:memory:")
    Base2.metadata.create_all(engine2)
    Session2 = sessionmaker(bind=engine2)
    session2 = Session2()

    # Setup accounts
    acc1 = Account(id=1, name="Rahul", balance=10000)
    acc2 = Account(id=2, name="Priya", balance=5000)
    session2.add_all([acc1, acc2])
    session2.commit()

    # Transaction - Money Transfer
    def transfer_money(from_id, to_id, amount):
        try:
            sender = session2.query(Account).get(from_id)
            receiver = session2.query(Account).get(to_id)

            if sender.balance < amount:
                raise ValueError("Insufficient balance!")

            sender.balance -= amount
            receiver.balance += amount

            session2.commit()  # Both updates succeed
            print(f"Transfer successful: {amount} from {sender.name} to {receiver.name}")
            print(f"  {sender}")
            print(f"  {receiver}")

        except Exception as e:
            session2.rollback()  # Both updates cancelled
            print(f"Transfer failed: {e}")

    transfer_money(1, 2, 3000)  # Success
    transfer_money(1, 2, 50000)  # Fail - rollback

    session2.close()

except ImportError:
    print("[INFO] SQLAlchemy not installed")

"""
# Django Transaction:
from django.db import transaction

# Method 1: Decorator
@transaction.atomic
def transfer_money(from_acc, to_acc, amount):
    from_acc.balance -= amount
    from_acc.save()
    to_acc.balance += amount
    to_acc.save()

# Method 2: Context Manager
def transfer_money(from_acc, to_acc, amount):
    with transaction.atomic():
        from_acc.balance -= amount
        from_acc.save()
        to_acc.balance += amount
        to_acc.save()
        # If any error, both save() are rolled back
"""

# ============================================================
# Q13: What is XSS (Cross-Site Scripting)?
# ============================================================
# ANSWER:
# "XSS ek attack hai jahan attacker malicious JavaScript inject
#  karta hai web pages mein. Jab doosre users wo page visit karte
#  hain, script unke browser mein execute hoti hai."

# Types of XSS:
# 1. Stored XSS - malicious script database mein store hota hai
# 2. Reflected XSS - URL parameters mein script inject
# 3. DOM-based XSS - client-side JavaScript manipulation

# Prevention:
from html import escape

def safe_display(user_input):
    """HTML escape to prevent XSS"""
    return escape(user_input)

malicious_input = '<script>alert("hacked!")</script>'
safe_output = safe_display(malicious_input)
print(f"\nXSS Prevention:")
print(f"  Input: {malicious_input}")
print(f"  Safe output: {safe_output}")

# Django auto-escapes templates by default!
# {{ user_input }}  -> auto escaped
# {{ user_input|safe }}  -> NOT escaped (dangerous!)

# ============================================================
# Q14: What is CSRF (Cross-Site Request Forgery)?
# ============================================================
# ANSWER:
# "CSRF ek attack hai jahan attacker authenticated user ko
#  unwanted action perform karwa deta hai bina unke knowledge ke."

"""
# Django CSRF Protection:

# In template:
<form method="POST">
    {% csrf_token %}
    <input type="text" name="amount">
    <button type="submit">Transfer</button>
</form>

# In view (Django auto-checks CSRF for POST requests):
from django.views.decorators.csrf import csrf_protect

@csrf_protect
def transfer_view(request):
    if request.method == 'POST':
        # CSRF token automatically verified
        amount = request.POST.get('amount')
        # Process transfer...

# For AJAX requests:
# Include X-CSRFToken header with the token value
"""

# ============================================================
# Q15: What is Command Injection?
# ============================================================
# ANSWER:
# "Command injection tab hota hai jab user input directly
#  OS commands mein use hota hai bina sanitization ke."

import subprocess
import shlex

# VULNERABLE! (NEVER DO THIS)
def vulnerable_ping(host):
    """Direct string in shell command - DANGEROUS!"""
    # os.system(f"ping {host}")  # Attacker: "google.com; rm -rf /"
    pass

# SAFE - Use subprocess with list arguments
def safe_ping(host):
    """Safe way - no shell injection possible"""
    # Validate input
    if not re.match(r'^[a-zA-Z0-9.-]+$', host):
        raise ValueError("Invalid hostname!")
    
    # Use list form (no shell=True)
    result = subprocess.run(
        ["ping", "-n", "1", host],  # Windows
        capture_output=True,
        text=True,
        timeout=5
    )
    return result.stdout

# shlex.quote() for shell escaping (Unix)
user_input = "google.com; rm -rf /"
safe_input = shlex.quote(user_input)
print(f"\nCommand Injection Prevention:")
print(f"  Dangerous input: {user_input}")
print(f"  After shlex.quote: {safe_input}")

# ============================================================
# Q16: Password Hashing (Never store plaintext!)
# ============================================================
import hashlib
import secrets

def hash_password(password):
    """Hash password with salt"""
    salt = secrets.token_hex(16)
    # Use strong algorithm (bcrypt/argon2 preferred in production)
    hash_obj = hashlib.pbkdf2_hmac(
        'sha256',
        password.encode(),
        salt.encode(),
        iterations=100000
    )
    return f"{salt}:{hash_obj.hex()}"

def verify_password(password, stored_hash):
    """Verify password against stored hash"""
    salt, hash_value = stored_hash.split(':')
    hash_obj = hashlib.pbkdf2_hmac(
        'sha256',
        password.encode(),
        salt.encode(),
        iterations=100000
    )
    return hash_obj.hex() == hash_value

# Demo
stored = hash_password("MySecretPass123")
print(f"\nPassword Hashing:")
print(f"  Stored hash: {stored[:50]}...")
print(f"  Verify correct: {verify_password('MySecretPass123', stored)}")
print(f"  Verify wrong: {verify_password('WrongPassword', stored)}")

# In production use: bcrypt, argon2-cffi, or passlib
# pip install bcrypt
# import bcrypt
# hashed = bcrypt.hashpw(password.encode(), bcrypt.gensalt())
# bcrypt.checkpw(password.encode(), hashed)

# ============================================================
# Q17: Input Validation Best Practices
# ============================================================
print("\n" + "=" * 60)
print("Input Validation Best Practices")
print("=" * 60)

from dataclasses import dataclass
from typing import Optional

# Whitelist validation (only allow known good input)
def validate_email(email):
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    if not re.match(pattern, email):
        raise ValueError(f"Invalid email: {email}")
    return email

def validate_age(age):
    if not isinstance(age, int) or age < 0 or age > 150:
        raise ValueError(f"Invalid age: {age}")
    return age

def validate_username(username):
    if not re.match(r'^[a-zA-Z0-9_]{3,20}$', username):
        raise ValueError("Username: 3-20 chars, alphanumeric and underscore only")
    return username

# Test validations
tests = [
    ("Email valid", lambda: validate_email("test@email.com")),
    ("Email invalid", lambda: validate_email("not-an-email")),
    ("Age valid", lambda: validate_age(25)),
    ("Age invalid", lambda: validate_age(-5)),
    ("Username valid", lambda: validate_username("rahul_123")),
    ("Username invalid", lambda: validate_username("a' OR '1'='1")),
]

for name, test_func in tests:
    try:
        result = test_func()
        print(f"  ✅ {name}: {result}")
    except ValueError as e:
        print(f"  ❌ {name}: {e}")

# ============================================================
# Q18: What is NoSQL Injection?
# ============================================================
# ANSWER:
# "NoSQL injection MongoDB jaisi databases mein hota hai jahan
#  JSON/object queries manipulate ki ja sakti hain."

"""
# VULNERABLE MongoDB query (using pymongo):
# user_input = {"$gt": ""}  # Always true!
db.users.find({"username": user_input, "password": user_input})
# This returns ALL users!

# SAFE approach:
def safe_mongo_query(username, password):
    # Validate types
    if not isinstance(username, str) or not isinstance(password, str):
        raise ValueError("Invalid input type")
    
    # Sanitize - remove MongoDB operators
    if username.startswith("$") or password.startswith("$"):
        raise ValueError("Invalid characters!")
    
    return db.users.find_one({
        "username": username,
        "password": password  # Should be hashed!
    })
"""

# ============================================================
# Q19: Rate Limiting and Brute Force Prevention
# ============================================================
from collections import defaultdict
from datetime import datetime, timedelta

class RateLimiter:
    """Simple rate limiter to prevent brute force attacks"""
    
    def __init__(self, max_attempts=5, window_seconds=300):
        self.max_attempts = max_attempts
        self.window = timedelta(seconds=window_seconds)
        self.attempts = defaultdict(list)
    
    def is_allowed(self, identifier):
        """Check if request is allowed"""
        now = datetime.now()
        # Remove old attempts
        self.attempts[identifier] = [
            t for t in self.attempts[identifier]
            if now - t < self.window
        ]
        
        if len(self.attempts[identifier]) >= self.max_attempts:
            return False
        
        self.attempts[identifier].append(now)
        return True
    
    def get_remaining(self, identifier):
        now = datetime.now()
        recent = [t for t in self.attempts[identifier] if now - t < self.window]
        return max(0, self.max_attempts - len(recent))

# Demo
limiter = RateLimiter(max_attempts=3, window_seconds=60)
print("\n" + "=" * 60)
print("Rate Limiting Demo")
print("=" * 60)

for i in range(5):
    allowed = limiter.is_allowed("user_123")
    remaining = limiter.get_remaining("user_123")
    print(f"  Attempt {i+1}: {'✅ Allowed' if allowed else '❌ Blocked'} "
          f"(Remaining: {remaining})")

# ============================================================
# Q20: OWASP Top 10 Security Risks
# ============================================================
print("\n" + "=" * 60)
print("OWASP Top 10 (2021) - Must Know for Interviews!")
print("=" * 60)

owasp_top_10 = """
1. Broken Access Control      - Unauthorized access to resources
2. Cryptographic Failures     - Weak encryption, plaintext passwords
3. Injection                  - SQL, NoSQL, Command injection
4. Insecure Design           - Missing security in architecture
5. Security Misconfiguration  - Default passwords, open ports
6. Vulnerable Components      - Outdated libraries with known CVEs
7. Auth Failures             - Weak passwords, no MFA
8. Data Integrity Failures   - Untrusted deserialization, no verification
9. Logging Failures          - No audit trail, missing monitoring
10. SSRF                     - Server-Side Request Forgery
"""
print(owasp_top_10)

# ============================================================
# SUMMARY:
# - SQL Injection: ALWAYS use parameterized queries or ORM
# - ORM (SQLAlchemy/Django): Auto-prevents SQL injection
# - N+1 Problem: Use select_related/prefetch_related
# - XSS: Escape HTML output, use template auto-escaping
# - CSRF: Use CSRF tokens in forms
# - Passwords: NEVER store plaintext, use bcrypt/argon2
# - Input Validation: Whitelist approach, validate types
# - Rate Limiting: Prevent brute force attacks
# - Transactions: Use atomic operations for data integrity
# - OWASP Top 10 yaad rakho for interviews!
# ============================================================
