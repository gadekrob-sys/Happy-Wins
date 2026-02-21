import React from 'react';
import { View, Win } from '../types';
import { Home as HomeIcon, LayoutGrid, ShoppingBag, Trophy, User, PlusCircle, Flame, Medal, Award } from 'lucide-react';

interface HomeProps {
  setView: (view: View) => void;
  wins: Win[];
}

export default function Home({ setView, wins }: HomeProps) {
  return (
    <div className="flex flex-col min-h-screen bg-background-light pb-24">
      {/* Header */}
      <header className="pt-8 pb-4 px-6 flex flex-col items-start gap-1">
        <div className="size-16 rounded-full overflow-hidden border-2 border-[#e6cc9c] shadow-sm bg-white">
          <img 
            alt="Happy Wins logo" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuApCqskXvBJphHp4Y4rti3kklyb9-nv0ur_nsnvfmYiQ4u7kLhlWNnYFjt7T6Oq03uQh3xXmtDgQy68rASpj5dnU0VnKo7jMbyxhbrGyIe0mT3W-P0iN0oLJNbtB-dvabtsl5WS_EoxJZ8NiKJQokcWOhAnkuYiEzn6RWRQ8yvCDuNWu8Tobz6zsRTxYUAV6GSKch4Gry7ZVxpGyzDnQhoxa8acMFB-TicTnYES_8-GqsdJNrE588ew0cvmw_ct8GIiFm0Oh8Gkv-I" 
          />
        </div>
        <p className="text-xs font-medium text-[#7a9d77] italic ml-1">Live. Love. Laugh.</p>
      </header>

      <main className="flex-1 px-4 space-y-6 max-w-md mx-auto w-full">
        {/* Greeting */}
        <div className="mt-4 flex justify-between items-end">
          <div>
            <h2 className="text-xl font-bold">Good morning, Alex!</h2>
            <p className="text-slate-600">Ready to capture today's joy?</p>
          </div>
          <button 
            onClick={() => setView('MAGIC_LINK')}
            className="text-xs font-bold text-primary underline underline-offset-4"
          >
            View Shared Win
          </button>
        </div>

        {/* Streak Card */}
        <div className="p-6 rounded-xl shadow-md flex items-center justify-between text-white relative overflow-hidden bg-[#c05621]">
          <div className="relative z-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/90">Current Streak</p>
            <h3 className="text-4xl font-bold mt-1">5 Days</h3>
            <p className="text-sm mt-2 font-medium text-white/90">You're on fire! Keep it up.</p>
          </div>
          <div className="relative z-10 bg-white/20 p-3 rounded-full backdrop-blur-sm">
            <Flame className="w-10 h-10 fill-current" />
          </div>
          <div className="absolute -right-4 -bottom-4 size-32 bg-black/10 rounded-full"></div>
        </div>

        {/* Win of the Day */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Win of the Day</h2>
            <span className="text-xs font-semibold text-primary px-2 py-1 bg-primary/10 rounded-full">TODAY</span>
          </div>
          <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm space-y-4">
            <div className="flex items-start gap-4">
              <div className="size-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                <Medal className="w-6 h-6 text-[#c05621]" />
              </div>
              <div className="flex-1">
                <p className="text-slate-500 text-sm italic">What's your biggest win so far?</p>
                <textarea 
                  className="w-full mt-2 bg-transparent border-none p-0 focus:ring-0 text-base placeholder:text-slate-300 resize-none h-20" 
                  placeholder="I finished my morning workout and felt amazing!"
                ></textarea>
              </div>
            </div>
            <button 
              onClick={() => setView('ADD_WIN')}
              className="w-full bg-[#c05621] text-white font-bold py-3 rounded-full transition-colors flex items-center justify-center gap-2"
            >
              <PlusCircle className="w-5 h-5" />
              Log Today's Win
            </button>
          </div>
        </section>

        {/* Inspiration */}
        <div className="bg-primary/5 border-l-4 border-[#c05621] p-4 rounded-r-lg">
          <p className="text-sm italic leading-relaxed text-slate-700">
            "The most important thing is to enjoy your life—to be happy—it's all that matters."
          </p>
          <p className="text-xs font-bold mt-2 text-[#c05621]">— Audrey Hepburn</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-xl border border-slate-200">
            <Medal className="w-5 h-5 mb-2 text-[#c05621]" />
            <p className="text-xs text-slate-500 font-medium">Total Wins</p>
            <p className="text-lg font-bold">{wins.length}</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200">
            <Award className="w-5 h-5 mb-2 text-[#c05621]" />
            <p className="text-xs text-slate-500 font-medium">Badges</p>
            <p className="text-lg font-bold">12</p>
          </div>
        </div>
      </main>

      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-slate-200 px-6 py-3 pb-6 z-50">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <button onClick={() => setView('HOME')} className="flex flex-col items-center gap-1 text-primary">
            <HomeIcon className="w-6 h-6 fill-current" />
            <span className="text-[10px] font-bold">Home</span>
          </button>
          <button onClick={() => setView('GALLERY')} className="flex flex-col items-center gap-1 text-slate-400">
            <LayoutGrid className="w-6 h-6" />
            <span className="text-[10px] font-bold">Gallery</span>
          </button>
          <button onClick={() => setView('STORE')} className="flex flex-col items-center gap-1 text-slate-400">
            <ShoppingBag className="w-6 h-6" />
            <span className="text-[10px] font-bold">Store</span>
          </button>
          <button onClick={() => setView('REWARDS')} className="flex flex-col items-center gap-1 text-slate-400">
            <Trophy className="w-6 h-6" />
            <span className="text-[10px] font-bold">Rewards</span>
          </button>
          <button onClick={() => setView('PROFILE')} className="flex flex-col items-center gap-1 text-slate-400">
            <User className="w-6 h-6" />
            <span className="text-[10px] font-bold">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
