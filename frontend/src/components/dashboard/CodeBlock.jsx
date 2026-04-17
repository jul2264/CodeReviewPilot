import React from 'react';
import { cn } from '../../utils/cn';

const CodeBlock = ({ code, fileName = 'auth_provider.py', highlightedLines = [] }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-headline text-xl font-bold flex items-center gap-2">
          <span className="text-primary">&lt;/&gt;</span>
          Your Code
        </h2>
        <span className="font-label text-xs text-on-surface-variant uppercase tracking-widest bg-surface-container-high px-3 py-1 rounded-md">
          {fileName}
        </span>
      </div>

      <div className="bg-surface-container-lowest rounded-lg border border-outline-variant/15 overflow-hidden shadow-2xl">
        {/* Mac-style titlebar dots */}
        <div className="flex items-center gap-2 px-4 py-3 bg-surface-container-high/50 border-b border-outline-variant/15">
          <div className="w-3 h-3 rounded-full bg-error/40 shadow-inner"></div>
          <div className="w-3 h-3 rounded-full bg-tertiary/40 shadow-inner"></div>
          <div className="w-3 h-3 rounded-full bg-primary/40 shadow-inner"></div>
        </div>

        <div className="p-6 overflow-x-auto bg-[#000000]/60 backdrop-blur-sm">
          <pre className="code-font text-sm leading-relaxed text-on-surface/90">
            {code.split('\n').map((line, i) => {
              const isHighlighted = highlightedLines.includes(i + 1);
              return (
                <div 
                  key={i} 
                  className={cn(
                    "flex px-4 -mx-6",
                    isHighlighted && "bg-error/10 border-l-2 border-error"
                  )}
                >
                  <span className="w-12 text-on-surface-variant/40 select-none text-right pr-6">{i + 1}</span>
                  <span>{line}</span>
                </div>
              );
            })}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default CodeBlock;
