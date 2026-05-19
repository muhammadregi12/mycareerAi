import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrainCircuit, Cpu, ShieldCheck, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';

export function Navbar() {
  const location = useLocation();

  const links = [
    { name: 'Review CV', path: '/cv-review', icon: Cpu },
    { name: 'Interview AI', path: '/interview-setup', icon: ShieldCheck },
    { name: 'Sidang Virtual', path: '/sidang-setup', icon: GraduationCap },
  ];

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-8 py-6"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-3xl px-8 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center group-hover:rotate-6 transition-transform shadow-[0_0_20px_rgba(79,70,229,0.4)]">
            <BrainCircuit className="w-6 h-6 text-white" />
          </div>
          <span className="font-display font-black text-xl tracking-tighter uppercase italic">
            MYCareer<span className="text-indigo-400">Mind</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-2">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center gap-3 group overflow-hidden ${
                  isActive ? 'text-white' : 'text-white/40 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-bg"
                    className="absolute inset-0 bg-white/10 rounded-xl"
                    transition={{ type: "spring", bounce: 0.1, duration: 0.8 }}
                  />
                )}
                <Icon size={14} className={`relative z-10 ${isActive ? 'text-indigo-400' : 'group-hover:text-indigo-400'} transition-colors`} />
                <span className="relative z-10">{link.name}</span>
              </Link>
            );
          })}
        </div>

        <Link 
          to="/cv-review" 
          className="bg-white text-indigo-900 border border-white hover:bg-white/90 text-[10px] uppercase font-black tracking-widest px-6 py-2.5 rounded-xl transition-all shadow-xl active:scale-95"
        >
          Initialize
        </Link>
      </div>
    </motion.nav>
  );
}
