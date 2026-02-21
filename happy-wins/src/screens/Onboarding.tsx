import React from 'react';
import { motion } from 'motion/react';

interface OnboardingProps {
  onComplete: () => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden items-center justify-between px-6 py-12 bg-background-light">
      {/* Top Header */}
      <div className="w-full flex justify-between items-center">
        <div className="w-16 h-16 rounded-full overflow-hidden shadow-sm border border-orange-100">
          <img 
            alt="Happy Wins Logo" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuApCqskXvBJphHp4Y4rti3kklyb9-nv0ur_nsnvfmYiQ4u7kLhlWNnYFjt7T6Oq03uQh3xXmtDgQy68rASpj5dnU0VnKo7jMbyxhbrGyIe0mT3W-P0iN0oLJNbtB-dvabtsl5WS_EoxJZ8NiKJQokcWOhAnkuYiEzn6RWRQ8yvCDuNWu8Tobz6zsRTxYUAV6GSKch4Gry7ZVxpGyzDnQhoxa8acMFB-TicTnYES_8-GqsdJNrE588ew0cvmw_ct8GIiFm0Oh8Gkv-I" 
          />
        </div>
        <button 
          onClick={onComplete}
          className="text-sm font-semibold text-slate-500 py-2 px-4 hover:bg-slate-100 rounded-full transition-colors"
        >
          Skip
        </button>
      </div>

      {/* Central Content */}
      <div className="flex flex-col items-center justify-center flex-grow w-full max-w-md">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">Happy Wins</h1>
          <p className="mt-2 text-lg md:text-xl font-medium text-primary tracking-wide">
            Live. Love. Laugh.
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary"></div>
            <div className="w-2 h-2 rounded-full bg-primary/30"></div>
            <div className="w-2 h-2 rounded-full bg-primary/30"></div>
          </div>
        </motion.div>
      </div>

      {/* Footer Actions */}
      <div className="w-full max-w-md flex flex-col gap-4">
        <button 
          onClick={onComplete}
          className="group relative flex w-full h-16 items-center justify-center overflow-hidden rounded-full bg-primary shadow-lg shadow-primary/25 transition-all active:scale-[0.98]"
        >
          <span className="relative z-10 text-slate-900 text-lg font-bold tracking-wide">Start Winning</span>
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        </button>
        <div className="text-center py-2">
          <p className="text-slate-500 font-medium">
            Already have an account? 
            <button className="text-primary font-bold hover:underline decoration-2 underline-offset-4 ml-1">Log in</button>
          </p>
        </div>
      </div>

      {/* Background Pattern */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] -z-20">
        <svg height="100%" width="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern height="40" id="grid" patternUnits="userSpaceOnUse" width="40">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"></path>
            </pattern>
          </defs>
          <rect fill="url(#grid)" height="100%" width="100%"></rect>
        </svg>
      </div>
    </div>
  );
}
