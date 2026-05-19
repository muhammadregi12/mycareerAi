import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, Trophy, Share2, RefreshCw, MessageSquare, Briefcase, Star, MessageCircle } from 'lucide-react';
import { PageWrapper } from '@/src/components/layout/PageWrapper';
import { ScoreRing } from '@/src/components/ui/ScoreRing';
import { ScoreCard } from '@/src/components/ui/ScoreCard';

export default function InterviewResultPage() {
  const location = useLocation();
  const { answers, setup } = location.state || { answers: [], setup: {} };

  const calculateFinalScore = () => {
    if (answers.length === 0) return 0;
    const totals = answers.reduce((acc, curr) => {
      acc.comms += curr.evaluation.scores.communication;
      acc.conf += curr.evaluation.scores.confidence;
      acc.tech += curr.evaluation.scores.technical;
      acc.clarity += curr.evaluation.scores.clarity;
      acc.visual += curr.evaluation.scores.visual || 0;
      return acc;
    }, { comms: 0, conf: 0, tech: 0, clarity: 0, visual: 0 });

    const avg = (totals.comms + totals.conf + totals.tech + totals.clarity + totals.visual) / (5 * answers.length);
    return Math.round(avg);
  };

  const finalScore = calculateFinalScore();

  return (
    <PageWrapper className="max-w-5xl">
       <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-16">
          <div className="bg-surface-card p-10 rounded-[3rem] border border-white/5 flex flex-col items-center shadow-2xl relative">
             <div className="absolute -top-4 -right-4 w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center shadow-lg border-4 border-surface shadow-amber-500/40">
                <Trophy size={20} className="text-white" />
             </div>
             <ScoreRing score={finalScore} size={180} strokeWidth={16} />
             <div className="mt-6 text-center">
                <span className="block text-white font-bold text-xl">Hasil Interview</span>
                <span className="text-[10px] text-white/30 uppercase tracking-widest">{setup.position} • {setup.level}</span>
             </div>
          </div>

          <div className="flex-1">
             <div className="flex items-center gap-2 text-indigo-400 font-bold uppercase tracking-widest text-xs mb-4">
                <CheckCircle2 size={16} /> Analisis Jawaban Selesai
             </div>
             <h1 className="text-5xl font-display font-bold mb-6">Kamu Menjawab {answers.length} Pertanyaan.</h1>
             <p className="text-white/50 text-lg leading-relaxed mb-8">
               Berdasarkan evaluasi AI, kamu memiliki kemampuan komunikasi yang kuat namun masih perlu meningkatkan struktur jawaban teknik menggunakan metode STAR.
             </p>
             <div className="flex gap-4">
                <Link to="/interview-setup" className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 transition-all">
                  <RefreshCw size={18} /> Coba Lagi
                </Link>
                <button className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-xl font-bold flex items-center gap-2 transition-all">
                  <Share2 size={18} /> Bagikan Hasil
                </button>
             </div>
          </div>
       </div>

       <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-16">
          <ScoreCard label="Lancar" category="Communication" score={Math.round(answers.reduce((s, a) => s + a.evaluation.scores.communication, 0) / answers.length)} />
          <ScoreCard label="PD" category="Confidence" score={Math.round(answers.reduce((s, a) => s + a.evaluation.scores.confidence, 0) / answers.length)} />
          <ScoreCard label="Logis" category="Technical" score={Math.round(answers.reduce((s, a) => s + a.evaluation.scores.technical, 0) / answers.length)} />
          <ScoreCard label="Jelas" category="Clarity" score={Math.round(answers.reduce((s, a) => s + a.evaluation.scores.clarity, 0) / answers.length)} />
          <ScoreCard label="Visual" category="Body Language" score={Math.round(answers.reduce((s, a) => s + (a.evaluation.scores.visual || 0), 0) / answers.length)} />
       </div>

       <div className="space-y-6 mb-20">
          <h3 className="text-2xl font-display font-bold">Detail Sesi Percakapan</h3>
          {answers.map((item, i) => (
             <motion.div 
                key={i} 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-surface-card rounded-3xl border border-white/5 overflow-hidden"
             >
                <div className="p-6 border-b border-white/5 bg-white/2">
                   <div className="flex items-center gap-3 mb-2 text-indigo-400 text-xs font-bold uppercase tracking-widest">
                      <MessageCircle size={14} /> Pertanyaan {i + 1}
                   </div>
                   <p className="font-medium text-white italic">"{item.question}"</p>
                </div>
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div>
                      <div className="flex items-center gap-2 text-white/30 text-[10px] font-bold uppercase tracking-widest mb-3">
                         <MessageSquare size={12} /> Jawaban Kamu
                      </div>
                      <p className="text-sm text-white/60 leading-relaxed mb-4">"{item.answer}"</p>
                      <div className="flex flex-wrap gap-2">
                         <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${item.evaluation.scores.technical > 70 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
                           Score: {item.evaluation.scores.technical}
                         </span>
                      </div>
                   </div>
                   <div className="bg-white/2 p-4 rounded-2xl border border-white/5">
                      <div className="text-[10px] font-bold uppercase tracking-widest text-indigo-400 mb-2">AI Feedback</div>
                      <p className="text-xs text-white/50 leading-relaxed mb-4">{item.evaluation.feedback}</p>
                      <div className="grid grid-cols-2 gap-4">
                         <div>
                            <div className="text-[8px] uppercase font-bold text-emerald-400 mb-1">Kekuatan</div>
                            {item.evaluation.strengths.map((s, idx) => (
                              <div key={idx} className="text-[10px] text-white/40">• {s}</div>
                            ))}
                         </div>
                         <div>
                            <div className="text-[8px] uppercase font-bold text-rose-400 mb-1">Kelemahan</div>
                            {item.evaluation.weaknesses.map((w, idx) => (
                              <div key={idx} className="text-[10px] text-white/40">• {w}</div>
                            ))}
                         </div>
                      </div>
                   </div>
                </div>
             </motion.div>
          ))}
       </div>

       {/* Roadmap */}
       <div className="bg-indigo-600 p-10 rounded-[3rem] shadow-2xl shadow-indigo-600/30">
          <div className="flex flex-col md:flex-row items-center gap-10">
             <div className="bg-white p-6 rounded-3xl">
                <Briefcase size={60} className="text-indigo-600" />
             </div>
             <div className="flex-1 text-center md:text-left">
                <h3 className="text-3xl font-display font-bold text-white mb-4">Mulai Karir Impianmu Sekarang</h3>
                <p className="text-indigo-100 mb-8 max-w-xl">
                  Hasil latihanmu menunjukkan potensi yang besar. Terus berlatih untuk mengasah kepercayaan diri dan ketajaman jawabanmu.
                </p>
                <Link to="/" className="inline-flex bg-white text-indigo-600 px-8 py-4 rounded-xl font-bold items-center gap-2 hover:bg-white/90 transition-all">
                  Kembali ke Dashboard
                </Link>
             </div>
          </div>
       </div>
    </PageWrapper>
  );
}
