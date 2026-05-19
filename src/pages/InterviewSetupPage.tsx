import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck, User, Globe, MessageSquare, ArrowRight, Briefcase } from 'lucide-react';
import { PageWrapper } from '@/src/components/layout/PageWrapper';
import { useSessionStore } from '@/src/store/sessionStore';

export default function InterviewSetupPage() {
  const navigate = useNavigate();
  const session = useSessionStore();
  
  const [setup, setSetup] = useState({
    position: session.targetPosition || '',
    level: 'FRESH_GRADUATE',
    language: 'Indonesia',
    interviewerGender: 'FEMALE',
    interviewerMode: 'FRIENDLY_HR',
    totalQuestions: 5
  });

  const isFormValid = setup.position.trim() !== '' && setup.level && setup.language && setup.interviewerGender && setup.interviewerMode;

  const handleStart = () => {
    if (!isFormValid) return;
    navigate('/interview-session', { state: { setup } });
  };

  return (
    <PageWrapper className="max-w-3xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-display font-bold mb-4">Setup Interview AI</h1>
        <p className="text-white/50">Sesuaikan persona AI Interviewer untuk simulasi yang lebih realistis.</p>
      </div>

      <div className="glass-card p-10 rounded-[3rem] border-white/5 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-600/10 blur-3xl rounded-full translate-x-20 -translate-y-20" />
        
        {/* Position & Level */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
           <div className="space-y-4">
              <label className="text-[10px] uppercase font-extrabold tracking-[0.3em] text-white/30 ml-1 flex items-center gap-2">
                <Briefcase size={14} className="text-indigo-500" /> Targeted Position
              </label>
              <input
                type="text"
                value={setup.position}
                onChange={(e) => setSetup({...setup, position: e.target.value})}
                placeholder="e.g. Product Manager"
                className="w-full bg-white/2 border border-white/10 rounded-2xl px-6 py-4 focus:border-indigo-500 bg-white/2 focus:bg-white/5 transition-all outline-none font-bold text-lg"
              />
           </div>
           <div className="space-y-4">
              <label className="text-[10px] uppercase font-extrabold tracking-[0.3em] text-white/30 ml-1">Experience Level</label>
              <div className="relative group">
                <select 
                  value={setup.level}
                  onChange={(e) => setSetup({...setup, level: e.target.value})}
                  className="w-full bg-white/2 border border-white/10 rounded-2xl px-6 py-4 focus:border-indigo-500 transition-all outline-none appearance-none font-bold text-lg cursor-pointer text-white [&>option]:bg-surface [&>option]:text-white"
                >
                  <option value="FRESH_GRADUATE">Fresh Graduate</option>
                  <option value="JUNIOR">Junior (1-2 Years)</option>
                  <option value="MID">Middle (3-5 Years)</option>
                  <option value="SENIOR">Senior (5+ Years)</option>
                </select>
                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none opacity-40 group-hover:opacity-100 transition-opacity">
                  <ArrowRight size={18} className="rotate-90 text-indigo-400" />
                </div>
                <div className="absolute inset-0 rounded-2xl border border-indigo-500/0 group-focus-within:border-indigo-500/50 pointer-events-none transition-all" />
              </div>
           </div>
        </div>

        {/* AI Persona Gender Selection */}
        <div className="space-y-4 mb-10">
          <label className="text-[10px] uppercase font-extrabold tracking-[0.3em] text-white/30 ml-1 flex items-center gap-2">
            <User size={14} className="text-pink-500" /> AI Interviewer Persona
          </label>
          <div className="grid grid-cols-2 gap-4">
            {[
              { id: 'MALE', label: 'Male AI', sub: 'Jarvis Style' },
              { id: 'FEMALE', label: 'Female AI', sub: 'Siri/Alexa Style' }
            ].map(gender => (
              <button
                key={gender.id}
                onClick={() => setSetup({...setup, interviewerGender: gender.id})}
                className={`p-6 rounded-2xl border transition-all flex items-center gap-4 ${
                  setup.interviewerGender === gender.id 
                  ? 'bg-indigo-600/20 border-indigo-500' 
                  : 'bg-white/2 border-white/10 opacity-40 hover:opacity-100'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${setup.interviewerGender === gender.id ? 'bg-indigo-600' : 'bg-white/5'}`}>
                  <User size={24} />
                </div>
                <div className="text-left">
                  <div className="font-bold">{gender.label}</div>
                  <div className="text-[10px] uppercase tracking-wider text-white/40">{gender.sub}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Persona & Language */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
           <div className="space-y-4">
              <label className="text-[10px] uppercase font-extrabold tracking-[0.3em] text-white/30 ml-1 flex items-center gap-2">
                <ShieldCheck size={14} className="text-emerald-500" /> Interviewer Mode
              </label>
              <div className="grid grid-cols-2 gap-3">
                 {[
                   { id: 'FRIENDLY_HR', label: 'Friendly' },
                   { id: 'FORMAL_HR', label: 'Formal' },
                   { id: 'CRITICAL_HR', label: 'Critical' },
                   { id: 'KILLER_HR', label: 'Killer' }
                 ].map(mode => (
                   <button
                     key={mode.id}
                     onClick={() => setSetup({...setup, interviewerMode: mode.id})}
                     className={`px-4 py-3 text-[10px] rounded-xl border transition-all font-black uppercase tracking-widest ${
                       setup.interviewerMode === mode.id 
                       ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg' 
                       : 'bg-white/2 border-white/10 text-white/30 hover:border-white/20 hover:bg-white/5'
                     }`}
                   >
                     {mode.label}
                   </button>
                 ))}
              </div>
           </div>
           <div className="space-y-4">
              <label className="text-[10px] uppercase font-extrabold tracking-[0.3em] text-white/30 ml-1 flex items-center gap-2">
                <Globe size={14} className="text-violet-500" /> Conversation Language
              </label>
              <div className="grid grid-cols-3 gap-3">
                 {['Indonesia', 'English', 'Mixed'].map(lang => (
                   <button
                     key={lang}
                     onClick={() => setSetup({...setup, language: lang})}
                     className={`px-4 py-3 text-[10px] rounded-xl border transition-all font-black uppercase tracking-widest ${
                       setup.language === lang 
                       ? 'bg-violet-600 border-violet-500 text-white shadow-lg' 
                       : 'bg-white/2 border-white/10 text-white/30 hover:border-white/20 hover:bg-white/5'
                     }`}
                   >
                     {lang}
                   </button>
                 ))}
              </div>
           </div>
        </div>

        {/* Duration */}
        <div className="space-y-4 mb-12">
           <label className="text-[10px] uppercase font-extrabold tracking-[0.3em] text-white/30 ml-1 flex items-center gap-2">
             <MessageSquare size={14} className="text-amber-500" /> Session Intensity
           </label>
           <div className="flex gap-4">
              {[5, 8, 10].map(q => (
                 <button
                   key={q}
                   onClick={() => setSetup({...setup, totalQuestions: q})}
                   className={`flex-1 py-5 rounded-2xl border transition-all flex flex-col items-center justify-center gap-1 ${
                     setup.totalQuestions === q 
                     ? 'bg-white/5 border-indigo-500 text-white shadow-[0_0_30px_rgba(99,102,241,0.1)]' 
                     : 'bg-white/2 border-white/10 text-white/20 hover:bg-white/5'
                   }`}
                 >
                    <span className="text-3xl font-display font-black">{q}</span>
                    <span className="text-[8px] uppercase tracking-[0.2em] font-extrabold">Questions</span>
                 </button>
              ))}
           </div>
        </div>

        <button
          onClick={handleStart}
          disabled={!isFormValid}
          className={`w-full py-6 rounded-[2.5rem] font-black flex items-center justify-center gap-4 transition-all shadow-2xl active:scale-[0.98] text-xl uppercase tracking-widest ${
            isFormValid 
            ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/40' 
            : 'bg-white/5 text-white/20 cursor-not-allowed border border-white/5'
          }`}
        >
          Initialize Live Interview
          <ArrowRight size={24} />
        </button>
      </div>

      {session.cvAnalysisResult && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center gap-4"
        >
           <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">
              <User size={20} />
           </div>
           <p className="text-xs text-white/60">
             <strong className="text-indigo-400">CV Terdeteksi.</strong> Sesi interview akan dipersonalisasi berdasarkan pengalaman yang terdeteksi di CV kamu.
           </p>
        </motion.div>
      )}
    </PageWrapper>
  );
}

