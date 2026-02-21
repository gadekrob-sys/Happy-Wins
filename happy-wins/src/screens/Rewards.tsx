import React from 'react';
import { View } from '../types';
import { MOCK_ACHIEVEMENTS } from '../constants';
import { Home as HomeIcon, Gift, BarChart3, User, Info, Star, Trophy, Bolt, Sun, UserCheck, Calendar, Target, ShoppingBasket } from 'lucide-react';

interface RewardsProps {
  setView: (view: View) => void;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  bolt: <Bolt className="w-8 h-8 text-white fill-current" />,
  trophy: <Trophy className="w-8 h-8 text-white fill-current" />,
  wb_sunny: <Sun className="w-8 h-8 text-white fill-current" />,
  person_check: <UserCheck className="w-8 h-8 text-white fill-current" />,
  calendar_month: <Calendar className="w-8 h-8 text-slate-500" />,
  filter_tilt_shift: <Target className="w-8 h-8 text-slate-500" />,
};

export default function Rewards({ setView }: RewardsProps) {
  return (
    <div className="flex flex-col min-h-screen bg-[#fdfcf8] pb-24">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-[#fdfcf8]/80 backdrop-blur-md px-6 py-4 flex items-center justify-between border-b border-primary/10">
        <div className="w-12 h-12 flex items-center justify-center">
          <img 
            alt="Happy Wins Logo" 
            className="w-full h-full object-contain" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuApCqskXvBJphHp4Y4rti3kklyb9-nv0ur_nsnvfmYiQ4u7kLhlWNnYFjt7T6Oq03uQh3xXmtDgQy68rASpj5dnU0VnKo7jMbyxhbrGyIe0mT3W-P0iN0oLJNbtB-dvabtsl5WS_EoxJZ8NiKJQokcWOhAnkuYiEzn6RWRQ8yvCDuNWu8Tobz6zsRTxYUAV6GSKch4Gry7ZVxpGyzDnQhoxa8acMFB-TicTnYES_8-GqsdJNrE588ew0cvmw_ct8GIiFm0Oh8Gkv-I" 
          />
        </div>
        <h1 className="text-lg font-bold tracking-tight">Rewards & Achievements</h1>
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-primary/10 transition-colors">
          <Info className="w-5 h-5" />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto">
        {/* Hero Points */}
        <section className="px-6 pt-8 pb-6 flex flex-col items-center text-center">
          <div className="relative mb-4">
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full"></div>
            <div className="relative w-32 h-32 rounded-full flex items-center justify-center shadow-lg shadow-primary/30 border-4 border-white bg-gradient-to-br from-brand-yellow to-brand-orange">
              <Star className="w-16 h-16 text-white fill-current" />
            </div>
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight mb-1 text-brand-orange">2,450</h2>
          <p className="text-slate-500 font-medium uppercase tracking-widest text-xs">Total Happy Points</p>
          <div className="mt-4 px-4 py-1.5 bg-primary/10 rounded-full border border-primary/20">
            <span className="text-primary font-bold text-sm flex items-center gap-1">
              <Trophy className="w-4 h-4" />
              Gold Member Status
            </span>
          </div>
        </section>

        {/* Milestones */}
        <section className="px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">Next Milestones</h3>
            <span className="text-primary text-sm font-semibold">View All</span>
          </div>
          <div className="space-y-4">
            {[
              { title: 'Super Streaker', desc: 'Complete 7 daily tasks in a row', progress: 71.4, current: '5/7 days', label: '2 days to go!' },
              { title: 'Point Master', desc: 'Reach 5,000 points for a $5 Voucher', progress: 49, current: '2,450/5,000', label: 'Almost halfway there' }
            ].map((m) => (
              <div key={m.title} className="bg-white/80 backdrop-blur-md p-5 rounded-xl shadow-sm border border-primary/10">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-bold text-slate-900">{m.title}</p>
                    <p className="text-xs text-slate-500">{m.desc}</p>
                  </div>
                  <span className="text-sm font-bold text-primary">{m.current}</span>
                </div>
                <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500 bg-brand-orange" style={{ width: `${m.progress}%` }}></div>
                </div>
                <p className="mt-2 text-[11px] font-medium text-primary/80 uppercase tracking-wider">{m.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Badge Gallery */}
        <section className="px-6 py-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">Achievement Gallery</h3>
            <span className="bg-slate-100 text-slate-500 px-3 py-1 rounded-full text-xs font-bold">4 / 12 Unlocked</span>
          </div>
          <div className="grid grid-cols-3 gap-6">
            {MOCK_ACHIEVEMENTS.map((a) => (
              <div key={a.id} className={`flex flex-col items-center ${!a.unlocked ? 'opacity-40 grayscale' : ''}`}>
                <div className={`w-20 h-20 rounded-full shadow-md flex items-center justify-center mb-2 border-2 border-white ${a.unlocked ? 'bg-gradient-to-br from-brand-yellow to-brand-orange' : 'bg-slate-200 border-dashed border-slate-400'}`}>
                  {ICON_MAP[a.icon]}
                </div>
                <p className="text-[11px] font-bold text-center leading-tight">{a.title}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Redeem CTA */}
        <section className="px-6 mt-4 mb-10">
          <button className="w-full py-4 bg-gradient-to-br from-brand-yellow to-brand-orange text-white font-bold rounded-xl shadow-lg shadow-brand-orange/20 flex items-center justify-center gap-2 hover:scale-[0.98] transition-transform">
            <ShoppingBasket className="w-5 h-5" />
            Redeem Your Points
          </button>
        </section>
      </main>

      {/* Navigation */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md bg-white/90 backdrop-blur-xl rounded-full shadow-2xl border border-slate-200 flex items-center justify-around px-6 py-3 z-50">
        <button onClick={() => setView('HOME')} className="flex flex-col items-center gap-1 text-slate-400">
          <HomeIcon className="w-6 h-6" />
          <span className="text-[10px] font-bold">Home</span>
        </button>
        <button onClick={() => setView('REWARDS')} className="flex flex-col items-center gap-1 text-brand-orange">
          <Gift className="w-6 h-6 fill-current" />
          <span className="text-[10px] font-bold">Rewards</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <BarChart3 className="w-6 h-6" />
          <span className="text-[10px] font-bold">Ranking</span>
        </button>
        <button onClick={() => setView('PROFILE')} className="flex flex-col items-center gap-1 text-slate-400">
          <User className="w-6 h-6" />
          <span className="text-[10px] font-bold">Profile</span>
        </button>
      </nav>
    </div>
  );
}
