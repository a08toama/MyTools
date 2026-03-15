'use client';

import { useState } from 'react';

export default function TranscriptionPage() {
  const [file, setFile] = useState<File | null>(null);
  const [transcription, setTranscription] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      const isPremium = !!localStorage.getItem('userEmail');
      const MAX_FREE_SIZE = 10 * 1024 * 1024; // 10MB

      if (!isPremium && selectedFile.size > MAX_FREE_SIZE) {
        setError('File too large! Free limit is 10MB. Please upgrade to Premium.');
        setFile(null);
        e.target.value = '';
        return;
      }

      setFile(selectedFile);
      setTranscription('');
      setError(null);
    }
  };

  const handleTranscribe = async () => {
    if (!file) return;
    
    setIsLoading(true);
    setError(null);
    
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/transcribe', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to transcribe audio');
      }

      setTranscription(data.text);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(transcription);
    // Could add a toast notification here
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-8 mt-12 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto w-full">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">Speech to Text</h1>
        <p className="text-slate-400 text-lg">Powered by Whisper AI. High accuracy transcription in seconds.</p>
      </div>
      
      <div className={`glass-panel w-full p-8 md:p-12 border-dashed border-2 ${file ? 'border-violet-500' : 'border-slate-700/50'} flex flex-col items-center justify-center min-h-[300px] transition-colors`}>
        
        {!transcription && (
          <>
            <div className="w-20 h-20 rounded-full bg-violet-500/20 flex items-center justify-center mb-6">
              <svg className="w-10 h-10 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
            </div>
            
            <h3 className="text-xl font-semibold mb-2">{file ? file.name : 'Upload Audio/Video'}</h3>
            <p className="text-slate-400 mb-8 text-center max-w-sm">MP3, MP4, M4A, WAV, or WEBM. Max size: 25MB.</p>
            
            <label className="cursor-pointer glass-btn mb-4 relative overflow-hidden group bg-gradient-to-r from-violet-500 to-fuchsia-500">
              <span className="relative z-10">Select File</span>
              <input type="file" className="hidden" onChange={handleFileChange} accept="audio/*,video/*" />
            </label>

            {file && (
              <button 
                onClick={handleTranscribe} 
                disabled={isLoading}
                className={`mt-4 w-full max-w-xs py-3 rounded-lg font-semibold border ${isLoading ? 'border-slate-700 text-slate-500 cursor-wait' : 'border-violet-500 text-violet-400 hover:bg-violet-500/10'}`}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-violet-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    Processing Audio...
                  </span>
                ) : 'Start Transcription'}
              </button>
            )}

            {error && <p className="text-red-400 mt-4 text-sm">{error}</p>}
          </>
        )}

        {transcription && (
          <div className="w-full flex flex-col animate-in fade-in zoom-in-95 duration-500">
             <div className="flex justify-between items-center mb-4">
               <h3 className="text-lg font-semibold text-violet-400 flex items-center gap-2">
                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                 Transcription Complete
               </h3>
               <button 
                 onClick={copyToClipboard}
                 className="text-sm px-3 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors flex items-center gap-2"
               >
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                 Copy All
               </button>
             </div>
             
             <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-6 text-slate-300 leading-relaxed whitespace-pre-wrap max-h-[400px] overflow-y-auto">
               {transcription}
             </div>

             <div className="mt-8 flex justify-center">
               <button 
                 onClick={() => { setTranscription(''); setFile(null); }}
                 className="text-slate-400 hover:text-white underline underline-offset-4 decoration-slate-600 hover:decoration-violet-400 transition-all font-medium"
               >
                 Transcribe another file
               </button>
             </div>
          </div>
        )}

      </div>
    </div>
  );
}
