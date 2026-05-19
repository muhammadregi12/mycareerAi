import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { GraduationCap, ArrowRight, Share2, ClipboardList, TrendingUp } from 'lucide-react';
import { PageWrapper } from '@/src/components/layout/PageWrapper';
import { ScoreRing } from '@/src/components/ui/ScoreRing';
import { ScoreCard } from '@/src/components/ui/ScoreCard';

export default function SidangResultPage() {
  const location = useLocation();
  const { answers, title } = location.state || { answers: [], title: "Dokumen Tanpa Judul" };

  const avgScore = answers.length > 0 
    ? Math.round(answers.reduce((s, a) => s + (a.evaluation.scores.mastery + a.evaluation.scores.logic + a.evaluation.scores.clarity + (a.evaluation.scores.posture || 0)) / 4, 0) / answers.length) 
    : 0;

  return (
    <PageWrapper className="max-w-4xl">
       <div className="bg-surface-card rounded-[3rem] border border-white/5 p-12 flex flex-col md:flex-row items-center gap-12 mb-12 shadow-2xl overflow-hidden relative">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl" />
          <div className="relative">
             <ScoreRing score={avgScore} size={200} strokeWidth={18} />
          </div>
          <div className="flex-1 text-center md:text-left">
             <div className="flex items-center gap-2 justify-center md:justify-start mb-4">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                   <GraduationCap size={16} className="text-white" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Hasil Simulasi Sidang</span>
             </div>
             <h1 className="text-3xl font-display font-bold mb-4 leading-tight">{title}</h1>
             <p className="text-white/40 text-sm mb-8">
               Simulasi telah selesai. AI menilai tingkat penguasaan materi Anda berdasarkan jawaban yang diberikan terhadap isi dokumen.
             </p>
             <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Link to="/sidang-setup" className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-bold transition-all">Selesaikan Sidang Lagi</Link>
                <button className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-6 py-3 rounded-xl font-bold"><Share2 size={18} /></button>
             </div>
          </div>
       </div>

       <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <ScoreCard label="Penguasaan" category="Mastery" score={Math.round(answers.reduce((s, a) => s + a.evaluation.scores.mastery, 0) / answers.length)} />
          <ScoreCard label="Logika" category="Academic Logic" score={Math.round(answers.reduce((s, a) => s + a.evaluation.scores.logic, 0) / answers.length)} />
          <ScoreCard label="Kejelasan" category="Clarity" score={Math.round(answers.reduce((s, a) => s + a.evaluation.scores.clarity, 0) / answers.length)} />
          <ScoreCard label="Postur" category="Body Language" score={Math.round(answers.reduce((s, a) => s + (a.evaluation.scores.posture || 0), 0) / answers.length)} />
       </div>

       <div className="space-y-6 mb-20">
          <h3 className="text-2xl font-display font-bold flex items-center gap-3">
             <ClipboardList className="text-indigo-400" /> Review Tanya Jawab
          </h3>
          {answers.map((ans, i) => (
             <div key={i} className="bg-surface-card p-8 rounded-3xl border border-white/5 space-y-6">
                <div className="space-y-2">
                   <div className="text-[10px] font-bold uppercase text-white/30 tracking-widest">Pertanyaan {i + 1}</div>
                   <p className="font-bold text-white leading-relaxed">"{ans.question}"</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-white/5">
                   <div>
                      <div className="text-[9px] font-bold uppercase text-indigo-400 mb-2">Jawaban Anda</div>
                      <p className="text-xs text-white/50 leading-relaxed italic">"{ans.answer}"</p>
                   </div>
                   <div className="bg-indigo-500/5 p-4 rounded-2xl">
                      <div className="text-[9px] font-bold uppercase text-emerald-400 mb-2">Feedback Penguji</div>
                      <p className="text-xs text-white/70 leading-relaxed font-medium">{ans.evaluation.feedback}</p>
                   </div>
                </div>
             </div>
          ))}
       </div>

       <div className="bg-gradient-to-r from-indigo-900 to-violet-900 p-10 rounded-[3rem] text-center mb-20">
          <TrendingUp className="mx-auto mb-6 text-white/50" size={40} />
          <h3 className="text-2xl font-display font-bold text-white mb-4">Rekomendasi Akademik</h3>
          <p className="text-indigo-200/60 max-w-2xl mx-auto mb-8">
            Berdasarkan simulasi ini, Anda nampaknya sudah siap menghadapi sidang sesungguhnya. Fokuslah pada Bab IV untuk memperdalam argumentasi mengenai hasil temuan Anda.
          </p>
          <button className="bg-white text-indigo-900 px-10 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 mx-auto hover:bg-white/90 transition-all">
             Cetak Resume Sidang
             <ArrowRight />
          </button>
       </div>
    </PageWrapper>
  );
}
