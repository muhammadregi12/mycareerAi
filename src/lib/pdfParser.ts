import * as pdfjsLib from 'pdfjs-dist';

// Configure worker
// In a real Vite app, we'd use a worker file, but for a simple demo or if the package allows, 
// we can try to use the CDN worker if the imported one isn't working easily.
// For now, let's assume the build system can resolve it or we use a cdn fallback.
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

export async function parsePDF(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let text = '';
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const strings = content.items.map((item: any) => item.str);
    text += strings.join(' ') + '\n';
  }
  return text;
}
