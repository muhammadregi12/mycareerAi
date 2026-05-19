import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { User, ShieldCheck, UserCircle } from 'lucide-react';

interface AIAvatarProps {
  name: string;
  mode: string;
  isSpeaking: boolean;
  gender?: string;
  className?: string;
}

export function AIAvatar({ name, mode, isSpeaking, gender, className }: AIAvatarProps) {
  return (
    <div className={cn("flex flex-col items-center", className)}>
      <div className="relative">
        <AnimatePresence>
          {isSpeaking && (
            <>
              <motion.div
                initial={{ scale: 1, opacity: 0 }}
                animate={{ scale: 1.5, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-0 rounded-full border border-indigo-500/30"
              />
              <motion.div
                initial={{ scale: 1, opacity: 0 }}
                animate={{ scale: 1.8, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
                className="absolute inset-0 rounded-full border border-indigo-500/20"
              />
            </>
          )}
        </AnimatePresence>

        <motion.div 
          animate={isSpeaking ? {
            scale: [1, 1.05, 1],
            rotate: [0, 1, -1, 0]
          } : {
            y: [0, -5, 0]
          }}
          transition={isSpeaking ? {
            duration: 0.4,
            repeat: Infinity,
            ease: "easeInOut"
          } : {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className={cn(
            "w-24 h-24 rounded-full flex items-center justify-center border-2 transition-all duration-500 bg-surface-card relative z-10",
            isSpeaking ? "border-indigo-500 shadow-[0_0_30px_rgba(99,102,241,0.5)]" : "border-white/10"
          )}
        >
           <div className={cn(
             "w-20 h-20 rounded-full flex items-center justify-center overflow-hidden relative",
             gender === 'MALE' ? "bg-gradient-to-br from-blue-600 to-indigo-700" : "bg-gradient-to-br from-pink-600 to-violet-700"
           )}>
             {gender === 'MALE' ? (
               <UserCircle className="w-12 h-12 text-white/50 relative z-10" />
             ) : (
               <User className="w-12 h-12 text-white/50 relative z-10" />
             )}
             {/* Dynamic glow overlay */}
             <motion.div 
               className="absolute inset-0 bg-white opacity-0"
               animate={isSpeaking ? { opacity: [0, 0.2, 0] } : {}}
               transition={{ repeat: Infinity, duration: 0.5 }}
             />
           </div>
        </motion.div>
      </div>
      <div className="mt-4 text-center">
        <h3 className="font-display font-bold text-lg">{name}</h3>
        <div className="flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded-full border border-white/10">
          <ShieldCheck className="w-3 h-3 text-indigo-400" />
          <span className="text-[10px] uppercase font-bold text-white/60">{mode}</span>
        </div>
      </div>
    </div>
  );
}
