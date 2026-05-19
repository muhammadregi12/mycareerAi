import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface ScoreCardProps {
  score: number;
  label: string;
  category: string;
  showBar?: boolean;
}

export function ScoreCard({ score, label, category, showBar = true }: ScoreCardProps) {
  const getColor = (s: number) => {
    if (s >= 80) return 'bg-emerald-500';
    if (s >= 60) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  const getTextColor = (s: number) => {
    if (s >= 80) return 'text-emerald-400';
    if (s >= 60) return 'text-amber-400';
    return 'text-rose-400';
  };

  return (
    <div className="p-6 rounded-3xl bg-indigo-900/10 glass-card border-white/5 hover:bg-indigo-900/20 transition-all group">
      <div className="flex justify-between items-center mb-4">
        <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/30 group-hover:text-white/50 transition-colors">{label}</span>
        <span className={cn("text-2xl font-black font-display", getTextColor(score))}>{score}</span>
      </div>
      {showBar && (
        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden mb-4">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${score}%` }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className={cn("h-full rounded-full shadow-[0_0_15px_rgba(0,0,0,0.5)]", getColor(score))}
          />
        </div>
      )}
      <p className="text-[9px] text-white/20 leading-relaxed font-bold uppercase tracking-widest group-hover:text-white/40 transition-colors">{category}</p>
    </div>
  );
}
