import React from 'react';
import { motion } from 'framer-motion';

const ProgressRing = ({ percentage = 0, size = 160, strokeWidth = 12 }) => {
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
      >
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth - 4}
          fill="transparent"
          className="text-surface-variant"
        />
        {/* Progress stroke */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          strokeLinecap="round"
          className="text-primary drop-shadow-[0_0_10px_rgba(133,173,255,0.6)]"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-headline text-4xl font-black text-white">{percentage}%</span>
        <span className="font-label text-[10px] uppercase tracking-tighter text-on-surface-variant">Quality Score</span>
      </div>
    </div>
  );
};

export default ProgressRing;
