import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, XCircle, Info, Briefcase, ArrowRight, Download, BrainCircuit, Search, TrendingUp } from 'lucide-react';
import { PageWrapper } from '@/src/components/layout/PageWrapper';
import { useSessionStore } from '@/src/store/sessionStore';
import { ScoreRing } from '@/src/components/ui/ScoreRing';
import { ScoreCard } from '@/src/components/ui/ScoreCard';

export default function CVResultPage() {
  const navigate = useNavigate();
  const result = useSessionStore(state => state.cvAnalysisResult);
  const targetPosition = useSessionStore(state => state.targetPosition);

  if (!result) {
    return (
      <PageWrapper className="flex flex-col items-center justify-center py-40">
        <Info className="w-16 h-16 text-white/20 mb-4" />
        <h2 className="text-2xl font-bold mb-4">Data Hasil Analisis Kosong</h2>
        <Link to="/cv-review" className="text-indigo-400 hover:underline">Silakan unggah CV terlebih dahulu</Link>
      </PageWrapper>
    );
  }

  const getVerdictColor = (v: string) => {
    switch(v) {
      case 'EXCELLENT': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'GOOD': return 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20';
      case 'NEEDS_IMPROVEMENT': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      default: return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
    }
  };

  return (
    <PageWrapper className="max-w-6xl">
        {/* Dashboard Header */}
       <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-12 mb-12 relative overflow-hidden flex flex-col md:flex-row items-center gap-8 md:gap-12 shadow-[0_0_50px_rgba(0,0,0,0.3)]"
       >
          <div className="absolute top-0 left-0 w-full h-full bg-indigo-500/[0.02] -z-10" />
          <motion.div 
            className="relative"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
             <ScoreRing score={result.overallScore} size={180} strokeWidth={16} className="md:w-[220px] md:h-[220px]" />
             {/* Decorative glow */}
             <div className="absolute inset-0 bg-indigo-500/20 blur-[60px] rounded-full -z-10 animate-pulse" />
          </motion.div>
          <div className="flex-1 text-center md:text-left">
             <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="inline-flex items-center gap-3 mb-6"
             >
                <div className={`px-4 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-[0.2em] shadow-lg ${getVerdictColor(result.verdict)}`}>
                  {result.verdict.replace('_', ' ')}
                </div>
                <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Position: {targetPosition}</span>
             </motion.div>
             <h1 className="text-4xl md:text-6xl font-display font-black mb-6 tracking-tighter">Profile <span className="text-gradient">Analyzed.</span></h1>
             <p className="text-xl text-white/40 mb-10 font-light leading-relaxed max-w-2xl">{result.summary}</p>
             
             <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-2xl font-black transition-all flex items-center gap-2 uppercase tracking-widest text-xs shadow-2xl shadow-indigo-600/30 active:scale-95 group">
                  <Download size={18} className="group-hover:-translate-y-1 transition-transform" /> Download Full Report
                </button>
                <Link to="/interview-setup" className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-2xl font-black transition-all flex items-center gap-2 uppercase tracking-widest text-xs backdrop-blur-xl group">
                  Start Mentoring <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
             </div>
          </div>
       </motion.div>

       {/* Score Categories */}
       <motion.div 
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.1 }
            }
          }}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-12"
       >
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
            <ScoreCard label="Standard" category="ATS COMPATIBILITY" score={result.categories.atsCompatibility.score} />
          </motion.div>
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
            <ScoreCard label="Writing" category="GRAMMAR & LOGIC" score={result.categories.grammarWriting.score} />
          </motion.div>
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
            <ScoreCard label="Match" category="SKILL RELEVANCE" score={result.categories.skillRelevance.score} />
          </motion.div>
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
            <ScoreCard label="Quality" category="EXP DURATION" score={result.categories.experienceQuality.score} />
          </motion.div>
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
            <ScoreCard label="Layout" category="DESIGN HIERARCHY" score={result.categories.designStructure.score} />
          </motion.div>
       </motion.div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          <div className="lg:col-span-2 space-y-8">
             {/* Keyword Gap */}
             <div className="glass-card p-6 md:p-10 rounded-[2.5rem] md:rounded-[3rem] border-white/5 shadow-xl transition-all hover:shadow-indigo-500/5 group">
                <div className="flex items-center justify-between mb-8">
                   <h3 className="text-2xl font-bold font-display flex items-center gap-3 tracking-tight">
                     <Search size={22} className="text-indigo-400 group-hover:rotate-12 transition-transform" /> Keyword Gap Analysis
                   </h3>
                   <span className="text-[10px] bg-rose-500/10 text-rose-400 px-3 py-1 rounded-full uppercase font-black tracking-widest">Action Required</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                   {result.keywordGap.length > 0 ? result.keywordGap.map(keyword => (
                     <motion.span 
                        key={keyword} 
                        whileHover={{ scale: 1.1, y: -2 }}
                        className="cursor-default bg-rose-500/5 text-rose-400 border border-white/5 hover:border-rose-500/30 px-4 py-2 rounded-xl text-xs font-bold transition-all"
                     >
                       {keyword}
                     </motion.span>
                   )) : <span className="text-emerald-400 font-bold bg-emerald-500/10 px-4 py-2 rounded-xl border border-emerald-500/20">All critical keywords detected! ✨</span>}
                </div>
                <div className="mt-8 p-6 bg-white/2 rounded-2xl border border-white/5">
                   <p className="text-sm text-white/40 italic leading-relaxed font-light">
                     <strong className="text-white/60 not-italic font-bold">Pro-tip:</strong> Integrate these terms naturally within your "Experience" or "Professional Summary" sections. AI recruiters prioritize context over list-style tagging.
                   </p>
                </div>
             </div>

             {/* Strengths and Weaknesses */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="glass-card p-6 md:p-10 rounded-[2.5rem] md:rounded-[3rem] border-white/5 shadow-lg">
                   <h3 className="text-xl font-black font-display uppercase tracking-tighter flex items-center gap-3 mb-8">
                     <CheckCircle2 className="text-emerald-400 shrink-0" size={24} /> <span className="text-emerald-400/80">Competitive Edge</span>
                   </h3>
                   <ul className="space-y-4">
                      {result.strengths.map((s, i) => (
                        <motion.li 
                           key={i} 
                           initial={{ opacity: 0, x: -10 }}
                           whileInView={{ opacity: 1, x: 0 }}
                           transition={{ delay: i * 0.1 }}
                           whileHover={{ x: 5 }}
                           className="flex gap-4 text-sm text-white/60 bg-white/2 p-4 md:p-5 rounded-2xl border border-white/5 group hover:bg-emerald-500/5 transition-all cursor-default"
                        >
                          <span className="text-emerald-500 font-black text-lg leading-none mt-1 opacity-50 group-hover:opacity-100 transition-opacity">✓</span> 
                          <span className="font-medium">{s}</span>
                        </motion.li>
                      ))}
                   </ul>
                </div>
                <div className="glass-card p-6 md:p-10 rounded-[2.5rem] md:rounded-[3rem] border-white/5 shadow-lg">
                   <h3 className="text-xl font-black font-display uppercase tracking-tighter flex items-center gap-3 mb-8">
                     <XCircle className="text-rose-400 shrink-0" size={24} /> <span className="text-rose-400/80">Growth Areas</span>
                   </h3>
                   <ul className="space-y-4">
                      {result.weaknesses.map((w, i) => (
                        <motion.li 
                           key={i} 
                           initial={{ opacity: 0, x: -10 }}
                           whileInView={{ opacity: 1, x: 0 }}
                           transition={{ delay: i * 0.1 }}
                           whileHover={{ x: 5 }}
                           className="flex gap-4 text-sm text-white/60 bg-white/2 p-4 md:p-5 rounded-2xl border border-white/5 group hover:bg-rose-500/5 transition-all cursor-default"
                        >
                          <span className="text-rose-500 font-black text-lg leading-none mt-1 opacity-50 group-hover:opacity-100 transition-opacity">!</span> 
                          <span className="font-medium">{w}</span>
                        </motion.li>
                      ))}
                   </ul>
                </div>
             </div>
          </div>

          <div className="space-y-8">
             {/* Salary Estimate */}
             <div className="bg-gradient-to-br from-indigo-900/60 to-violet-900/60 p-10 rounded-[3.5rem] border border-white/10 shadow-2xl relative overflow-hidden group">
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 blur-3xl rounded-full transition-transform group-hover:scale-150 duration-700" />
                <div className="relative z-10 flex flex-col h-full">
                   <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-full w-fit mb-6">
                      <Briefcase size={16} className="text-indigo-400" />
                      <span className="text-[10px] uppercase font-black tracking-[0.2em] text-indigo-400">Market Value</span>
                   </div>
                   <div className="text-sm text-white/40 mb-3 font-medium uppercase tracking-widest">Monthly Bracket</div>
                   <div className="text-4xl font-display font-black text-white mb-6 tracking-tighter">
                      Rp {result.salaryEstimate.min} – {result.salaryEstimate.max}
                   </div>
                   <p className="text-sm text-white/30 leading-relaxed font-light italic mt-auto">Calculated based on detected skill rarity and current benchmarks for <span className="text-white/60 not-italic font-bold">{targetPosition}</span> roles across SE Asia.</p>
                </div>
             </div>

             <div className="glass-card p-10 rounded-[3rem] border-white/5 space-y-8">
                <h4 className="text-xl font-display font-bold flex items-center gap-2">
                   <TrendingUp size={24} className="text-indigo-400" /> Benchmarks
                </h4>
                {[
                  { label: 'Technical Depth', val: 78, color: 'bg-emerald-500' },
                  { label: 'Market Rarity', val: 92, color: 'bg-indigo-500' },
                  { label: 'Keyword Density', val: 65, color: 'bg-amber-500' },
                ].map(stat => (
                  <div key={stat.label} className="space-y-3">
                     <div className="flex justify-between text-[10px] uppercase font-black tracking-[0.4em] text-white/20">
                        <span>{stat.label}</span>
                        <span className="text-white/60">{stat.val}%</span>
                     </div>
                     <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                           initial={{ width: 0 }}
                           animate={{ width: `${stat.val}%` }}
                           className={`h-full ${stat.color} opacity-50 shadow-[0_0_10px_rgba(255,255,255,0.1)]`} 
                        />
                     </div>
                  </div>
                ))}
             </div>
          </div>
       </div>

       {/* CTA Section */}
       <div className="bg-indigo-600/10 border border-white/5 p-12 md:p-20 rounded-[4rem] text-center relative overflow-hidden mb-32 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10">
             <div className="w-24 h-24 bg-gradient-to-tr from-indigo-600 to-indigo-400 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-indigo-600/50 transform -rotate-6 hover:rotate-0 transition-transform duration-500">
                <BrainCircuit className="w-12 h-12 text-white" />
             </div>
             <h2 className="text-5xl md:text-7xl font-display font-black mb-8 tracking-tighter">Ready to <span className="text-gradient">Dominate?</span></h2>
             <p className="text-xl text-white/40 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
               Your CV is just the entry ticket. The real game happens in the interview. Let's convert these high scores into a job offer.
             </p>
             <div className="flex flex-col sm:flex-row gap-6 justify-center">
               <Link to="/interview-setup" className="bg-white text-indigo-900 hover:bg-white/90 px-12 py-6 rounded-[2rem] font-black flex items-center justify-center gap-4 transition-all shadow-2xl active:scale-95 text-lg uppercase tracking-widest">
                 Live Practice Session
                 <ArrowRight size={24} />
               </Link>
             </div>
          </div>
       </div>
    </PageWrapper>
  );
}
