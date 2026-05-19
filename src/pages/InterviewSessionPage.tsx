import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Power, Info, MessageCircle, FastForward, Loader2 } from 'lucide-react';
import { PageWrapper } from '@/src/components/layout/PageWrapper';
import { AIAvatar } from '@/src/components/ui/AIAvatar';
import { VoiceWave } from '@/src/components/ui/VoiceWave';
import { MicButton } from '@/src/components/ui/MicButton';
import { FillerWordCounter } from '@/src/components/ui/FillerWordCounter';
import { useVoiceRecorder } from '@/src/hooks/useVoiceRecorder';
import { useTextToSpeech } from '@/src/hooks/useTextToSpeech';
import { useSessionStore } from '@/src/store/sessionStore';
import { geminiGenerate } from '@/src/lib/utils';
import { VideoFeed } from '@/src/components/ui/VideoFeed';

export default function InterviewSessionPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const setup = location.state?.setup;
  const cvText = useSessionStore(state => state.cvText);
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<string[]>([]);
  const [answers, setAnswers] = useState<{ question: string; answer: string; evaluation: any }[]>([]);
  const [isAILoading, setIsAILoading] = useState(false);
  const [loadingTime, setLoadingTime] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState("");
  const [isAISpeakingCompleted, setIsAISpeakingCompleted] = useState(false);
  
  const loadingTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isAILoading) {
      setLoadingTime(0);
      loadingTimerRef.current = setInterval(() => {
        setLoadingTime(prev => prev + 1);
      }, 1000);
    } else {
      if (loadingTimerRef.current) clearInterval(loadingTimerRef.current);
      setLoadingTime(0);
    }
    return () => { if (loadingTimerRef.current) clearInterval(loadingTimerRef.current); };
  }, [isAILoading]);
  
  const { isRecording, transcript, startRecording, stopRecording, fillerWordCount } = useVoiceRecorder();
  const { speak, stop: stopSpeech, isSpeaking } = useTextToSpeech();

  // Initial prompt to generate questions or the first question
  useEffect(() => {
    if (!setup) return;
    generateNextQuestion();
  }, [setup]);

  const generateNextQuestion = async () => {
    setIsAILoading(true);
    setIsAISpeakingCompleted(false);
    
    try {
      const history = answers.map(a => `Q: ${a.question}\nA: ${a.answer}`).join('\n\n');
      const prompt = `Identitas: Interviewer ${setup.interviewerGender}. Gaya: ${setup.interviewerMode}.
      Posisi: ${setup.position}. Level: ${setup.level}.
      Tugas: Berikan SATU pertanyaan interview singkat & tajam.
      Bahasa: ${setup.language}.
      Riwayat: ${history}
      Output: HANYA teks pertanyaan.`;

      const { text } = await geminiGenerate([{ text: prompt }]);
      setCurrentQuestion(text);
      speak(text, { gender: setup.interviewerGender });
    } catch (err) {
      console.error(err);
      setCurrentQuestion("Maaf, terjadi kesalahan koneksi. Bisa kita ulangi?");
    } finally {
      setIsAILoading(false);
    }
  };

  const handleFinishRecording = async () => {
    stopRecording();
    setIsAILoading(true);
    
    try {
      const isLastQuestion = answers.length + 1 >= setup.totalQuestions;
      
      const prompt = `Interviewer: ${setup.interviewerGender}. Gaya: ${setup.interviewerMode}.
      Tugas:
      1. Evaluasi jawaban: "${transcript}" untuk tanya: "${currentQuestion}"
      2. Berikan analisis JSON. ${isLastQuestion ? 'Pesan penutup.' : 'Tanya berikutnya.'}
      Bahasa: ${setup.language}
      
      JSON:
      {
        "evaluation": {
          "scores": { "communication": number, "confidence": number, "technical": number, "clarity": number, "visual": number },
          "feedback": "string", "strengths": ["string"], "weaknesses": ["string"]
        },
        "nextText": "string"
      }`;

      const { text: resultText } = await geminiGenerate([{ text: prompt }], { responseMimeType: "application/json" });
      const result = JSON.parse(resultText);

      const newAnswer = { question: currentQuestion, answer: transcript, evaluation: result.evaluation };
      const updatedAnswers = [...answers, newAnswer];
      setAnswers(updatedAnswers);

      if (isLastQuestion) {
        navigate('/interview-result', { state: { answers: updatedAnswers, setup } });
      } else {
        setCurrentQuestionIndex(prev => prev + 1);
        setCurrentQuestion(result.nextText);
        speak(result.nextText, { gender: setup.interviewerGender });
      }
    } catch (err) {
      console.error(err);
      // Fallback if failed
      if (answers.length + 1 >= setup.totalQuestions) {
        navigate('/interview-result', { state: { answers, setup } });
      } else {
        setCurrentQuestionIndex(prev => prev + 1);
        generateNextQuestion();
      }
    } finally {
      setIsAILoading(false);
    }
  };

  const skipQuestion = () => {
    if (currentQuestionIndex + 1 < setup.totalQuestions) {
      setCurrentQuestionIndex(prev => prev + 1);
      generateNextQuestion();
    } else {
      navigate('/interview-result', { state: { answers, setup } });
    }
  };

  return (
    <PageWrapper className="max-w-6xl">
       <div className="flex flex-col lg:flex-row gap-6 md:gap-8 min-h-0 lg:min-h-[600px]">
          {/* Panel AI (Interviewer) */}
          <div className="lg:w-2/5 bg-surface-card rounded-[2.5rem] md:rounded-[3rem] border border-white/5 p-6 md:p-10 flex flex-col items-center justify-center relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
                <motion.div 
                   className="h-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                   initial={{ width: 0 }}
                   animate={{ width: `${(currentQuestionIndex / setup?.totalQuestions) * 100}%` }}
                />
             </div>

             <AIAvatar 
                name={setup?.interviewerGender === 'MALE' ? 'Budi' : 'Sarah'} 
                gender={setup?.interviewerGender}
                mode={setup?.interviewerMode} 
                isSpeaking={isSpeaking} 
                className="mb-8"
             />

             <div className="w-full bg-white/5 border border-white/10 p-6 rounded-2xl mb-8 relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-indigo-600 rounded-full text-[8px] font-bold uppercase tracking-widest">Pertanyaan AI</div>
                   <motion.p 
                    key={currentQuestion}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-lg text-center leading-relaxed font-medium"
                  >
                    {isAILoading ? (
                      <span className="text-white/40 italic flex flex-col items-center gap-2 justify-center">
                        <div className="flex items-center gap-2">
                          <Loader2 className="w-4 h-4 animate-spin text-indigo-400" /> 
                          {loadingTime > 5 ? 'Server sibuk, mencoba kembali...' : 'Menyiapkan...'}
                        </div>
                        {loadingTime > 5 && <span className="text-[10px] not-italic opacity-50">Mohon tunggu sebentar</span>}
                      </span>
                    ) : (
                      <span className="text-white/60">
                        {isSpeaking ? 'Dengarkan pertanyaan...' : 'Giliran Anda menjawab'}
                      </span>
                    )}
                  </motion.p>
             </div>

             <VoiceWave isActive={isSpeaking} className="mb-4" />
             <p className="text-[10px] uppercase font-bold tracking-widest text-white/30">
               {isSpeaking ? 'AI sedang berbicara...' : isAILoading ? 'Menunggu AI...' : 'AI menunggu jawabanmu...'}
             </p>
          </div>

          {/* Panel User (Candidate) */}
          <div className="lg:w-3/5 flex flex-col gap-6">
             <div className="flex-1 bg-surface-card rounded-[2.5rem] md:rounded-[3rem] border border-white/5 p-6 md:p-10 flex flex-col items-center justify-between shadow-2xl relative overflow-hidden min-h-[500px] md:min-h-0">
                
                {/* VIDEO FEED BACKGROUND INTEGRATION */}
                <div className="w-full h-full absolute inset-0 opacity-10 pointer-events-none">
                   <VideoFeed className="w-full h-full border-none rounded-none" />
                </div>

                <div className="relative z-10 w-full flex flex-col items-center h-full justify-between">
                  <div className="text-center w-full">
                     <div className="flex justify-between items-start mb-6">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-white/30">Sesi Kamu</h3>
                        <VideoFeed className="w-44 h-32 border-white/20 shadow-2xl" />
                     </div>
                     <div className="min-h-[120px] flex items-center justify-center">
                        <p className={`text-2xl font-display font-medium transition-all duration-500 drop-shadow-lg ${isRecording ? 'text-white' : 'text-white/20'}`}>
                          {isRecording ? transcript || 'Mulai berbicara...' : 'Klik mic untuk menjawab'}
                        </p>
                     </div>
                  </div>

                  <div className="flex flex-col items-center gap-6">
                     <MicButton 
                        isRecording={isRecording} 
                        isProcessing={isAILoading}
                        onClick={isRecording ? handleFinishRecording : startRecording} 
                        disabled={isSpeaking}
                     />
                     <div className="flex items-center gap-3">
                        <button 
                           onClick={() => { stopSpeech(); stopRecording(); navigate('/interview-setup'); }}
                           className="flex items-center gap-2 text-rose-400/60 hover:text-rose-400 text-[10px] font-bold uppercase tracking-widest transition-all"
                        >
                           <Power size={14} /> Berhenti
                        </button>
                        <button 
                           onClick={skipQuestion}
                           className="flex items-center gap-2 text-white/30 hover:text-white text-[10px] font-bold uppercase tracking-widest transition-all"
                        >
                           <FastForward size={14} /> Skip
                        </button>
                     </div>
                  </div>

                  <div className="w-full space-y-4">
                     <FillerWordCounter count={fillerWordCount} />
                     <div className="flex justify-between text-[10px] uppercase font-bold text-white/20 px-2 bg-black/40 backdrop-blur-md py-2 rounded-xl">
                        <span>Status: {isRecording ? 'Merekam...' : 'Siap'}</span>
                        <span>Q: {currentQuestionIndex + 1} / {setup?.totalQuestions}</span>
                     </div>
                  </div>
                </div>
             </div>

             <div className="p-6 bg-indigo-600/10 border border-indigo-500/20 rounded-3xl flex items-start gap-4">
                <Info className="text-indigo-400 shrink-0 mt-1" size={18} />
                <p className="text-xs text-white/60 leading-relaxed">
                   <strong>Tip Video:</strong> Pastikan pencahayaan cukup dan mata Anda menatap ke arah kamera (bukan layar) untuk meningkatkan skor <strong>Body Language</strong>.
                </p>
             </div>
          </div>
       </div>
    </PageWrapper>
  );
}
