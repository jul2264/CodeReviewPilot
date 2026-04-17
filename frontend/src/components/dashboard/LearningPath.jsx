import React from 'react';
import { Brain, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import GlassCard from '../common/GlassCard';

const LearningPath = ({ concepts = [] }) => {
  return (
    <section>
      <GlassCard className="bg-surface-container-high relative overflow-hidden">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-12 relative z-10">
          <div className="space-y-4 max-w-sm">
            <h2 className="font-headline text-3xl font-black text-white">Learning Path</h2>
            <p className="text-on-surface-variant leading-relaxed">
              Master the concepts identified in this review to level up your engineering skills.
            </p>
          </div>

          <div className="flex-1 max-w-lg w-full bg-surface-container-lowest rounded-2xl p-8 border border-white/5 shadow-2xl">
            {concepts.map((concept, idx) => (
              <div key={idx} className="space-y-6">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-secondary/20 flex items-center justify-center text-secondary shadow-[0_0_20px_rgba(193,128,255,0.2)]">
                      <Brain size={28} />
                    </div>
                    <div>
                      <h4 className="font-headline font-bold text-lg text-white">{concept.title}</h4>
                      <span className="text-[11px] font-label text-on-surface-variant uppercase tracking-widest">
                        {concept.subtitle}
                      </span>
                    </div>
                  </div>
                  <span className="text-primary font-black text-xl">{concept.progress}%</span>
                </div>

                <div className="w-full h-2.5 bg-surface-container rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${concept.progress}%` }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-primary to-secondary rounded-full shadow-[0_0_15px_rgba(108,159,255,0.4)]"
                  />
                </div>

                <button className="w-full py-4 text-sm font-bold text-white bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2 group">
                  Continue Lesson
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Abstract Background Decoration */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <div className="w-full h-full bg-gradient-to-l from-primary/30 to-transparent"></div>
        </div>
      </GlassCard>
    </section>
  );
};

export default LearningPath;
