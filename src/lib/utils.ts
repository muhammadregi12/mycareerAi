import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export async function geminiGenerate(contents: any, config?: any) {
  const response = await fetch("/api/gemini/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contents, config }),
  });
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    let errorMessage = errorData.error || "Gemini API call failed";
    
    // Provide a more user-friendly message for rate limits
    if (errorMessage.toLowerCase().includes("quota") || 
        errorMessage.toLowerCase().includes("429") || 
        errorMessage.toLowerCase().includes("resource_exhausted")) {
      errorMessage = "Batas penggunaan AI (Quota) tercapai atau server sedang sibuk. Mohon tunggu 1-2 menit lalu coba lagi.";
    } else if (errorMessage.toLowerCase().includes("503") || 
               errorMessage.toLowerCase().includes("unavailable") || 
               errorMessage.toLowerCase().includes("high demand")) {
      errorMessage = "Server AI sedang sibuk karena permintaan tinggi. Mohon coba lagi sebentar lagi.";
    }
    
    throw new Error(errorMessage);
  }
  
  return await response.json();
}
