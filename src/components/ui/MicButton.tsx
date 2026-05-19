import React from 'react';
import { Mic, MicOff, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface MicButtonProps {
  isRecording: boolean;
  isProcessing?: boolean;
  onClick: () => void;
  disabled?: boolean;
}

export function MicButton({ isRecording, isProcessing, onClick, disabled }: MicButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || isProcessing}
      className={cn(
        "relative w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 group",
        isRecording ? "bg-rose-500 shadow-[0_0_30px_rgba(244,63,94,0.5)]" : "bg-indigo-600 hover:bg-indigo-500 shadow-xl",
        isProcessing && "bg-white/10 cursor-not-allowed",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      {isRecording && (
        <motion.div
          layoutId="pulse"
          className="absolute inset-0 rounded-full bg-rose-500/20"
          animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeOut" }}
        />
      )}
      
      {isProcessing ? (
        <Loader2 className="w-8 h-8 text-white animate-spin" />
      ) : isRecording ? (
        <MicOff className="w-8 h-8 text-white relative z-10" />
      ) : (
        <Mic className="w-8 h-8 text-white relative z-10 group-hover:scale-110 transition-transform" />
      )}
    </button>
  );
}
