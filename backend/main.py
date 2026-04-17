from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional

from models.database import engine, get_db, Base
from models.models import Submission, Feedback
from services.code_analyzer import CodeAnalyzer
from services.ai_engine import AIEngine
from models.models import User, Course, Assignment, Submission, Feedback

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Code Review Copilot API")

@app.on_event("startup")
def startup_event():
    db = next(get_db())
    # 1. Seed Student
    student = db.query(User).filter(User.id == 1).first()
    if not student:
        student = User(
            id=1,
            email="student@university.edu",
            password_hash="hashed_pw",
            name="John Doe",
            role="student"
        )
        db.add(student)
    
    # 2. Seed Professor
    professor = db.query(User).filter(User.id == 2).first()
    if not professor:
        professor = User(
            id=2,
            email="professor@university.edu",
            password_hash="hashed_pw",
            name="Dr. Smith",
            role="professor"
        )
        db.add(professor)
    
    db.commit()

    # 3. Seed Course
    course = db.query(Course).filter(Course.id == 1).first()
    if not course:
        course = Course(
            id=1,
            course_name="Introduction to CS",
            course_code="CS101",
            professor_id=2
        )
        db.add(course)
    
    db.commit()

    # 4. Seed Assignment
    assignment = db.query(Assignment).filter(Assignment.id == 1).first()
    if not assignment:
        assignment = Assignment(
            id=1,
            course_id=1,
            assignment_name="First Lab",
            description="Basics of loops and logic."
        )
        db.add(assignment)
    
    db.commit()
    db.close()

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
analyzer = CodeAnalyzer()
ai_engine = AIEngine()

# Request Models
class AnalysisRequest(BaseModel):
    code: str
    language: str
    student_id: Optional[int] = 1
    assignment_id: Optional[int] = 1

@app.get("/")
async def root():
    return {"message": "Code Review Copilot API is running"}

@app.post("/code/analyze")
async def analyze_code(request: AnalysisRequest, db: Session = Depends(get_db)):
    try:
        # 1. Save submission to DB
        new_submission = Submission(
            code_text=request.code,
            language=request.language,
            student_id=request.student_id,
            assignment_id=request.assignment_id
        )
        db.add(new_submission)
        db.commit()
        db.refresh(new_submission)

        # 2. Static Analysis
        static_results = analyzer.analyze(request.code, request.language)
        if "error" in static_results:
            raise HTTPException(status_code=422, detail=static_results["error"])

        # 3. AI Semantic Analysis
        ai_results = ai_engine.analyze_code(
            request.code, 
            request.language, 
            static_results.get("static_issues", [])
        )

        # 4. Save Feedback to DB
        issues = ai_results.get("issues", [])
        for issue in issues:
            new_feedback = Feedback(
                submission_id=new_submission.id,
                issue_type=issue.get("type", "logic"),
                severity=issue.get("severity", "medium"),
                line_number=issue.get("line"),
                issue_title=issue.get("learning_concept", "Code Issue"),
                issue_description=issue.get("explanation", ""),
                suggestion=issue.get("suggestion", ""),
                ai_metadata=issue
            )
            db.add(new_feedback)
        
        db.commit()

        return {
            "submission_id": new_submission.id,
            "status": "success",
            "static_analysis": static_results,
            "ai_analysis": ai_results
        }

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/feedback/{submission_id}")
async def get_feedback(submission_id: int, db: Session = Depends(get_db)):
    submission = db.query(Submission).filter(Submission.id == submission_id).first()
    if not submission:
        raise HTTPException(status_code=404, detail="Submission not found")
    
    feedback = db.query(Feedback).filter(Feedback.submission_id == submission_id).all()
    
    return {
        "submission": submission,
        "feedback": feedback
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
