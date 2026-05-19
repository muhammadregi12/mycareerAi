import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface VoiceWaveProps {
  isActive: boolean;
  color?: string;
  barCount?: number;
  className?: string;
}

export function VoiceWave({ isActive, color = "bg-indigo-400", barCount = 12, className }: VoiceWaveProps) {
  return (
    <div className={cn("flex items-end justify-center gap-1 h-8", className)}>
      {Array.from({ length: barCount }).map((_, i) => (
        <motion.div
          key={i}
          className={cn("w-1 rounded-full", color)}
          animate={isActive ? {
            height: [4, Math.random() * 20 + 8, 4],
          } : {
            height: 4
          }}
          transition={isActive ? {
            duration: 0.5 + Math.random() * 0.5,
            repeat: Infinity,
            delay: i * 0.05,
          } : { duration: 0.2 }}
        />
      ))}
    </div>
  );
}
