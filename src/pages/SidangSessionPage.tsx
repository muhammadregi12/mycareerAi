import React, { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { GraduationCap, ArrowRight, Zap, Info, Loader2 } from 'lucide-react';
import { PageWrapper } from '@/src/components/layout/PageWrapper';
import { AIAvatar } from '@/src/components/ui/AIAvatar';
import { VoiceWave } from '@/src/components/ui/VoiceWave';
import { MicButton } from '@/src/components/ui/MicButton';
import { useVoiceRecorder } from '@/src/hooks/useVoiceRecorder';
import { useTextToSpeech } from '@/src/hooks/useTextToSpeech';
import { geminiGenerate } from '@/src/lib/utils';
import { VideoFeed } from '@/src/components/ui/VideoFeed';

export default function SidangSessionPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { documentText, title, mode, initialQuestion } = location.state || {};
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(initialQuestion || "");
  const [answers, setAnswers] = useState<{ question: string; answer: string; evaluation: any }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingTime, setLoadingTime] = useState(0);
  const [chapter, setChapter] = useState("Bab I: Pendahuluan");

  const loadingTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isLoading) {
      setLoadingTime(0);
      loadingTimerRef.current = setInterval(() => {
        setLoadingTime(prev => prev + 1);
      }, 1000);
    } else {
      if (loadingTimerRef.current) clearInterval(loadingTimerRef.current);
      setLoadingTime(0);
    }
    return () => { if (loadingTimerRef.current) clearInterval(loadingTimerRef.current); };
  }, [isLoading]);

  const { isRecording, transcript, startRecording, stopRecording } = useVoiceRecorder();
  const { speak, stop: stopSpeech, isSpeaking } = useTextToSpeech();

  useEffect(() => {
    if (!documentText) return;
    if (initialQuestion) {
      speak(initialQuestion, { gender: 'MALE' });
    } else {
      generateQuestion();
    }
  }, []);

  const generateQuestion = async () => {
    setIsLoading(true);
    try {
      const history = answers.map(a => `Q: ${a.question}\nA: ${a.answer}`).join('\n\n');
      const prompt = `Identitas: Penguji Sidang ${mode}. Judul: "${title}".
      Konteks Dokumen: ${documentText.substring(0, 1000)}
      
      Tugas: Berikan SATU pertanyaan sidang tajam & akademis.
      Riwayat: ${history}
      Output HANYA teks pertanyaan.`;

      const { text } = await geminiGenerate([{ text: prompt }]);
      setCurrentQuestion(text);
      speak(text, { gender: 'MALE' });
      
      // Randomly update chapter for UI effect
      const chapters = ["Bab I: Pendahuluan", "Bab II: Tinjauan Pustaka", "Bab III: Metodologi", "Bab IV: Hasil & Pembahasan"];
      setChapter(chapters[Math.min(currentQuestionIndex, 3)]);
    } catch (err) {
      console.error(err);
      setCurrentQuestion("Bisa Anda jelaskan poin utama dari penelitian Anda ini?");
    } finally {
      setIsLoading(false);
    }
  };

  const handleFinishAnswer = async () => {
    stopRecording();
    setIsLoading(true);
    try {
      const isLastQuestion = answers.length + 1 >= 6;
      const prompt = `Penguji Sidang.
      Tugas:
      1. Evaluasi: "${transcript}" vs Tanya: "${currentQuestion}"
      2. JSON. ${isLastQuestion ? 'Tutup sidang.' : 'Tanya berikutnya.'}
      Konteks Doc: ${documentText.substring(0, 1000)}
      
      JSON:
      {
        "evaluation": {
          "scores": { "mastery": number, "logic": number, "clarity": number, "posture": number },
          "feedback": "string"
        },
        "nextText": "string"
      }`;

      const { text: resultText } = await geminiGenerate([{ text: prompt }], { responseMimeType: "application/json" });
      const result = JSON.parse(resultText);

      const newAnswer = { question: currentQuestion, answer: transcript, evaluation: result.evaluation };
      const updatedAnswers = [...answers, newAnswer];
      setAnswers(updatedAnswers);

      if (isLastQuestion) {
        navigate('/sidang-result', { state: { answers: updatedAnswers, title } });
      } else {
        setCurrentQuestionIndex(prev => prev + 1);
        setCurrentQuestion(result.nextText);
        speak(result.nextText, { gender: 'MALE' });
        
        // Update chapter
        const chapters = ["Bab I: Pendahuluan", "Bab II: Tinjauan Pustaka", "Bab III: Metodologi", "Bab IV: Hasil & Pembahasan"];
        setChapter(chapters[Math.min(answers.length + 1, 3)]);
      }
    } catch (err) {
      console.error(err);
      if (answers.length + 1 >= 6) {
        navigate('/sidang-result', { state: { answers, title } });
      } else {
        generateQuestion();
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageWrapper className="max-w-6xl">
       <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
          <div className="lg:flex-[1] bg-surface-card rounded-[2.5rem] md:rounded-[3rem] border border-white/5 p-6 md:p-12 flex flex-col items-center relative overflow-hidden min-h-[400px] md:min-h-0">
             <div className="absolute top-6 md:top-8 left-6 md:left-8 flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10 z-10">
                <Zap size={14} className="text-amber-400" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/50">{chapter}</span>
             </div>

             <div className="relative z-10 flex flex-col items-center">
                <AIAvatar name="Prof. AI" mode={mode} isSpeaking={isSpeaking} className="mt-8 mb-10" />

                <div className="w-full bg-black/40 backdrop-blur-xl border border-white/10 p-8 rounded-3xl mb-10 text-center relative shadow-2xl">
                   <motion.p 
                      key={currentQuestion}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-2xl font-display font-medium leading-relaxed"
                   >
                      {isLoading ? (
                        <span className="text-white/40 italic flex flex-col items-center gap-3 justify-center">
                          <div className="flex items-center gap-3">
                            <Loader2 className="w-6 h-6 animate-spin text-indigo-400" /> 
                            {loadingTime > 5 ? 'Server sibuk, sedang mencoba kembali...' : 'Penguji sedang berpikir...'}
                          </div>
                          {loadingTime > 5 && <span className="text-sm not-italic opacity-50">Koneksi sedang dioptimalkan</span>}
                        </span>
                      ) : (
                        <span className="text-white/60">
                          {isSpeaking ? 'Dengarkan pertanyaan penguji...' : 'Giliran Anda memberikan argumen'}
                        </span>
                      )}
                   </motion.p>
                </div>

                <VoiceWave isActive={isSpeaking} />
             </div>

             {/* DECORATIVE AI EFFECT */}
             <div className="absolute inset-0 pointer-events-none opacity-20">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-t from-indigo-500/10 to-transparent" />
             </div>
          </div>

          <div className="lg:flex-[1.2] space-y-6">
             <div className="bg-surface-card rounded-[2.5rem] md:rounded-[3rem] border border-white/5 p-6 md:p-12 flex flex-col items-center justify-between min-h-[500px] md:min-h-0 relative overflow-hidden shadow-2xl">
                
                {/* VIDEO FEED INTEGRATION */}
                <div className="absolute inset-0 opacity-20 pointer-events-none">
                   <VideoFeed className="w-full h-full border-none rounded-none" />
                </div>

                <div className="relative z-10 w-full flex flex-col items-center h-full justify-between">
                   <div className="text-center space-y-6 w-full">
                      <div className="flex justify-between items-start">
                         <h3 className="text-xs font-bold uppercase tracking-widest text-white/20">Presentasi Anda</h3>
                         <VideoFeed className="w-56 h-40 border-white/20 shadow-2xl" />
                      </div>
                      <div className="min-h-[120px] flex items-center justify-center">
                        <p className={`text-2xl font-display font-medium leading-relaxed drop-shadow-lg ${isRecording ? 'text-white' : 'text-white/20'}`}>
                           {isRecording ? transcript || "Silakan berbicara..." : "Klik mic untuk mulai mempertahankan skripsi Anda"}
                        </p>
                      </div>
                   </div>

                   <div className="flex flex-col items-center gap-6 mt-8">
                      <MicButton isRecording={isRecording} isProcessing={isLoading} onClick={isRecording ? handleFinishAnswer : startRecording} disabled={isSpeaking} />
                      <div className="w-full flex justify-between text-[10px] font-bold text-white/40 uppercase tracking-widest bg-black/40 px-4 py-2 rounded-xl backdrop-blur-md min-w-[300px]">
                         <span>Pertanyaan {currentQuestionIndex + 1} / 6</span>
                         <span>Penguji: {mode}</span>
                      </div>
                   </div>
                </div>
             </div>

             <div className="bg-amber-500/10 border border-amber-500/20 p-6 rounded-3xl flex items-start gap-4">
                <Info className="text-amber-400 shrink-0 mt-1" size={18} />
                <p className="text-[11px] text-white/50 leading-relaxed uppercase">
                   <strong>Tips Sidang:</strong> Jaga kontak mata ke kamera dan pastikan gestur tangan Anda terlihat alami. Hal ini menunjukkan kepercayaan diri Anda pada subjek penelitian.
                </p>
             </div>
          </div>
       </div>
    </PageWrapper>
  );
}
