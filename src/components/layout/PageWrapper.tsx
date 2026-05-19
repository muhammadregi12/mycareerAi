import React from 'react';
import { motion } from 'motion/react';
import { Navbar } from './Navbar';

interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export function PageWrapper({ children, className }: PageWrapperProps) {
  return (
    <div className="min-h-screen bg-surface selection:bg-indigo-500/30">
      <Navbar />
      <motion.main
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 15, scale: 0.98 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto w-full ${className}`}
      >
        {children}
      </motion.main>
    </div>
  );
}
