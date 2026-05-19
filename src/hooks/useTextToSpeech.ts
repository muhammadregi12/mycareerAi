import { useState, useCallback, useEffect } from 'react';

export function useTextToSpeech() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    const loadVoices = () => {
      setVoices(window.speechSynthesis.getVoices());
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  const speak = useCallback((text: string, options?: { voiceName?: string; gender?: 'MALE' | 'FEMALE' }) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    
    if (options?.voiceName) {
      const voice = voices.find(v => v.name === options.voiceName);
      if (voice) utterance.voice = voice;
    } else {
      // Default to Indonesian if available, prefer Google voices
      const idVoices = voices.filter(v => v.lang.startsWith('id'));
      const betterVoice = idVoices.find(v => v.name.includes('Google')) || idVoices[0];
      if (betterVoice) utterance.voice = betterVoice;
    }

    // Artikulasi lebih jernih untuk bahasa Indonesia
    utterance.rate = 1.0; 
    utterance.pitch = options?.gender === 'MALE' ? 1.0 : 1.1; 
    
    if (utterance.voice?.name.includes('Google')) {
      utterance.rate = 1.0;
      utterance.pitch = options?.gender === 'MALE' ? 0.95 : 1.05;
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }, [voices]);

  const stop = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, []);

  return { speak, stop, isSpeaking, voices };
}
