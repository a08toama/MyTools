'use client';

import { useState } from 'react';
import JSZip from 'jszip';

export default function ArchiverPage() {
  const [compressFiles, setCompressFiles] = useState<File[]>([]);
  const [extractFile, setExtractFile] = useState<File | null>(null);
  
  const [isCompressing, setIsCompressing] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  
  const [compressedUrl, setCompressedUrl] = useState<string | null>(null);
  const [extractedFiles, setExtractedFiles] = useState<{name: string, url: string}[]>([]);

  // ---- Compression Logic ----
  const handleCompressFileAdd = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      const isPremium = !!localStorage.getItem('userEmail');
      const MAX_FREE_SIZE = 10 * 1024 * 1024; // 10MB
      
      const totalSize = filesArray.reduce((acc, file) => acc + file.size, 0);

      if (!isPremium && totalSize > MAX_FREE_SIZE) {
        alert('Total file size exceeds 10MB free tier limit. Please upgrade to Premium.');
        e.target.value = '';
        return;
      }

      setCompressFiles(filesArray);
      setCompressedUrl(null);
    }
  };

  const createZip = async () => {
    if (compressFiles.length === 0) return;
    
    setIsCompressing(true);
    const zip = new JSZip();

    compressFiles.forEach(file => {
      zip.file(file.name, file);
    });

    try {
      const content = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(content);
      setCompressedUrl(url);
    } catch (err) {
      console.error("Failed to compress", err);
    } finally {
      setIsCompressing(false);
    }
  };

  // ---- Extraction Logic ----
  const handleExtractFileAdd = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      const isPremium = !!localStorage.getItem('userEmail');
      const MAX_FREE_SIZE = 10 * 1024 * 1024; // 10MB

      if (!isPremium && selectedFile.size > MAX_FREE_SIZE) {
        alert('File size exceeds 10MB free tier limit. Please upgrade to Premium.');
        e.target.value = '';
        return;
      }

      setExtractFile(selectedFile);
      setExtractedFiles([]);
    }
  };

  const extractZip = async () => {
    if (!extractFile) return;
    
    setIsExtracting(true);
    const zip = new JSZip();
    
    try {
      const loadedZip = await zip.loadAsync(extractFile);
      const extracted: {name: string, url: string}[] = [];
      
      const promises = Object.keys(loadedZip.files).map(async (filename) => {
        const fileData = loadedZip.files[filename];
        if (!fileData.dir) {
          const blob = await fileData.async('blob');
          const url = URL.createObjectURL(blob);
          extracted.push({ name: filename, url });
        }
      });
      
      await Promise.all(promises);
      setExtractedFiles(extracted);
    } catch(err) {
      console.error("Extraction failed", err);
    } finally {
      setIsExtracting(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-8 mt-12 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto w-full">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-orange-400">File Archiver</h1>
        <p className="text-slate-400 text-lg">Compress files into ZIP or extract securely in your browser.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full mt-8">
        
        {/* Compress Section */}
        <div className="glass-panel p-8 border-t-4 border-amber-500 flex flex-col items-center min-h-[400px] transition-transform shadow-xl">
          <div className="w-16 h-16 rounded-full bg-amber-500/20 flex items-center justify-center mb-4 mt-4">
             <svg className="w-8 h-8 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold mb-2 text-slate-100">Compress to ZIP</h3>
          <p className="text-slate-400 mb-6 text-center text-sm px-4">Create a zip archive instantly. Max speed, 100% private.</p>
          
          {!compressedUrl && (
            <div className="w-full flex-1 flex flex-col items-center justify-center">
              <label className="cursor-pointer glass-btn bg-gradient-to-r from-amber-500 to-orange-500 w-full text-center relative overflow-hidden group mb-4">
                <span className="relative z-10 group-hover:scale-105 inline-block transition-transform">Select Files</span>
                <input type="file" multiple className="hidden" onChange={handleCompressFileAdd} />
              </label>
              
              {compressFiles.length > 0 && (
                <div className="w-full text-left bg-slate-900/50 p-4 rounded-lg border border-slate-700/50 mb-4 max-h-32 overflow-y-auto w-full">
                  <p className="text-xs text-amber-400 font-semibold mb-2">{compressFiles.length} files selected</p>
                  <ul className="text-sm text-slate-300 space-y-1">
                    {compressFiles.map((f, i) => (
                      <li key={i} className="truncate">• {f.name}</li>
                    ))}
                  </ul>
                </div>
              )}
              
              {compressFiles.length > 0 && (
                <button 
                  onClick={createZip} 
                  disabled={isCompressing}
                  className={`w-full py-3 rounded-lg font-bold border border-amber-500 text-amber-500 hover:bg-amber-500/10 transition-colors ${isCompressing ? 'opacity-50 cursor-wait' : ''}`}
                >
                  {isCompressing ? 'Compressing...' : 'Create ZIP File'}
                </button>
              )}
            </div>
          )}

          {compressedUrl && (
             <div className="w-full flex-1 flex flex-col items-center justify-center animate-in zoom-in-95">
                <div className="text-emerald-400 font-bold flex items-center gap-2 mb-6 bg-emerald-500/10 px-4 py-2 rounded-lg border border-emerald-500/20">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  Archive Created
                </div>
                <a href={compressedUrl} download="archive.zip" className="w-full inline-block">
                  <button className="glass-btn bg-gradient-to-r from-amber-500 to-yellow-400 w-full text-center flex justify-center items-center gap-2">
                     <svg className="w-5 h-5 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                     Download archive.zip
                  </button>
                </a>
                <button onClick={() => {setCompressedUrl(null); setCompressFiles([]);}} className="text-slate-400 hover:text-white mt-6 text-sm underline underline-offset-4">
                  Compress more files
                </button>
             </div>
          )}
        </div>

        {/* Extract Section */}
        <div className="glass-panel p-8 border-t-4 border-orange-500 flex flex-col items-center min-h-[400px] transition-transform shadow-xl">
          <div className="w-16 h-16 rounded-full bg-orange-500/20 flex items-center justify-center mb-4 mt-4">
             <svg className="w-8 h-8 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold mb-2 text-slate-100">Extract Archive</h3>
          <p className="text-slate-400 mb-6 text-center text-sm px-4">Open ZIP files locally without uploading them to any server.</p>
          
          {extractedFiles.length === 0 && (
            <div className="flex-1 w-full flex flex-col items-center justify-center">
              <label className="cursor-pointer glass-btn bg-gradient-to-r from-orange-500 to-red-500 w-full text-center relative overflow-hidden group mb-4">
                <span className="relative z-10 group-hover:scale-105 inline-block transition-transform">Select ZIP File</span>
                <input type="file" accept=".zip" className="hidden" onChange={handleExtractFileAdd} />
              </label>

              {extractFile && (
                <div className="w-full text-center bg-slate-900/50 p-4 rounded-lg border border-slate-700/50 mb-4">
                  <p className="text-sm font-medium text-slate-200 truncate">{extractFile.name}</p>
                </div>
              )}

              {extractFile && (
                <button 
                  onClick={extractZip} 
                  disabled={isExtracting}
                  className={`w-full py-3 rounded-lg font-bold border border-orange-500 text-orange-500 hover:bg-orange-500/10 transition-colors ${isExtracting ? 'opacity-50 cursor-wait' : ''}`}
                >
                  {isExtracting ? 'Extracting...' : 'Extract Files'}
                </button>
              )}
            </div>
          )}

          {extractedFiles.length > 0 && (
             <div className="w-full flex-1 flex flex-col items-center justify-start animate-in fade-in">
               <div className="text-orange-400 font-semibold mb-4 text-left w-full border-b border-slate-700/50 pb-2">
                 Extracted {extractedFiles.length} files:
               </div>
               
               <div className="w-full grid grid-cols-1 gap-2 max-h-[160px] overflow-y-auto pr-2 custom-scrollbar">
                 {extractedFiles.map((file, i) => (
                   <div key={i} className="flex items-center justify-between bg-slate-800/50 p-3 rounded-lg hover:bg-slate-700/50 transition-colors group">
                     <span className="text-sm text-slate-300 truncate w-2/3" title={file.name}>{file.name}</span>
                     <a href={file.url} download={file.name} className="text-xs font-bold text-orange-400 hover:text-white px-3 py-1 bg-orange-500/10 rounded-md border border-orange-500/20 group-hover:bg-orange-500 group-hover:border-transparent transition-all">
                       Save
                     </a>
                   </div>
                 ))}
               </div>
               
               <button onClick={() => {setExtractedFiles([]); setExtractFile(null);}} className="text-slate-400 hover:text-white mt-6 text-sm underline underline-offset-4">
                 Extract another ZIP
               </button>
             </div>
          )}
        </div>

      </div>
    </div>
  );
}
