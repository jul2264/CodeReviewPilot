# 🚀 CodeReviewPilot

**CodeReviewPilot** is a sophisticated, AI-powered code review platform designed to bridge the gap between static analysis and pedagogical feedback. It helps students understand the *why* behind code quality through deep semantic analysis and interactive learning paths.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![React](https://img.shields.io/badge/Frontend-React%2019-61dafb.svg)
![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688.svg)
![Ollama](https://img.shields.io/badge/AI-Mistral%20(Ollama)-orange.svg)

---

## ✨ Features

- **🧠 AI Semantic Analysis**: Uses Mistral 7B (via Ollama) to provide deep insights into logic, performance, and security.
- **🛡️ Static Analysis**: Integrated static analysis for quick catch-all syntax and style issues.
- **📊 Interactive Dashboard**: High-fidelity glassmorphic UI featuring learning progress tracking and issue distribution charts.
- **🛣️ Learning Paths**: Visualize your growth as a developer with concept-based progress tracking.
- **🐳 Dockerized Infrastructure**: One-command database setup with PostgreSQL 17.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 19 (Vite)
- **Styling**: Tailwind CSS 4.0 (Modern aesthetic)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **State Management**: Zustand
- **Graphics**: Chart.js / React-Chartjs-2

### Backend
- **Framework**: FastAPI (Python 3.10+)
- **ORM**: SQLAlchemy
- **Database**: PostgreSQL 17
- **AI Engine**: Ollama (Mistral model)

---

## 🚀 Getting Started

### Prerequisites
- [Docker & Docker Compose](https://docs.docker.com/get-docker/)
- [Node.js 20+](https://nodejs.org/)
- [Python 3.10+](https://www.python.org/)
- [Ollama](https://ollama.ai/) (Running Mistral model)

### 1. Database Setup
```bash
docker-compose up -d
```

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment and install dependencies:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```
3. Configure `.env` (Optional):
   ```env
   DATABASE_URL=postgresql://user:password@localhost:5432/code_review
   OLLAMA_API_URL=http://localhost:11434
   ```
4. Start the server:
   ```bash
   python main.py
   ```

### 3. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

---

## 📸 Screenshots

*(Add screenshots here after initial deployment)*

---

## 📜 License
Distributed under the MIT License. See `LICENSE` for more information.

---

<p align="center">
  Built with ❤️ for better code education.
</p>
