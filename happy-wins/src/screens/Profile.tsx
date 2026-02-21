import React from 'react';
import { View } from '../types';
import { Home as HomeIcon, Search, History, User, MoreVertical, Camera, ChevronRight, Bell, Moon, LogOut } from 'lucide-react';

interface ProfileProps {
  setView: (view: View) => void;
}

export default function Profile({ setView }: ProfileProps) {
  return (
    <div className="flex flex-col min-h-screen bg-[#fdfbf7] pb-24">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 sticky top-0 z-10 border-b border-primary/10 bg-[#fdfbf7]">
        <button onClick={() => setView('HOME')} className="flex items-center justify-center size-10 rounded-full hover:bg-primary/10 transition-colors">
          <img 
            alt="Happy Wins Logo" 
            className="size-10 object-contain" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuApCqskXvBJphHp4Y4rti3kklyb9-nv0ur_nsnvfmYiQ4u7kLhlWNnYFjt7T6Oq03uQh3xXmtDgQy68rASpj5dnU0VnKo7jMbyxhbrGyIe0mT3W-P0iN0oLJNbtB-dvabtsl5WS_EoxJZ8NiKJQokcWOhAnkuYiEzn6RWRQ8yvCDuNWu8Tobz6zsRTxYUAV6GSKch4Gry7ZVxpGyzDnQhoxa8acMFB-TicTnYES_8-GqsdJNrE588ew0cvmw_ct8GIiFm0Oh8Gkv-I" 
          />
        </button>
        <h1 className="text-lg font-bold tracking-tight">Profile</h1>
        <button className="flex items-center justify-center size-10 rounded-full hover:bg-primary/10 transition-colors">
          <MoreVertical className="w-6 h-6" />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto">
        {/* Profile Header */}
        <section className="flex flex-col items-center pt-8 pb-6 px-4">
          <div className="relative group">
            <div className="size-32 rounded-full p-1 bg-primary">
              <div className="size-full rounded-full border-4 border-[#fdfbf7] overflow-hidden bg-slate-200">
                <img 
                  alt="Profile Avatar" 
                  className="w-full h-full object-cover" 
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=256&h=256" 
                />
              </div>
            </div>
            <button className="absolute bottom-0 right-0 bg-primary text-slate-900 size-10 rounded-full flex items-center justify-center border-4 border-[#fdfbf7] shadow-lg">
              <Camera className="w-5 h-5" />
            </button>
          </div>
          <div className="mt-4 text-center">
            <h2 className="text-2xl font-bold tracking-tight">Alex Johnson</h2>
            <p className="text-slate-500 font-medium text-sm">alex.johnson@premium.com</p>
            <button className="mt-2 text-primary font-semibold text-sm hover:opacity-80 transition-opacity">Change Photo</button>
          </div>
        </section>

        {/* Settings */}
        <section className="px-6 py-4 space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 px-2">Account Settings</h3>
          
          {[
            { label: 'Edit Profile', sub: 'Personal details, username', icon: <User className="w-6 h-6" /> },
            { label: 'Notifications', sub: 'Push, email, and SMS', icon: <Bell className="w-6 h-6" /> },
            { label: 'Dark Mode', sub: 'Switch app appearance', icon: <Moon className="w-6 h-6" />, toggle: true },
            { label: 'Support', sub: 'Help center, contact us', icon: <SupportAgent className="w-6 h-6" /> }
          ].map((item) => (
            <div 
              key={item.label}
              className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100 hover:border-primary/50 transition-all group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-slate-900 transition-colors">
                  {item.icon}
                </div>
                <div>
                  <p className="font-semibold">{item.label}</p>
                  <p className="text-xs text-slate-500">{item.sub}</p>
                </div>
              </div>
              {item.toggle ? (
                <div className="w-11 h-6 bg-primary rounded-full relative">
                  <div className="absolute right-1 top-1 size-4 bg-white rounded-full"></div>
                </div>
              ) : (
                <ChevronRight className="w-5 h-5 text-slate-400" />
              )}
            </div>
          ))}

          <button className="w-full mt-6 py-4 text-rose-500 font-bold hover:bg-rose-50 rounded-2xl transition-colors border border-rose-100 bg-white/50">
            Log Out
          </button>
        </section>
      </main>

      {/* Navigation */}
      <nav className="bg-white border-t border-slate-100 px-6 py-3 pb-8 flex justify-between items-center shadow-lg fixed bottom-0 left-0 right-0">
        <button onClick={() => setView('HOME')} className="flex flex-col items-center gap-1 text-slate-400">
          <HomeIcon className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Home</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <Search className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Search</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <History className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Activity</span>
        </button>
        <button onClick={() => setView('PROFILE')} className="flex flex-col items-center gap-1 text-primary">
          <div className="bg-primary/20 p-2 rounded-xl flex items-center justify-center -mt-1">
            <User className="w-6 h-6 fill-current" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Profile</span>
        </button>
      </nav>
    </div>
  );
}

// Mock component for SupportAgent since it's not in lucide-react
function SupportAgent({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  );
}
