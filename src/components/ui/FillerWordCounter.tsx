import React from 'react';
import { AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FillerWordCounterProps {
  count: number;
}

export function FillerWordCounter({ count }: FillerWordCounterProps) {
  return (
    <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-3 rounded-xl backdrop-blur-md">
      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-rose-500/20 text-rose-400">
        <AlertCircle size={18} />
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-widest text-white/50">Filler Words</div>
        <div className="flex items-baseline gap-2">
          <AnimatePresence mode="popLayout">
            <motion.span
              key={count}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="text-2xl font-bold font-mono"
            >
              {count}
            </motion.span>
          </AnimatePresence>
          <span className="text-white/30 text-xs">terdeteksi</span>
        </div>
      </div>
      {count > 5 && (
        <div className="ml-auto text-[10px] bg-rose-500/20 text-rose-400 px-2 py-1 rounded font-bold uppercase animate-pulse">
          Kurangi Jeda "Um/Eh"
        </div>
      )}
    </div>
  );
}
