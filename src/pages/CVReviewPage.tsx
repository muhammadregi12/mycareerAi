import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, Loader2, AlertCircle, Search, ArrowRight, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PageWrapper } from '@/src/components/layout/PageWrapper';
import { parsePDF } from '@/src/lib/pdfParser';
import { parseDocx } from '@/src/lib/docxParser';
import { useSessionStore } from '@/src/store/sessionStore';
import { geminiGenerate } from '@/src/lib/utils';

export default function CVReviewPage() {
  const navigate = useNavigate();
  const setCVContext = useSessionStore(state => state.setCVContext);
  const setCVResult = useSessionStore(state => state.setCVResult);
  
  const [file, setFile] = useState<File | null>(null);
  const [targetPosition, setTargetPosition] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFile(acceptedFiles[0]);
    setError(null);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxFiles: 1
  } as any);

  const handleAnalyze = async () => {
    if (!file || !targetPosition) return;
    
    setIsAnalyzing(true);
    setError(null);
    
    try {
      let text = '';
      if (file.type === 'application/pdf') {
        text = await parsePDF(file);
      } else {
        text = await parseDocx(file);
      }

      const prompt = `Analisis Dokumen berikut untuk target posisi "${targetPosition}":\n\n${text}\n\n
      ATURAN KRITIKAL:
      1. Evaluasi apakah dokumen ini BENAR-BENAR sebuah CV/Resume atau profil profesional. 
      2. Jika BUKAN CV atau dokumen tidak relevan untuk lamaran kerja, kembalikan JSON: {"isCV": false, "reason": "Alasan singkat dalam bahasa Indonesia mengapa ini bukan CV"}.
      3. Jika BENAR CV, berikan analisis mendalam dalam format JSON di bawah ini.
      4. Kembalikan HANYA JSON.

      Structure for SUCCESS: {
        "isCV": true,
        "overallScore": number (0-100),
        "categories": {
          "atsCompatibility": { "score": number, "reason": "string", "tips": ["string"] },
          "grammarWriting": { "score": number, "reason": "string", "tips": ["string"] },
          "skillRelevance": { "score": number, "reason": "string", "tips": ["string"], "missingKeywords": ["string"] },
          "experienceQuality": { "score": number, "reason": "string", "tips": ["string"] },
          "designStructure": { "score": number, "reason": "string", "tips": ["string"] }
        },
        "strengths": ["string"],
        "weaknesses": ["string"],
        "keywordGap": ["string"],
        "salaryEstimate": { "min": "string", "max": "string", "currency": "IDR" },
        "summary": "string",
        "verdict": "EXCELLENT" | "GOOD" | "NEEDS_IMPROVEMENT" | "MAJOR_REVISION"
      }`;

      const { text: resultText } = await geminiGenerate([{ text: prompt }], {
        responseMimeType: "application/json"
      });

      const result = JSON.parse(resultText);

      if (result.isCV === false) {
        throw new Error(result.reason || "Dokumen yang diupload sepertinya bukan CV. Silakan upload file CV yang valid.");
      }

      setCVContext(text, file.name, targetPosition);
      setCVResult(result);
      navigate('/cv-result');
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Gagal menganalisis CV. Coba lagi.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <PageWrapper className="max-w-3xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-display font-bold mb-4">CV Analyzer</h1>
        <p className="text-white/50">Upload CV dalam format PDF atau DOCX untuk mendapatkan analisis mendalam.</p>
      </div>

      <div className="space-y-10 glass-card p-10 rounded-[3rem] border-white/5 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full translate-x-10 -translate-y-10" />

        {/* Upload Zone */}
        <div 
          {...getRootProps()} 
          className={`
            border-2 border-dashed rounded-[2rem] p-12 flex flex-col items-center justify-center transition-all duration-500 cursor-pointer group
            ${isDragActive ? 'border-indigo-500 bg-indigo-500/5' : 'border-white/10 hover:border-white/20 bg-white/2'}
            ${file ? 'border-emerald-500/50 bg-emerald-500/5' : ''}
          `}
        >
          <input {...getInputProps()} />
          <div className={`w-20 h-20 rounded-3xl flex items-center justify-center mb-6 transition-all duration-500 ${file ? 'bg-emerald-500/20 text-emerald-400 rotate-0' : 'bg-white/5 text-white/40 group-hover:rotate-12 group-hover:scale-110'}`}>
            {file ? <FileText className="w-10 h-10" /> : <Upload className="w-10 h-10" />}
          </div>
          {file ? (
            <div className="text-center">
              <p className="text-lg font-bold text-white mb-1">{file.name}</p>
              <p className="text-xs text-emerald-400 font-bold uppercase tracking-widest">File Ready for Analysis</p>
            </div>
          ) : (
            <div className="text-center">
              <p className="text-xl font-bold text-white mb-2">Drop your CV here</p>
              <p className="text-sm text-white/30 font-light max-w-[200px]">Support PDF or DOCX format for accurate reading.</p>
            </div>
          )}
        </div>

        {/* Input Position */}
        <div className="space-y-4">
          <label className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-white/30 flex items-center gap-2 ml-1">
            <Search size={14} className="text-indigo-500" /> Targeted Career Position
          </label>
          <div className="relative group">
            <input
              type="text"
              value={targetPosition}
              onChange={(e) => setTargetPosition(e.target.value)}
              placeholder="e.g. Senior Software Engineer"
              className="w-full bg-white/2 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder:text-white/20 focus:outline-none focus:border-indigo-500 focus:bg-white/5 transition-all font-semibold text-lg"
            />
            <div className="absolute inset-0 rounded-2xl border border-indigo-500/0 group-focus-within:border-indigo-500/50 pointer-events-none transition-all shadow-[0_0_30px_rgba(99,102,241,0)] group-focus-within:shadow-[0_0_30px_rgba(99,102,241,0.1)]" />
          </div>
        </div>

        {error && (
          <div className="bg-rose-500/5 border border-rose-500/20 p-5 rounded-2xl flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-rose-400 shrink-0" />
            <p className="text-sm text-rose-400 font-medium">{error}</p>
          </div>
        )}

        <button
          onClick={handleAnalyze}
          disabled={!file || !targetPosition || isAnalyzing}
          className={`
            w-full py-6 rounded-[2rem] font-black flex items-center justify-center gap-4 transition-all text-xl uppercase tracking-widest
            ${!file || !targetPosition || isAnalyzing 
              ? 'bg-white/5 text-white/20 cursor-not-allowed border border-white/5' 
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-2xl shadow-indigo-600/40 active:scale-[0.98]'
            }
          `}
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-7 h-7 animate-spin" />
              Engineers at Work...
            </>
          ) : (
            <>
              Analyze My Profile
              <ArrowRight className="w-6 h-6" />
            </>
          )}
        </button>
      </div>

      <AnimatePresence>
        {isAnalyzing && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-surface/80 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center"
          >
             <div className="relative w-32 h-32 mb-8">
                <motion.div 
                  className="absolute inset-0 border-4 border-indigo-500/20 rounded-full"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.div 
                   className="absolute inset-4 border-4 border-indigo-500/40 rounded-full"
                   animate={{ rotate: 360 }}
                   transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                   <Cpu className="text-indigo-400 w-10 h-10 animate-pulse" />
                </div>
             </div>
             <h2 className="text-3xl font-display font-bold mb-4">Memproses CV Kamu...</h2>
             <p className="text-white/50 max-w-sm">
                AI sedang mengevaluasi struktur, keyword, dan relevansi pengalaman kamu dengan posisi {targetPosition}.
             </p>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}
