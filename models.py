from sqlalchemy import Column, Integer, String, Boolean
from database import Base

class Book(Base):
    __tablename__ = "books"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(100), index=True, nullable=False)
    author = Column(String(100), nullable=False)
    isbn = Column(String(20), unique=True, index=True)
    is_borrowed = Column(Boolean, default=False)
