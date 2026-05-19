import React, { useEffect, useRef, useState } from 'react';
import { Camera, CameraOff, Loader2 } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface VideoFeedProps {
  className?: string;
  isActive?: boolean;
}

export function VideoFeed({ className, isActive = true }: VideoFeedProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isActive) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [isActive]);

  const startCamera = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } } 
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err: any) {
      console.error("Camera error:", err);
      setError("Gagal mengakses kamera. Pastikan izin diberikan.");
    } finally {
      setIsLoading(false);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  return (
    <div className={cn("relative rounded-3xl overflow-hidden bg-surface-elevated border border-white/10 group shadow-2xl", className)}>
      {error ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <CameraOff className="w-12 h-12 text-rose-500 mb-4 opacity-50" />
          <p className="text-xs text-rose-400 font-medium">{error}</p>
          <button onClick={startCamera} className="mt-4 text-[10px] uppercase font-bold text-indigo-400 hover:underline">Coba Lagi</button>
        </div>
      ) : (
        <>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={cn("w-full h-full object-cover mirror", isLoading && "opacity-0")}
          />
          
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse shadow-[0_0_8px_rgba(244,63,94,0.6)]" />
            <span className="text-[8px] font-bold uppercase tracking-widest text-white/50 bg-black/40 backdrop-blur-md px-2 py-1 rounded">LIVE FEED</span>
          </div>

          {!stream && !isLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center">
               <Camera className="w-12 h-12 text-white/20 mb-2" />
               <p className="text-[10px] text-white/30 uppercase font-bold">Kamera Mati</p>
            </div>
          )}

          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center">
               <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
            </div>
          )}
        </>
      )}

      <style dangerouslySetInnerHTML={{ __html: '.mirror { transform: scaleX(-1); }' }} />
    </div>
  );
}
