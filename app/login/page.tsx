'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeftIcon } from '@heroicons/react/24/outline'; // Adjust import if you use a different icon set

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleLoginSuccess = () => {
    localStorage.setItem('userEmail', email);
    setSuccess(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Simulated login logic for demonstration
    try {
      if (email && password) {
        // Simulate an API call
        setTimeout(() => {
          handleLoginSuccess();
        }, 1000);
      } else {
        throw new Error('Invalid email or password');
      }
    } catch (err: any) {
      setError(err.message || 'A network error occurred. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] w-full max-w-md mx-auto relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Back to Home Link */}
      <div className="w-full mb-8">
        <Link href="/" className="inline-flex items-center text-slate-400 hover:text-white transition-colors group text-sm">
          <ArrowLeftIcon className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>
      </div>

      <div className="glass-panel w-full p-8 md:p-10 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-violet-500/20 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-24 h-24 bg-pink-500/20 rounded-full blur-2xl pointer-events-none"></div>

        <div className="text-center space-y-2 mb-8 relative z-10">
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-pink-400">
            Welcome Back
          </h1>
          <p className="text-slate-400 text-sm">
            Sign in to access your premium tools
          </p>
        </div>

        {success ? (
           <div className="text-center animate-in fade-in duration-300">
             <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-500/30">
               <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
               </svg>
             </div>
             <h3 className="text-xl font-semibold text-white mb-2">Login Successful</h3>
             <p className="text-slate-400 text-sm mb-6">
               Welcome to the platform. 
             </p>
             <Link href="/">
               <button className="glass-btn w-full mt-4">
                  Back to Home
               </button>
             </Link>
           </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            
            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm text-center animate-in fade-in">
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5" htmlFor="email">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="glass-input w-full bg-slate-900/50"
                  placeholder="you@email.com"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-sm font-medium text-slate-300" htmlFor="password">
                    Password
                  </label>
                  <a href="#" className="text-xs text-violet-400 hover:text-violet-300 transition-colors">
                    Forgot password?
                  </a>
                </div>
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="glass-input w-full bg-slate-900/50"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`glass-btn w-full flex justify-center py-3 bg-gradient-to-r hover:from-violet-500 hover:to-pink-500 ${isLoading ? 'opacity-70 cursor-wait' : ''}`}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                'Sign In'
              )}
            </button>

            <p className="text-center text-xs text-slate-400 mt-6">
              Don't have an account yet?{' '}
              <a href="#" className="text-violet-400 hover:text-violet-300 transition-colors font-medium">
                Sign up free
              </a>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
