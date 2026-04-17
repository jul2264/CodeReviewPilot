from sqlalchemy import Column, Integer, String, Text, DateTime, Boolean, ForeignKey, JSON, DECIMAL, Enum, Table
from sqlalchemy.orm import relationship
from datetime import datetime
from .database import Base

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, nullable=False, index=True)
    password_hash = Column(String(255), nullable=False)
    name = Column(String(255), nullable=False)
    role = Column(String(50), nullable=False) # student, professor, admin
    created_at = Column(DateTime, default=datetime.utcnow)
    
    submissions = relationship("Submission", back_populates="student")
    student_progress = relationship("StudentProgress", back_populates="student")

class Course(Base):
    __tablename__ = "courses"
    id = Column(Integer, primary_key=True, index=True)
    course_name = Column(String(255), nullable=False)
    course_code = Column(String(50), unique=True, nullable=False)
    professor_id = Column(Integer, ForeignKey("users.id"))
    created_at = Column(DateTime, default=datetime.utcnow)

class Assignment(Base):
    __tablename__ = "assignments"
    id = Column(Integer, primary_key=True, index=True)
    course_id = Column(Integer, ForeignKey("courses.id"))
    assignment_name = Column(String(255), nullable=False)
    description = Column(Text)
    due_date = Column(DateTime)
    created_at = Column(DateTime, default=datetime.utcnow)

class Submission(Base):
    __tablename__ = "submissions"
    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("users.id"))
    assignment_id = Column(Integer, ForeignKey("assignments.id"))
    code_text = Column(Text, nullable=False)
    language = Column(String(50), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    student = relationship("User", back_populates="submissions")
    feedback = relationship("Feedback", back_populates="submission")

class Feedback(Base):
    __tablename__ = "feedback"
    id = Column(Integer, primary_key=True, index=True)
    submission_id = Column(Integer, ForeignKey("submissions.id"))
    issue_type = Column(String(50), nullable=False) # logic, performance, security, style, design
    severity = Column(String(50), nullable=False) # low, medium, high
    line_number = Column(Integer)
    issue_title = Column(String(255), nullable=False)
    issue_description = Column(Text, nullable=False)
    suggestion = Column(Text)
    ai_metadata = Column(JSON)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    submission = relationship("Submission", back_populates="feedback")

class LearningConcept(Base):
    __tablename__ = "learning_concepts"
    id = Column(Integer, primary_key=True, index=True)
    concept_name = Column(String(255), unique=True, nullable=False)
    category = Column(String(50), nullable=False) # algorithm, data_structure, etc.
    difficulty = Column(String(50), nullable=False) # beginner, intermediate, advanced
    description = Column(Text)
    
    resources = relationship("LearningResource", back_populates="concept")

class LearningResource(Base):
    __tablename__ = "learning_resources"
    id = Column(Integer, primary_key=True, index=True)
    concept_id = Column(Integer, ForeignKey("learning_concepts.id"))
    resource_title = Column(String(255), nullable=False)
    resource_url = Column(Text, nullable=False)
    resource_type = Column(String(50), nullable=False) # video, article, problem
    duration_minutes = Column(Integer)
    
    concept = relationship("LearningConcept", back_populates="resources")

class StudentProgress(Base):
    __tablename__ = "student_progress"
    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("users.id"))
    concept_id = Column(Integer, ForeignKey("learning_concepts.id"))
    mastery_level = Column(Integer, default=0) # 0-100
    last_studied = Column(DateTime, default=datetime.utcnow)
    
    student = relationship("User", back_populates="student_progress")

class ConceptDependency(Base):
    __tablename__ = "concept_dependencies"
    id = Column(Integer, primary_key=True, index=True)
    prerequisite_id = Column(Integer, ForeignKey("learning_concepts.id"))
    dependent_id = Column(Integer, ForeignKey("learning_concepts.id"))
    strength = Column(Integer) # 1-10

class PeerPattern(Base):
    __tablename__ = "peer_patterns"
    id = Column(Integer, primary_key=True, index=True)
    issue_type = Column(String(50), nullable=False)
    pattern_description = Column(Text, nullable=False)
    frequency = Column(Integer, default=1)
    week_of = Column(DateTime, default=datetime.utcnow)
