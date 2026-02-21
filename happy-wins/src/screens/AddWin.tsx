import React, { useState } from 'react';
import { View, Win } from '../types';
import { Home as HomeIcon, Trophy, BookOpen, User, Camera, Sparkles, Smile, Award, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

interface AddWinProps {
  setView: (view: View) => void;
  onSave: (win: Win) => void;
}

export default function AddWin({ setView, onSave }: AddWinProps) {
  const [title, setTitle] = useState('');
  const [feeling, setFeeling] = useState<'Joyful' | 'Proud' | 'Calm'>('Joyful');

  const handleSave = () => {
    if (!title.trim()) return;

    const newWin: Win = {
      id: Date.now().toString(),
      title: title,
      description: '',
      date: new Date().toISOString(),
      category: 'Other',
      feeling: feeling,
    };

    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#eecd2b', '#c05621', '#F57C23']
    });

    onSave(newWin);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f8f4ed] pb-32">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-[#f8f4ed]/80 backdrop-blur-md px-4 py-4 border-b border-primary/10">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <button onClick={() => setView('HOME')} className="w-12 h-12 flex items-center justify-center rounded-full overflow-hidden hover:opacity-80 transition-opacity">
            <img 
              alt="Happy Wins Logo" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuApCqskXvBJphHp4Y4rti3kklyb9-nv0ur_nsnvfmYiQ4u7kLhlWNnYFjt7T6Oq03uQh3xXmtDgQy68rASpj5dnU0VnKo7jMbyxhbrGyIe0mT3W-P0iN0oLJNbtB-dvabtsl5WS_EoxJZ8NiKJQokcWOhAnkuYiEzn6RWRQ8yvCDuNWu8Tobz6zsRTxYUAV6GSKch4Gry7ZVxpGyzDnQhoxa8acMFB-TicTnYES_8-GqsdJNrE588ew0cvmw_ct8GIiFm0Oh8Gkv-I" 
            />
          </button>
          <h1 className="text-lg font-bold tracking-tight">Add a New Win</h1>
          <div className="w-10"></div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-md mx-auto px-4 py-6 space-y-8">
        {/* Input */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight">What went well today?</h2>
          <div className="relative">
            <textarea 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full min-h-[160px] p-5 rounded-2xl border-2 border-primary/20 bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-base placeholder:text-slate-400 resize-none" 
              placeholder="Describe your win here..."
            ></textarea>
            <div className="absolute bottom-4 right-4 text-xs font-medium text-slate-400">
              Your daily gratitude
            </div>
          </div>
        </section>

        {/* Feelings */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight">How do you feel?</h2>
          <div className="flex flex-wrap gap-3">
            {[
              { id: 'Joyful', icon: <Smile className="w-5 h-5" /> },
              { id: 'Proud', icon: <Award className="w-5 h-5" /> },
              { id: 'Calm', icon: <Heart className="w-5 h-5" /> }
            ].map((f) => (
              <button 
                key={f.id}
                onClick={() => setFeeling(f.id as any)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold transition-all active:scale-95 ${feeling === f.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-white border-2 border-slate-100 text-slate-600'}`}
              >
                {f.icon}
                <span>{f.id}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Photo */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight">Capture the moment</h2>
          <div className="group relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-primary/30 rounded-3xl bg-primary/5 hover:bg-primary/10 hover:border-primary transition-all cursor-pointer overflow-hidden">
            <div className="flex flex-col items-center gap-2 text-primary">
              <Camera className="w-10 h-10" />
              <span className="font-bold text-sm">Add a photo</span>
            </div>
            <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
          </div>
        </section>

        {/* Save Button */}
        <section className="pt-4">
          <button 
            onClick={handleSave}
            className="w-full py-4 rounded-full bg-[#c05621] text-white font-bold text-lg shadow-xl shadow-primary/30 hover:shadow-primary/40 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
          >
            Save My Win
            <Sparkles className="w-5 h-5" />
          </button>
        </section>
      </main>

      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[#f8f4ed]/90 backdrop-blur-lg border-t border-slate-100 px-6 pb-8 pt-3 z-20">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <button onClick={() => setView('HOME')} className="flex flex-col items-center gap-1 group">
            <HomeIcon className="w-6 h-6 text-slate-400 group-hover:text-primary transition-colors" />
            <span className="text-[10px] font-bold text-slate-400 group-hover:text-primary uppercase tracking-widest">Home</span>
          </button>
          <button onClick={() => setView('GALLERY')} className="flex flex-col items-center gap-1 group">
            <Trophy className="w-6 h-6 text-primary fill-current" />
            <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Wins</span>
          </button>
          <button className="flex flex-col items-center gap-1 group">
            <BookOpen className="w-6 h-6 text-slate-400 group-hover:text-primary transition-colors" />
            <span className="text-[10px] font-bold text-slate-400 group-hover:text-primary uppercase tracking-widest">Journal</span>
          </button>
          <button onClick={() => setView('PROFILE')} className="flex flex-col items-center gap-1 group">
            <User className="w-6 h-6 text-slate-400 group-hover:text-primary transition-colors" />
            <span className="text-[10px] font-bold text-slate-400 group-hover:text-primary uppercase tracking-widest">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
