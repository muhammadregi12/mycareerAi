import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import { motion } from 'motion/react';
import { GraduationCap, Upload, FileText, Search, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { PageWrapper } from '@/src/components/layout/PageWrapper';
import { parsePDF } from '@/src/lib/pdfParser';
import { parseDocx } from '@/src/lib/docxParser';
import { geminiGenerate } from '@/src/lib/utils';

export default function SidangSetupPage() {
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [isParsing, setIsParsing] = useState(false);
  const [mode, setMode] = useState("KRITIS");
  const [error, setError] = useState<string | null>(null);

  const onDrop = (acceptedFiles: File[]) => {
    setFile(acceptedFiles[0]);
    setError(null);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'], 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'] },
    maxFiles: 1
  } as any);

  const handleStart = async () => {
    if (!file || !title) return;
    setIsParsing(true);
    setError(null);
    try {
      let text = '';
      if (file.type === 'application/pdf') text = await parsePDF(file);
      else text = await parseDocx(file);
      
      // Combined Validation and First Question Generation
      const prompt = `Evaluasi dan Mulai Sidang untuk Dokumen berikut:
      Judul: "${title}"
      Isi (sebagian): "${text.substring(0, 2000)}"
      Mode Penguji: ${mode}

      TUGAS:
      1. Tentukan apakah ini dokumen akademik valid (skripsi/tesis/proposal). 
      2. Jika TIDAK valid, kembalikan JSON: {"isAcademic": false, "reason": "Alasan singkat dalam bahasa Indonesia"}.
      3. Jika VALID, berikan pertanyaan sidang pertama yang tajam dan akademis.
      4. Kembalikan HANYA JSON.

      Structure for SUCCESS: {
        "isAcademic": true,
        "firstQuestion": "string"
      }`;

      const { text: resultText } = await geminiGenerate([{ text: prompt }], {
        responseMimeType: "application/json"
      });
      const result = JSON.parse(resultText);

      if (result.isAcademic === false) {
        throw new Error(result.reason || "Dokumen yang diupload sepertinya bukan karya ilmiah/skripsi.");
      }

      navigate('/sidang-session', { 
        state: { 
          documentText: text, 
          title, 
          mode, 
          initialQuestion: result.firstQuestion 
        } 
      });
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Gagal membaca dokumen.');
    } finally {
      setIsParsing(false);
    }
  };

  return (
    <PageWrapper className="max-w-3xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-display font-bold mb-4">Simulasi Sidang Virtual</h1>
        <p className="text-white/50">Uji pemahaman karya ilmiahmu dengan Penguji AI yang objektif.</p>
      </div>

      <div className="glass-card p-10 rounded-[3rem] border-white/5 space-y-10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/10 blur-3xl rounded-full translate-x-20 -translate-y-20" />

        <div className="space-y-6">
           <label className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-white/30 ml-1">Karya Ilmiah / Judul Skripsi</label>
           <div className="relative group">
              <input 
                 type="text" 
                 value={title}
                 onChange={(e) => setTitle(e.target.value)}
                 placeholder="Contoh: Analisis Sentimen Twitter Menggunakan Algoritma..."
                 className="w-full bg-white/2 border border-white/10 rounded-2xl px-6 py-5 outline-none focus:border-indigo-500 bg-white/2 focus:bg-white/5 transition-all font-bold text-xl placeholder:text-white/10"
              />
              <div className="absolute inset-0 rounded-2xl border border-indigo-500/0 group-focus-within:border-indigo-500/50 pointer-events-none transition-all shadow-[0_0_30px_rgba(99,102,241,0.1)]" />
           </div>
        </div>

        <div {...getRootProps()} className={`border-2 border-dashed rounded-[2.5rem] p-12 transition-all duration-500 cursor-pointer flex flex-col items-center group ${isDragActive ? 'border-indigo-500 bg-indigo-500/5' : 'border-white/10 hover:border-white/20 bg-white/2'}`}>
          <input {...getInputProps()} />
          <div className={`w-20 h-20 rounded-3xl flex items-center justify-center mb-6 transition-all duration-500 ${file ? 'bg-emerald-500/20 text-emerald-400 rotate-0' : 'bg-white/5 text-white/30 group-hover:rotate-12 group-hover:scale-110'}`}>
             {file ? <FileText className="w-10 h-10" /> : <Upload className="w-10 h-10" />}
          </div>
          <p className="font-black text-lg mb-2 text-white">{file ? file.name : "Upload Manuscript"}</p>
          <p className="text-[10px] text-white/30 text-center uppercase font-bold tracking-widest max-w-[250px]">PDF or DOCX required for document-aware questioning.</p>
        </div>

        {error && (
          <div className="bg-rose-500/5 border border-rose-500/20 p-5 rounded-2xl flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-rose-400 shrink-0" />
            <p className="text-sm text-rose-400 font-medium">{error}</p>
          </div>
        )}

        <div className="space-y-6">
           <label className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-white/30 ml-1">Mode Penguji AI</label>
           <div className="grid grid-cols-4 gap-3">
              {[
                { id: 'SANTAI', label: 'Santai' },
                { id: 'FORMAL', label: 'Formal' },
                { id: 'KRITIS', label: 'Kritis' },
                { id: 'KILLER', label: 'Killer' }
              ].map(m => (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  className={`py-4 rounded-xl border text-[10px] font-black uppercase tracking-[0.2em] transition-all ${mode === m.id ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/20 translate-y-[-2px]' : 'bg-white/2 border-white/10 text-white/30 hover:bg-white/5'}`}
                >
                  {m.label}
                </button>
              ))}
           </div>
        </div>

        <button 
           onClick={handleStart}
           disabled={!file || !title || isParsing}
           className="w-full py-6 bg-indigo-600 hover:bg-indigo-500 disabled:bg-white/5 disabled:text-white/20 text-white rounded-[2.5rem] font-black flex items-center justify-center gap-4 transition-all text-xl uppercase tracking-widest shadow-2xl shadow-indigo-600/40 active:scale-95"
        >
          {isParsing ? <Loader2 className="w-7 h-7 animate-spin" /> : <GraduationCap className="w-7 h-7" />}
          {isParsing ? "Analyzing Manuscript..." : "Initialize Defense"}
          <ArrowRight className="w-7 h-7" />
        </button>
      </div>
    </PageWrapper>
  );
}
