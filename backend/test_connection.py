from sqlalchemy import text
from app.database.connection import engine

try:
    with engine.connect() as connection:
        result = connection.execute(text("SELECT DATABASE()"))
        database_name = result.scalar()

        print("Successfully connected to MySQL!")
        print(f"Connected database: {database_name}")

except Exception as error:
    print("Database connection failed.")
    print(f"Error: {error}")
