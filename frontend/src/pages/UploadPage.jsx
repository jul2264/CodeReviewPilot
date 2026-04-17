import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CloudUpload, Code, Zap, AlertCircle } from 'lucide-react';
import MainLayout from '../components/layout/MainLayout';
import GlassCard from '../components/common/GlassCard';
import GlassButton from '../components/common/GlassButton';
import { analyzeCode } from '../services/api';
import { cn } from '../utils/cn';

const UploadPage = () => {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('python');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleAnalyze = async () => {
    if (!code.trim()) return;
    
    setIsAnalyzing(true);
    setError(null);
    
    try {
      const result = await analyzeCode(code, language);
      if (result.submission_id) {
        // Navigate to the dynamic review dashboard
        navigate(`/review/${result.submission_id}`);
      }
    } catch (err) {
      setError(err.response?.data?.detail || 'Analysis failed. Please check if the backend & Ollama are running.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const languages = [
    { id: 'python', name: 'Python', icon: '🐍' }, // Emojis used in data but icons in UI below
    { id: 'java', name: 'Java', icon: '☕' },
    { id: 'cpp', name: 'C++', icon: '⚙️' },
  ];

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto space-y-10">
        <header className="space-y-4">
          <span className="font-label text-xs uppercase tracking-[0.2em] text-primary font-bold">
            Project Submission
          </span>
          <h1 className="font-headline text-5xl font-extrabold tracking-tight text-white mb-2">
            Initiate Review.
          </h1>
          <p className="text-on-surface-variant text-lg leading-relaxed">
            Paste your source code below for a deep semantic analysis Powered by Syntax Copilot.
          </p>
        </header>

        <GlassCard className="p-8 space-y-8">
          {/* Language Selection */}
          <div className="flex flex-col gap-4">
            <span className="text-sm font-label text-on-surface-variant uppercase tracking-widest">Select Language</span>
            <div className="flex gap-4">
              {languages.map((lang) => (
                <button
                  key={lang.id}
                  onClick={() => setLanguage(lang.id)}
                  className={cn(
                    "flex-1 py-4 rounded-xl border transition-all duration-400 ease-out-expo font-bold flex items-center justify-center gap-3",
                    language === lang.id 
                      ? "bg-primary/20 border-primary text-primary shadow-[0_0_20px_rgba(133,173,255,0.2)]"
                      : "bg-surface-container border-white/5 text-on-surface-variant hover:bg-white/5"
                  )}
                >
                  <Code size={18} />
                  {lang.name}
                </button>
              ))}
            </div>
          </div>

          {/* Editor Area */}
          <div className="space-y-4">
            <div className="flex justify-between items-center px-4">
              <span className="text-sm font-label text-on-surface-variant uppercase tracking-widest">Source Code</span>
              <span className="text-xs text-on-surface-variant/60">{code.length} characters</span>
            </div>
            <div className="bg-surface-container-lowest rounded-2xl border border-white/5 overflow-hidden ring-1 ring-white/5 focus-within:ring-primary/40 transition-all duration-500">
               <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Paste your code here..."
                className="w-full h-[400px] bg-transparent p-6 font-code text-sm text-on-surface/90 outline-none resize-none placeholder:text-on-surface-variant/20 leading-relaxed"
              />
            </div>
          </div>

          {error && (
            <div className="bg-error/10 border border-error/20 p-4 rounded-xl flex items-center gap-3 text-error text-sm animate-pulse-glow">
              <AlertCircle size={20} />
              {error}
            </div>
          )}

          <div className="pt-4">
            <GlassButton 
              variant="primary" 
              size="lg" 
              className="w-full py-6 text-lg"
              icon={isAnalyzing ? undefined : Zap}
              isLoading={isAnalyzing}
              onClick={handleAnalyze}
              disabled={!code.trim() || isAnalyzing}
            >
              {isAnalyzing ? 'Analyzing Neural Patterns...' : '🚀 Synchronize with Syntax Copilot'}
            </GlassButton>
          </div>
        </GlassCard>

        {/* Info Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <GlassCard className="bg-surface-container-low/30 border-none p-8 space-y-3">
              <h3 className="text-white font-bold flex items-center gap-2">
                <CloudUpload className="text-primary" size={20} />
                Multi-Language Support
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Syntax Copilot understands Python, Java, and C++. Optimized for educational logic patterns.
              </p>
           </GlassCard>
           <GlassCard className="bg-surface-container-low/30 border-none p-8 space-y-3">
              <h3 className="text-white font-bold flex items-center gap-2">
                <Zap className="text-secondary" size={20} />
                Instant Feedback
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Powered by a local Mistral 7B instance to ensure academic privacy & high-speed reasoning.
              </p>
           </GlassCard>
        </section>
      </div>
    </MainLayout>
  );
};

export default UploadPage;
