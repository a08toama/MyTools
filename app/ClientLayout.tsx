"use client";

import Link from 'next/link';
import { BeakerIcon, SparklesIcon } from '@heroicons/react/24/outline';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    // Check local storage for the user email on mount and route change
    const email = localStorage.getItem('userEmail');
    if (email) {
      setUserEmail(email);
    } else {
      setUserEmail(null);
    }
  }, [pathname]);

  const handleSignOut = () => {
    localStorage.removeItem('userEmail');
    setUserEmail(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation Bar */}
      <header className="sticky top-0 z-50 glass-panel border-b-0 rounded-none bg-opacity-80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center gap-2 group">
                <div className="p-2 bg-gradient-to-tr from-violet-500 to-pink-500 rounded-lg group-hover:scale-105 transition-transform">
                  <SparklesIcon className="w-6 h-6 text-white" />
                </div>
                <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-pink-400">
                  My Tools
                </span>
              </Link>
            </div>
            
            <nav className="hidden md:block">
              <ul className="flex space-x-8">
                <li>
                  <Link href="/converter" className="text-slate-300 hover:text-white transition-colors duration-200">
                    Media Converter
                  </Link>
                </li>
                <li>
                  <Link href="/transcription" className="text-slate-300 hover:text-white transition-colors duration-200">
                    Speech to Text
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="flex items-center space-x-4">
              {userEmail ? (
                <div className="flex items-center space-x-4">
                  <span className="text-sm font-medium text-slate-300">
                    {userEmail}
                  </span>
                  <button onClick={handleSignOut} className="text-sm text-red-400 hover:text-red-300 transition-colors">
                    Sign Out
                  </button>
                </div>
              ) : (
                <>
                  <Link href="/pricing" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                    Pricing
                  </Link>
                  <Link href="/login" className="glass-btn text-sm">
                    Get Started Free
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {children}
      </main>

      {/* Simple Footer */}
      <footer className="border-t border-slate-800/50 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm">
              © {new Date().getFullYear()} My Tools Platform. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <span className="text-slate-400 text-sm hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
              <span className="text-slate-400 text-sm hover:text-white cursor-pointer transition-colors">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
