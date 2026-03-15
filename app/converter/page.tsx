'use client';

import { useState, useRef, useEffect } from 'react';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';

export default function ConverterPage() {
  const [loaded, setLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [outputType, setOutputType] = useState('mp4');
  const [outputUrl, setOutputUrl] = useState<string | null>(null);

  const ffmpegRef = useRef<any>(null);
  const messageRef = useRef<HTMLParagraphElement>(null);

  const load = async () => {
    setIsLoading(true);
    const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd';

    if (!ffmpegRef.current) {
      ffmpegRef.current = new FFmpeg();
    }
    const ffmpeg = ffmpegRef.current;

    ffmpeg.on('log', ({ message }: { message: string }) => {
      if (messageRef.current) messageRef.current.innerHTML = message;
      console.log(message);
    });

    ffmpeg.on('progress', ({ progress, time }: { progress: number; time: number }) => {
      setProgress(progress * 100);
    });

    try {
      await ffmpeg.load({
        coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
        wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
      });
      setLoaded(true);
    } catch (e) {
      console.error(e);
      if (messageRef.current) messageRef.current.innerHTML = "Failed to load FFmpeg engine. Check console.";
    }
    setIsLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      const isPremium = !!localStorage.getItem('userEmail');
      const MAX_FREE_SIZE = 10 * 1024 * 1024; // 10MB

      if (!isPremium && selectedFile.size > MAX_FREE_SIZE) {
        if (messageRef.current) messageRef.current.innerHTML = "<span class='text-red-400'>File too large! Free limit is 10MB. <a href='/pricing' class='underline hover:text-red-300'>Upgrade to Premium</a>.</span>";
        setFile(null);
        e.target.value = ''; // Reset input
        return;
      }

      setFile(selectedFile);
      if (messageRef.current) messageRef.current.innerHTML = "";
      setOutputUrl(null);
      setProgress(0);
    }
  };

  const convertFile = async () => {
    if (!file || !loaded) return;
    setIsLoading(true);
    setOutputUrl(null);
    setProgress(0);

    const ffmpeg = ffmpegRef.current;
    const inputName = file.name;
    const outputName = `output.${outputType}`;

    try {
      ffmpeg.writeFile(inputName, await fetchFile(file));

      await ffmpeg.exec(['-i', inputName, outputName]);

      const fileData = await ffmpeg.readFile(outputName);
      const data = new Uint8Array(fileData as any);

      const type = outputType === 'mp4' ? 'video/mp4' : 'audio/mp3';
      const url = URL.createObjectURL(new Blob([data.buffer], { type }));

      setOutputUrl(url);
    } catch (e) {
      console.error(e);
    }
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-8 mt-12 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">Media Converter</h1>
        <p className="text-slate-400 text-lg">Convert audio and video formats instantly in your browser.</p>
      </div>

      <div className={`glass-panel w-full p-8 md:p-12 border-dashed border-2 ${file ? 'border-blue-500' : 'border-slate-700/50'} flex flex-col items-center justify-center min-h-[400px] transition-colors relative`}>

        {!loaded && (
          <div className="absolute inset-0 z-10 glass-panel rounded-xl flex flex-col items-center justify-center bg-slate-900/80">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-blue-400 font-medium tracking-wide">Initializing Processing Engine...</p>
          </div>
        )}

        <div className="w-20 h-20 rounded-full bg-blue-500/20 flex items-center justify-center mb-6">
          <svg className="w-10 h-10 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
        </div>

        <h3 className="text-xl font-semibold mb-2">{file ? file.name : 'Select a file to convert'}</h3>

        <label className="cursor-pointer glass-btn mb-6 relative overflow-hidden group">
          <span className="relative z-10 transition-transform group-hover:scale-105 inline-block">Choose File</span>
          <input type="file" className="hidden" onChange={handleFileChange} accept="video/*,audio/*" />
        </label>

        {file && !outputUrl && (
          <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-2">
            <div className="flex gap-4 mb-6">
              <select
                value={outputType}
                onChange={(e) => setOutputType(e.target.value)}
                className="glass-input flex-1"
                disabled={isLoading}
              >
                <option value="mp4">To MP4 (Video)</option>
                <option value="mp3">To MP3 (Audio)</option>
                <option value="avi">To AVI (Video)</option>
                <option value="wav">To WAV (Audio)</option>
              </select>

              <button
                onClick={convertFile}
                disabled={isLoading}
                className={`glass-btn px-8 ${isLoading ? 'opacity-50 cursor-wait' : ''}`}
              >
                {isLoading ? 'Processing...' : 'Convert'}
              </button>
            </div>

            {(progress > 0 && progress < 100) && (
              <div className="w-full bg-slate-800 rounded-full h-2.5 mb-2 overflow-hidden shadow-inner">
                <div className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2.5 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
              </div>
            )}

            <p ref={messageRef} className="text-xs text-slate-500 font-mono h-4 overflow-hidden text-center"></p>
          </div>
        )}

        {outputUrl && (
          <div className="w-full max-w-md mt-6 animate-in slide-in-from-bottom-4 flex flex-col items-center">
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-400 font-medium mb-4 w-full text-center flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              Conversion Complete!
            </div>
            <a
              href={outputUrl}
              download={`converted.${outputType}`}
              className="glass-btn bg-gradient-to-r from-emerald-500 to-teal-400 w-full text-center py-4 flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
            >
              <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
              Download {outputType.toUpperCase()}
            </a>
            <button
              onClick={() => { setFile(null); setOutputUrl(null); }}
              className="mt-4 text-sm text-slate-400 hover:text-white transition-colors"
            >
              Convert another file
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
