import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CVAnalysisResult {
  overallScore: number
  categories: {
    atsCompatibility: { score: number; reason: string; tips: string[] }
    grammarWriting: { score: number; reason: string; tips: string[] }
    skillRelevance: { score: number; reason: string; tips: string[]; missingKeywords: string[] }
    experienceQuality: { score: number; reason: string; tips: string[] }
    designStructure: { score: number; reason: string; tips: string[] }
  }
  strengths: string[]
  weaknesses: string[]
  keywordGap: string[]
  salaryEstimate: { min: string; max: string; currency: string }
  summary: string
  verdict: 'EXCELLENT' | 'GOOD' | 'NEEDS_IMPROVEMENT' | 'MAJOR_REVISION'
}

interface SessionStore {
  cvText: string
  cvFileName: string
  cvAnalysisResult: CVAnalysisResult | null
  targetPosition: string
  setCVContext: (text: string, fileName: string, position: string) => void
  setCVResult: (result: CVAnalysisResult) => void
  clearSession: () => void
}

export const useSessionStore = create<SessionStore>()(
  persist(
    (set) => ({
      cvText: '',
      cvFileName: '',
      cvAnalysisResult: null,
      targetPosition: '',
      setCVContext: (text, fileName, position) =>
        set({ cvText: text, cvFileName: fileName, targetPosition: position }),
      setCVResult: (result) => set({ cvAnalysisResult: result }),
      clearSession: () =>
        set({ cvText: '', cvFileName: '', cvAnalysisResult: null, targetPosition: '' }),
    }),
    { name: 'mycareermind-session' }
  )
)
