import React from 'react';
import { AlertTriangle, Info, Lightbulb, ArrowRight } from 'lucide-react';
import { cn } from '../../utils/cn';
import GlassCard from '../common/GlassCard';

const IssueCard = ({ issue }) => {
  const { 
    type = 'critical', 
    title = 'O(n²) Complexity', 
    description = 'Nested loops on large data structures will cause performance degradation.', 
    line = 5 
  } = issue;

  const configs = {
    critical: {
      color: 'text-error',
      border: 'border-l-error',
      bg: 'bg-error/10',
      icon: AlertTriangle,
      label: 'Critical'
    },
    warning: {
      color: 'text-secondary',
      border: 'border-l-secondary',
      bg: 'bg-secondary/10',
      icon: Info,
      label: 'Warning'
    },
    suggestion: {
      color: 'text-tertiary',
      border: 'border-l-tertiary',
      bg: 'bg-tertiary/10',
      icon: Lightbulb,
      label: 'Suggestion'
    }
  };

  const config = configs[type] || configs.warning;
  const Icon = config.icon;

  return (
    <GlassCard 
      className={cn(
        "border-l-4 group hover:bg-surface-bright/40 transition-all duration-400 ease-out-expo",
        config.border
      )}
      hoverable
    >
      <div className="flex justify-between items-start mb-4">
        <div className={cn(
          "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-current/20",
          config.color,
          config.bg
        )}>
          {config.label}
        </div>
        <Icon className={cn("transition-colors duration-400", "text-on-surface-variant group-hover:" + config.color)} size={20} />
      </div>

      <h4 className="font-headline font-bold text-white mb-2">{title}</h4>
      <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
        {description}
      </p>

      <div className="flex items-center gap-2 text-xs font-label text-primary cursor-pointer hover:underline">
        <span>View Suggestion</span>
        <ArrowRight size={14} strokeWidth={3} />
      </div>
    </GlassCard>
  );
};

export default IssueCard;
