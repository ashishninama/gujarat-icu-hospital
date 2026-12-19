import os

# Ensure SQLAlchemy runs cleanly on Windows environments with Application Control policies
os.environ.setdefault("DISABLE_SQLALCHEMY_CEXT", "1")
