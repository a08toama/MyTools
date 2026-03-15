import Link from 'next/link';
import Image from 'next/image';

const tools = [
  {
    name: 'Media Converter',
    description: 'Convert video and audio formats blazingly fast in your browser. Supports MP4, MP3, MOV, and more.',
    image: '/images/media_converter.png',
    href: '/converter',
    color: 'from-blue-500 to-cyan-400',
  },
  {
    name: 'Speech to Text',
    description: 'Transcribe audio recordings into accurate text using advanced AI (Whisper). Perfect for meetings and podcasts.',
    image: '/images/speech_to_text.png',
    href: '/transcription',
    color: 'from-violet-500 to-fuchsia-500',
  },
  {
    name: 'File Archiver',
    description: 'Compress files to save space, or extract ZIP files safely on your device without uploading them.',
    image: '/images/file_archiver.png',
    href: '/archiver',
    color: 'from-amber-400 to-orange-500',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center space-y-24 mt-32 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      
      {/* Hero Section */}
      <section className="text-center space-y-8 max-w-4xl mx-auto">
        <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold text-violet-300 bg-violet-500/10 border border-violet-500/20 mb-6 glass-panel">
          <span className="flex h-2 w-2 rounded-full bg-violet-500 mr-2 animate-pulse"></span>
          Now faster with In-Browser Processing
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-200 to-slate-500 pb-2">
          Your Ultimate <br/>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400">
            Digital Toolkit.
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Stop jumping between sketchy websites. Convert media, transcribe audio, and manage archives—all in one secure, lightning-fast platform.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link href="/converter">
            <button className="glass-btn text-lg px-8 py-4 w-full sm:w-auto">
              Start Converting Free
            </button>
          </Link>
          <Link href="/pricing">
            <button className="text-lg px-8 py-4 rounded-lg font-semibold text-slate-300 border border-slate-700 hover:bg-slate-800 hover:text-white transition-all w-full sm:w-auto">
              View Premium Plans
            </button>
          </Link>
        </div>
      </section>

      {/* Tools Grid Section */}
      <section className="w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Everything You Need</h2>
          <p className="text-slate-400">Powerful tools designed for creators and professionals.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tools.map((tool) => (
            <Link key={tool.name} href={tool.href} className="group outline-none">
              <div className="glass-panel p-6 h-full hover:bg-slate-800/50 transition-all duration-300 group-hover:-translate-y-2 group-focus-visible:ring-2 ring-violet-500 flex flex-col">
                <div className="w-full h-48 mb-6 relative rounded-xl overflow-hidden shadow-lg border border-slate-700/50">
                   <Image 
                     src={tool.image} 
                     alt={tool.name} 
                     fill 
                     className="object-cover group-hover:scale-110 transition-transform duration-500 mix-blend-screen"
                   />
                   <div className={`absolute inset-0 bg-gradient-to-t ${tool.color} opacity-20`}></div>
                </div>
                <h3 className="text-2xl font-bold text-slate-100 mb-3">{tool.name}</h3>
                <p className="text-slate-400 text-sm leading-relaxed flex-grow">
                  {tool.description}
                </p>
                <div className="mt-8 flex items-center text-sm font-medium text-violet-400 group-hover:text-violet-300 transition-colors">
                  Try it now <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trust / Features Section */}
      <section className="glass-panel w-full p-12 mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center bg-gradient-to-b from-slate-800/40 to-slate-900/40">
         <div>
           <div className="text-3xl font-bold text-white mb-2">100% Secure</div>
           <p className="text-slate-400 text-sm">Files are processed instantly. We never store your data.</p>
         </div>
         <div>
           <div className="text-3xl font-bold text-white mb-2">Lightning Fast</div>
           <p className="text-slate-400 text-sm">WebAssembly technology uses your device's power for zero latency.</p>
         </div>
         <div>
           <div className="text-3xl font-bold text-white mb-2">No Ads</div>
           <p className="text-slate-400 text-sm">Clean, premium interface without annoying popups or redirects.</p>
         </div>
      </section>
    </div>
  );
}
