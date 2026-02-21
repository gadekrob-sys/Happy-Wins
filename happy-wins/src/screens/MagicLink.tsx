import React from 'react';
import { View } from '../types';
import { TrendingUp, Share2, Zap } from 'lucide-react';

interface MagicLinkProps {
  setView: (view: View) => void;
}

export default function MagicLink({ setView }: MagicLinkProps) {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden bg-[#f7f3e9]">
      {/* Top App Bar */}
      <header className="flex items-center bg-[#f7f3e9]/80 backdrop-blur-md sticky top-0 z-50 p-4 justify-between border-b border-primary/10">
        <div className="flex size-10 shrink-0 items-center overflow-hidden rounded-full border-2 border-primary">
          <img 
            className="h-full w-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuApCqskXvBJphHp4Y4rti3kklyb9-nv0ur_nsnvfmYiQ4u7kLhlWNnYFjt7T6Oq03uQh3xXmtDgQy68rASpj5dnU0VnKo7jMbyxhbrGyIe0mT3W-P0iN0oLJNbtB-dvabtsl5WS_EoxJZ8NiKJQokcWOhAnkuYiEzn6RWRQ8yvCDuNWu8Tobz6zsRTxYUAV6GSKch4Gry7ZVxpGyzDnQhoxa8acMFB-TicTnYES_8-GqsdJNrE588ew0cvmw_ct8GIiFm0Oh8Gkv-I" 
          />
        </div>
        <h2 className="text-slate-900 text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Magic Link</h2>
        <div className="size-10"></div>
      </header>

      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-6">
        {/* Hero */}
        <div className="relative group mb-8">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-yellow-600 rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-white overflow-hidden rounded-xl min-h-[240px] flex flex-col justify-end border border-primary/20 shadow-xl">
            <div 
              className="absolute inset-0 bg-cover bg-center" 
              style={{ backgroundImage: 'linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.1) 60%), url("https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&q=80&w=1000")' }}
            ></div>
            <div className="relative p-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-primary text-slate-900 text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-full">New Personal Best</span>
              </div>
              <p className="text-white text-3xl font-extrabold leading-tight">Alex shared a win with you!</p>
              <p className="text-primary/90 text-sm mt-1 font-medium italic">"Just crushed my morning goals!"</p>
            </div>
          </div>
        </div>

        {/* Achievement Card */}
        <div className="bg-white rounded-xl p-1 shadow-2xl shadow-primary/10 mb-8 border border-primary/10">
          <div className="bg-[#fcfbf8] rounded-lg overflow-hidden">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="bg-primary/20 p-3 rounded-full">
                  <Zap className="w-8 h-8 text-primary fill-current" />
                </div>
                <div className="text-right">
                  <p className="text-primary text-xs font-bold uppercase tracking-widest">Activity</p>
                  <p className="text-slate-500 text-xs">Today, 7:15 AM</p>
                </div>
              </div>
              <h3 className="text-slate-900 text-2xl font-extrabold mb-1">5.2km Morning Run</h3>
              <p className="text-slate-500 text-base mb-6">Alex completed a solo run through the park.</p>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex flex-col gap-1 rounded-lg p-4 bg-primary/10 border border-primary/10">
                  <p className="text-slate-600 text-xs font-medium uppercase tracking-wider">Distance</p>
                  <p className="text-slate-900 text-2xl font-extrabold tracking-tight">5.2 <span className="text-sm font-normal">km</span></p>
                  <p className="text-emerald-600 text-xs font-bold flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" /> +0.4% improvement
                  </p>
                </div>
                <div className="flex flex-col gap-1 rounded-lg p-4 bg-primary/10 border border-primary/10">
                  <p className="text-slate-600 text-xs font-medium uppercase tracking-wider">Pace</p>
                  <p className="text-slate-900 text-2xl font-extrabold tracking-tight">5'42" <span className="text-sm font-normal">/km</span></p>
                  <p className="text-primary text-xs font-bold">Fastest mile yet!</p>
                </div>
              </div>

              {/* Social Proof */}
              <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                <div className="flex items-center -space-x-3">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="size-8 rounded-full border-2 border-white overflow-hidden">
                      <img className="h-full w-full object-cover" src={`https://i.pravatar.cc/100?u=${i}`} alt="avatar" />
                    </div>
                  ))}
                  <div className="size-8 rounded-full border-2 border-white bg-primary flex items-center justify-center text-[10px] font-bold text-slate-900">
                    +5
                  </div>
                </div>
                <p className="text-slate-500 text-sm font-medium">Join 5 others cheering for Alex</p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-4">
          <button className="w-full h-14 bg-primary text-slate-900 rounded-full font-extrabold text-lg flex items-center justify-center gap-2 shadow-lg shadow-primary/20 active:scale-95 transition-transform">
            <Sparkles className="w-5 h-5" />
            Celebrate
          </button>
          <button 
            onClick={() => setView('ONBOARDING')}
            className="w-full h-14 bg-transparent border-2 border-[#c05621] text-[#c05621] rounded-full font-bold text-lg flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
            <Zap className="w-5 h-5" />
            Start your own streak
          </button>
        </div>
      </main>

      <footer className="p-8 text-center flex flex-col items-center gap-4">
        <div className="flex items-center gap-2 opacity-50">
          <div className="size-5 rounded-full bg-primary"></div>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Powered by Magic Link</span>
        </div>
        <p className="text-slate-400 text-xs max-w-xs leading-relaxed">
          Create your own magic links and share your progress with friends. Every win counts.
        </p>
      </footer>
    </div>
  );
}

function Sparkles({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" />
    </svg>
  );
}
