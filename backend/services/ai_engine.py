import requests
import json
import os
from typing import Dict, Any, List
from dotenv import load_dotenv

load_dotenv()

class AIEngine:
    def __init__(self):
        self.ollama_url = os.getenv("OLLAMA_API_URL", "http://localhost:11434")
        self.model = "mistral"

    def analyze_code(self, code: str, language: str, static_issues: List[Dict]) -> Dict[str, Any]:
        """Call Mistral 7B via Ollama for semantic analysis"""
        
        prompt = self._build_prompt(code, language, static_issues)
        
        try:
            response = requests.post(
                f"{self.ollama_url}/api/generate",
                json={
                    "model": self.model,
                    "prompt": prompt,
                    "stream": False,
                    "temperature": 0.2,
                    "format": "json" # Ensure Ollama returns JSON if supported
                },
                timeout=60
            )
            
            if response.status_code == 200:
                result = response.json()
                # Parse the response string which should be JSON
                try:
                    analysis = json.loads(result['response'])
                    return analysis
                except json.JSONDecodeError:
                    return {"error": "Failed to parse AI response as JSON", "raw_response": result['response']}
            else:
                return {"error": f"Ollama error: {response.status_code}"}
        
        except Exception as e:
            return {"error": str(e)}

    def _build_prompt(self, code: str, language: str, static_issues: List[Dict]) -> str:
        """Construct the prompt for Mistral"""
        
        return f"""You are a CS teaching assistant. Analyze this {language} code.
Static analysis found these issues: {json.dumps(static_issues)}

CODE:
```{language}
{code}
```

Identify logic, performance, security, and design issues.
Respond ONLY with a JSON object in this format:
{{
  "issues": [
    {{
      "type": "logic|performance|security|style|design",
      "severity": "low|medium|high",
      "line": <line_number>,
      "explanation": "Why this matters...",
      "learning_concept": "The underlying CS concept",
      "suggestion": "How to fix it educationally"
    }}
  ],
  "overall_feedback": "Short summary of code quality",
  "recommended_concepts": ["Concept 1", "Concept 2"]
}}
"""
