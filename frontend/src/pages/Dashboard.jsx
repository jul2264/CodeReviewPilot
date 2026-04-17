import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Share2, Zap, Layout, ChevronRight, BarChart2, Loader2, AlertCircle } from 'lucide-react';
import MainLayout from '../components/layout/MainLayout';
import GlassCard from '../components/common/GlassCard';
import GlassButton from '../components/common/GlassButton';
import ProgressRing from '../components/dashboard/ProgressRing';
import CodeBlock from '../components/dashboard/CodeBlock';
import IssueCard from '../components/dashboard/IssueCard';
import LearningPath from '../components/dashboard/LearningPath';
import { getFeedback } from '../services/api';

const Dashboard = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchReviewData = async () => {
      setLoading(true);
      try {
        const result = await getFeedback(id);
        setData(result);
      } catch (err) {
        setError(err.response?.data?.detail || 'Failed to retrieve feedback data.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchReviewData();
    }
  }, [id]);

  if (loading) {
    return (
      <MainLayout>
        <div className="flex flex-col items-center justify-center h-[70vh] space-y-6">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="text-primary"
          >
            <Loader2 size={48} />
          </motion.div>
          <div className="text-center space-y-2">
            <h2 className="font-headline text-2xl font-bold text-white">Retrieving Analysis</h2>
            <p className="text-on-surface-variant">Synchronizing with Syntax Copilot neural engine...</p>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (error || !data) {
    return (
      <MainLayout>
        <div className="max-w-md mx-auto mt-20">
          <GlassCard className="p-10 text-center space-y-6 border-error/20">
            <div className="w-16 h-16 bg-error/10 text-error rounded-full flex items-center justify-center mx-auto">
              <AlertCircle size={32} />
            </div>
            <div className="space-y-2">
              <h2 className="font-headline text-2xl font-bold text-white">Access Denied</h2>
              <p className="text-on-surface-variant">{error || 'The requested analysis report could not be found.'}</p>
            </div>
            <GlassButton variant="primary" onClick={() => navigate('/')} className="w-full">
              Return to Submissions
            </GlassButton>
          </GlassCard>
        </div>
      </MainLayout>
    );
  }

  const { submission, feedback } = data;

  // Map backend feedback to Dashboard issue types
  const mappedIssues = feedback.map(f => ({
    id: f.id,
    type: f.severity === 'high' ? 'critical' : f.severity === 'medium' ? 'warning' : 'suggestion',
    title: f.issue_title,
    description: f.issue_description,
    line: f.line_number
  }));

  // Simple heuristic for Quality Score (for demo purposes)
  // In a real app, this would come from the backend AI analysis
  const score = Math.max(0, 100 - (feedback.length * 10));
  
  const learningConcepts = [
    { 
      title: feedback[0]?.issue_title || 'Logic Structures', 
      subtitle: 'Based on your latest feedback', 
      progress: 64 
    }
  ];

  return (
    <MainLayout>
      <div className="space-y-12">
        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 glass-panel rounded-3xl p-10 relative overflow-hidden flex flex-col justify-between min-h-[320px]">
            <div className="relative z-10 max-w-xl">
              <span className="font-label text-xs uppercase tracking-[0.2em] text-primary mb-3 block font-bold">
                Performance Analysis
              </span>
              <h1 className="font-headline text-5xl font-extrabold tracking-tight text-white mb-6">
                Review Complete.
              </h1>
              <p className="text-on-surface-variant text-lg leading-relaxed">
                Your recent submission in <code className="bg-surface-container-lowest/60 px-2 py-1 rounded text-primary font-code">{submission.language}</code> has been analyzed. We found {feedback.length} areas for improvement.
              </p>
            </div>
            
            <div className="absolute -right-20 -top-20 w-80 h-80 bg-secondary/10 rounded-full blur-[100px] animate-blob"></div>
            <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-primary/10 rounded-full blur-[80px] animate-blob animation-delay-2000"></div>
            
            <div className="mt-10 flex gap-4">
              <GlassButton variant="primary" size="lg" icon={Zap} onClick={() => alert('Fixes being synchronized in future update...')}>
                Apply Fixes
              </GlassButton>
              <GlassButton variant="secondary" size="lg" icon={Share2}>
                Share Report
              </GlassButton>
            </div>
          </div>

          <GlassCard className="flex flex-col items-center justify-center text-center p-10 space-y-6">
            <ProgressRing percentage={score} size={180} strokeWidth={14} />
            <div>
              <h3 className="font-headline font-bold text-2xl text-white mb-2">
                {score >= 80 ? 'Exceptional Work' : score >= 60 ? 'Strong Foundation' : 'Growth Opportunity'}
              </h3>
              <p className="text-on-surface-variant">
                Submission ID: #{submission.id}
              </p>
            </div>
          </GlassCard>
        </section>

        {/* Code & Issues Integration */}
        <section className="grid grid-cols-1 xl:grid-cols-5 gap-12 items-start">
          <div className="xl:col-span-3">
            <CodeBlock 
              code={submission.code_text} 
              fileName={`${submission.language}_source.${submission.language === 'python' ? 'py' : submission.language === 'java' ? 'java' : 'cpp'}`}
              highlightedLines={feedback.map(f => f.line_number)} 
            />
          </div>

          <div className="xl:col-span-2 space-y-6">
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-headline text-xl font-bold flex items-center gap-2">
                <BarChart2 className="text-error" size={24} />
                Issues Found
              </h2>
              <span className="text-xs font-label text-on-surface-variant bg-surface-container-high px-2 py-1 rounded">
                {feedback.length} NEW
              </span>
            </div>
            
            <div className="space-y-6">
              {mappedIssues.length > 0 ? mappedIssues.map((issue) => (
                <IssueCard key={issue.id} issue={issue} />
              )) : (
                <GlassCard className="p-10 text-center text-on-surface-variant border-dashed">
                  No critical issues identified. Top-tier code quality.
                </GlassCard>
              )}
            </div>
          </div>
        </section>

        {feedback.length > 0 && <LearningPath concepts={learningConcepts} />}
      </div>
    </MainLayout>
  );
};

export default Dashboard;
