from app.database.connection import Base, engine
from app.models import User, ContentPost


print("Creating database tables...")

Base.metadata.create_all(bind=engine)

print("Database tables created successfully!")