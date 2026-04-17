import ast
import javalang
import re
from typing import List, Dict, Any

class CodeAnalyzer:
    def __init__(self):
        pass

    def analyze(self, code: str, language: str) -> Dict[str, Any]:
        """Orchestrate analysis based on language"""
        language = language.lower()
        if language == "python":
            return self._analyze_python(code)
        elif language == "java":
            return self._analyze_java(code)
        elif language == "cpp" or language == "c++":
            return self._analyze_cpp(code)
        else:
            return {"error": f"Unsupported language: {language}"}

    def _analyze_python(self, code: str) -> Dict[str, Any]:
        """Python structural analysis using AST"""
        try:
            tree = ast.parse(code)
            issues = []
            
            # Detect nested loops
            for node in ast.walk(tree):
                if isinstance(node, ast.For):
                    for child in ast.walk(node):
                        if isinstance(child, ast.For) and child != node:
                            issues.append({
                                "type": "performance",
                                "severity": "high",
                                "line": node.lineno,
                                "message": "Nested loops detected (potential O(n²))",
                                "concept": "Time Complexity"
                            })
                            break
            
            # Detect recursion
            function_names = [node.name for node in ast.walk(tree) if isinstance(node, ast.FunctionDef)]
            for node in ast.walk(tree):
                if isinstance(node, ast.FunctionDef):
                    for child in ast.walk(node):
                        if isinstance(child, ast.Call) and isinstance(child.func, ast.Name):
                            if child.func.id == node.name:
                                issues.append({
                                    "type": "design",
                                    "severity": "medium",
                                    "line": child.lineno,
                                    "message": "Recursion detected",
                                    "concept": "Recursion"
                                })
                                break

            return {"status": "success", "static_issues": issues, "complexity": "O(n²)" if any(i["type"]=="performance" for i in issues) else "O(n)"}
        except Exception as e:
            return {"error": str(e)}

    def _analyze_java(self, code: str) -> Dict[str, Any]:
        """Java structural analysis using javalang"""
        try:
            tree = javalang.parse.parse(code)
            issues = []
            
            # Simple nested loop detection in Java
            for path, node in tree:
                if isinstance(node, javalang.tree.ForStatement):
                    # Check for nested for
                    for _, child in node:
                        if isinstance(child, javalang.tree.ForStatement):
                            issues.append({
                                "type": "performance",
                                "severity": "high",
                                "line": node.position.line if node.position else None,
                                "message": "Nested loops detected in Java",
                                "concept": "Time Complexity"
                            })
                            break
            
            return {"status": "success", "static_issues": issues}
        except Exception as e:
            # Fallback to regex if full parse fails (e.g. partial snippet)
            return self._regex_analysis(code, "java")

    def _analyze_cpp(self, code: str) -> Dict[str, Any]:
        """C++ structural analysis using regex (Basic)"""
        return self._regex_analysis(code, "cpp")

    def _regex_analysis(self, code: str, language: str) -> Dict[str, Any]:
        """Fallback regex analysis for structural patterns"""
        issues = []
        lines = code.split('\n')
        
        for i, line in enumerate(lines):
            # Very basic nested loop detection via indentation/pattern
            if re.search(r'for\s*\(.*\)\s*{', line):
                # Look ahead for another for
                for j in range(i+1, min(i+5, len(lines))):
                    if re.search(r'for\s*\(.*\)\s*{', lines[j]):
                        issues.append({
                            "type": "performance",
                            "severity": "high",
                            "line": i + 1,
                            "message": f"Potential nested loop detected in {language}",
                            "concept": "Time Complexity"
                        })
                        break
        
        return {"status": "success", "static_issues": issues, "method": "regex"}
