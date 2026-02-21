import React from 'react';
import { View, Win } from '../types';
import { Home as HomeIcon, LayoutGrid, Users, User, Plus, Bell, TrendingUp, CheckCircle, Award, Zap, Star } from 'lucide-react';
import { AreaChart, Area, XAxis, ResponsiveContainer, Tooltip } from 'recharts';

interface WinGalleryProps {
  setView: (view: View) => void;
  wins: Win[];
}

const CHART_DATA = [
  { name: 'Mon', value: 30 },
  { name: 'Tue', value: 45 },
  { name: 'Wed', value: 40 },
  { name: 'Thu', value: 65 },
  { name: 'Fri', value: 55 },
  { name: 'Sat', value: 80 },
  { name: 'Sun', value: 84 },
];

export default function WinGallery({ setView, wins }: WinGalleryProps) {
  return (
    <div className="flex flex-col min-h-screen bg-background-light pb-24">
      {/* Header */}
      <header className="flex items-center bg-white/80 backdrop-blur-md sticky top-0 z-50 p-4 justify-between border-b border-primary/10">
        <div className="flex size-10 shrink-0 items-center overflow-hidden rounded-full border-2 border-primary/20">
          <img 
            className="w-full h-full object-cover" 
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=256&h=256" 
            alt="User avatar"
          />
        </div>
        <h2 className="text-xl font-bold leading-tight tracking-tight flex-1 text-center">Win Gallery</h2>
        <button className="flex items-center justify-center rounded-full size-10 bg-primary/10 text-primary">
          <Bell className="w-5 h-5" />
        </button>
      </header>

      <main className="flex-1 w-full max-w-md mx-auto">
        {/* Timeframe Toggle */}
        <div className="px-4 py-4">
          <div className="flex h-12 w-full items-center justify-center rounded-full bg-slate-200/50 p-1">
            {['Daily', 'Weekly', 'Monthly', 'Annual'].map((t) => (
              <button 
                key={t}
                className={`flex grow items-center justify-center rounded-full px-2 text-sm font-semibold transition-all h-full ${t === 'Weekly' ? 'bg-primary text-slate-900' : 'text-slate-500'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 gap-4 px-4 pb-6">
          <div className="flex flex-col gap-2 rounded-xl p-5 bg-white shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 text-slate-500">
              <Award className="w-5 h-5 text-primary" />
              <p className="text-sm font-medium">Total Wins</p>
            </div>
            <p className="text-3xl font-bold leading-tight">1,284</p>
            <p className="text-green-500 text-xs font-bold flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +12.5%
            </p>
          </div>
          <div className="flex flex-col gap-2 rounded-xl p-5 bg-white shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 text-slate-500">
              <Zap className="w-5 h-5 text-primary" />
              <p className="text-sm font-medium">Streak</p>
            </div>
            <p className="text-3xl font-bold leading-tight">15 Days</p>
            <p className="text-green-500 text-xs font-bold flex items-center gap-1">
              <CheckCircle className="w-3 h-3" /> New Record
            </p>
          </div>
        </div>

        {/* Chart */}
        <div className="px-4 pb-6">
          <div className="rounded-xl p-6 bg-white shadow-sm border border-slate-100">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-slate-500 text-sm font-medium">Performance Trend</p>
                <h3 className="text-2xl font-bold">Win Rate: 84%</h3>
              </div>
              <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold">
                Top 5%
              </div>
            </div>
            <div className="h-40 w-full mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={CHART_DATA}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="100%">
                      <stop offset="5%" stopColor="#eecd2b" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#eecd2b" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" hide />
                  <Tooltip />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#eecd2b" 
                    strokeWidth={4} 
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-between px-1">
              {CHART_DATA.map(d => (
                <span key={d.name} className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{d.name}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Breakdown */}
        <div className="px-4 pb-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" /> Win Breakdown
          </h3>
          <div className="space-y-4">
            {[
              { label: 'Technical Skills', value: 92, color: 'bg-[#c25c31]' },
              { label: 'Strategic Thinking', value: 78, color: 'bg-primary' },
              { label: 'Creative Speed', value: 64, color: 'bg-[#8fb086]' }
            ].map((b) => (
              <div key={b.label} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                <div className="flex justify-between mb-2">
                  <span className="font-bold text-sm">{b.label}</span>
                  <span className="font-bold text-sm" style={{ color: b.color.replace('bg-', '') }}>{b.value}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div className={`${b.color} h-full rounded-full`} style={{ width: `${b.value}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200 px-6 py-3 z-50">
        <div className="flex justify-between items-center max-w-lg mx-auto">
          <button onClick={() => setView('HOME')} className="flex flex-col items-center gap-1 text-slate-400">
            <HomeIcon className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Home</span>
          </button>
          <button onClick={() => setView('GALLERY')} className="flex flex-col items-center gap-1 text-primary">
            <LayoutGrid className="w-6 h-6 fill-current" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Gallery</span>
          </button>
          <div className="relative -top-6 flex items-center justify-center">
            <button 
              onClick={() => setView('ADD_WIN')}
              className="bg-primary text-slate-900 size-14 rounded-full shadow-lg shadow-primary/30 flex items-center justify-center border-4 border-white"
            >
              <Plus className="w-8 h-8 font-bold" />
            </button>
          </div>
          <button className="flex flex-col items-center gap-1 text-slate-400">
            <Users className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Social</span>
          </button>
          <button onClick={() => setView('PROFILE')} className="flex flex-col items-center gap-1 text-slate-400">
            <User className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
