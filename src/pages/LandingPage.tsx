import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, ShieldCheck, GraduationCap, Star } from 'lucide-react';
import { PageWrapper } from '@/src/components/layout/PageWrapper';

export default function LandingPage() {
  return (
    <PageWrapper className="flex flex-col items-center overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-600/10 blur-[120px] rounded-full -z-10" />

      {/* Hero Section */}
      <section className="py-24 text-center max-w-5xl relative px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ 
            duration: 0.8,
            ease: [0, 0.71, 0.2, 1.01],
            scale: {
              type: "spring",
              damping: 12,
              stiffness: 100,
              restDelta: 0.001
            }
          }}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-white/10 px-6 py-2 rounded-full mb-10 shadow-2xl backdrop-blur-md group cursor-default"
        >
          <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
          <span className="text-[10px] font-extrabold text-white/70 uppercase tracking-[0.2em] group-hover:text-white transition-colors">The Future of Career Prep</span>
        </motion.div>
        
        <motion.h1 
          className="text-6xl md:text-9xl font-display font-extrabold leading-[0.85] tracking-tighter mb-10 select-none"
          initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          Elevate Your <br />
          <motion.span 
            className="text-gradient inline-block"
            animate={{ 
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            style={{ backgroundSize: '200% auto' }}
          >
            Career Path.
          </motion.span>
        </motion.h1>
        
        <motion.p 
          className="text-lg md:text-xl text-white/50 mb-14 max-w-2xl mx-auto leading-relaxed font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          Sempurnakan CV kamu, asah kemampuan komunikasi dalam interview, dan hadapi sidang akademik dengan percaya diri bersama mentor AI tercanggih.
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row gap-6 justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <Link to="/cv-review" className="bg-indigo-600 hover:bg-indigo-500 text-white px-10 py-5 rounded-[2rem] font-bold flex items-center justify-center gap-3 group transition-all shadow-2xl shadow-indigo-600/30 hover:scale-105 active:scale-95 text-lg">
            Review CV Saya
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link to="/interview-setup" className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-10 py-5 rounded-[2rem] font-bold flex items-center justify-center gap-3 transition-all backdrop-blur-xl text-lg hover:scale-105 active:scale-95">
            Latihan Interview
          </Link>
        </motion.div>
      </section>


      {/* Features Grid */}
      <motion.section 
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
          }
        }}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="py-32 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-7xl"
      >
        {[
          {
            title: 'CV Analyzer',
            desc: 'Analisis skor ATS secara presisi. Identifikasi celah keyword dan dapatkan rekomendasi perbaikan instan.',
            icon: Cpu,
            color: 'text-indigo-400',
            bg: 'bg-indigo-500/10',
            badge: 'Intelligence'
          },
          {
            title: 'AI Interview',
            desc: 'Simulasi interview real-time dengan feedback ekspresi wajah, nada suara, dan kualitas jawaban.',
            icon: ShieldCheck,
            color: 'text-emerald-400',
            bg: 'bg-emerald-500/10',
            badge: 'Reality'
          },
          {
            title: 'AI Sidang',
            desc: 'Pertahankan karya ilmiahmu di depan penguji AI yang dilatih dengan ribuan skenario akademik.',
            icon: GraduationCap,
            color: 'text-amber-400',
            bg: 'bg-amber-500/10',
            badge: 'Academic'
          }
        ].map((feature) => (
          <motion.div
            key={feature.title}
            variants={{
              hidden: { opacity: 0, y: 30, scale: 0.95 },
              show: { opacity: 1, y: 0, scale: 1 }
            }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ 
              y: -10,
              backgroundColor: 'rgba(79, 70, 229, 0.08)',
              transition: { duration: 0.3 }
            }}
            className="p-10 rounded-[3rem] bg-indigo-900/5 glass-card hover:bg-indigo-900/10 transition-all group relative border-white/[0.03] overflow-hidden"
          >
            {/* Animated background glow on hover */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
              initial={false}
            />
            <div className={`w-16 h-16 ${feature.bg} ${feature.color} rounded-3xl flex items-center justify-center mb-8 group-hover:rotate-6 transition-all duration-500 shadow-xl`}>
              <feature.icon className="w-9 h-9" />
            </div>
            <div className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/40 mb-5">
              {feature.badge}
            </div>
            <h3 className="text-3xl font-display font-bold mb-5 tracking-tight">{feature.title}</h3>
            <p className="text-white/40 text-sm leading-relaxed mb-8 font-light">{feature.desc}</p>
            <div className="absolute bottom-10 right-10 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-500">
               <ArrowRight className={feature.color} />
            </div>
          </motion.div>
        ))}
      </motion.section>

      {/* Stats Section */}
      <section className="w-full py-16 md:py-24 mb-10 md:mb-20 relative overflow-hidden rounded-[2.5rem] md:rounded-[4rem] bg-indigo-600/5 border border-white/5 p-4 md:p-12 text-center">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-2 md:gap-12 relative z-10 w-full">
          {[
            { label: 'CV Analyzed', val: '24,000+' },
            { label: 'Interview Sessions', val: '80,000+' },
            { label: 'User Hired', val: '15,000+' },
            { label: 'AI Accuracy', val: '99.2%' },
          ].map((stat, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group px-1 md:px-2"
            >
              <div className="text-xl sm:text-3xl md:text-5xl lg:text-5xl xl:text-6xl font-display font-black text-white mb-2 md:mb-3 group-hover:text-indigo-400 transition-colors tracking-tighter">
                {stat.val}
              </div>
              <div className="text-[7px] sm:text-[9px] md:text-[10px] uppercase font-bold tracking-[0.1em] sm:tracking-[0.2em] md:tracking-[0.3em] text-white/30 truncate md:whitespace-normal">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </PageWrapper>
  );
}
