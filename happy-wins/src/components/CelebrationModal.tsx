import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Share2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CelebrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CelebrationModal({ isOpen, onClose }: CelebrationModalProps) {
  useEffect(() => {
    if (isOpen) {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="h-2 bg-gradient-to-r from-[#FFD700] via-[#FF8C00] to-[#FFD700]"></div>
            <div className="px-6 pt-10 pb-8 text-center">
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 bg-[#FFD700] opacity-20 blur-2xl rounded-full scale-150 animate-pulse"></div>
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <Trophy className="w-24 h-24 mx-auto text-[#FFD700] drop-shadow-lg fill-current" />
                </motion.div>
              </div>
              
              <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-3">
                Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF8C00] to-[#FFD700]">First Win!</span>
              </h1>
              <p className="text-gray-600 text-base leading-relaxed mb-8">
                You've taken the first step on your journey to joy. Keep it up!
              </p>

              <div className="flex flex-col gap-3">
                <button 
                  onClick={onClose}
                  className="w-full py-4 px-6 bg-gradient-to-r from-[#FF8C00] to-[#E67E00] text-white font-bold rounded-2xl shadow-lg shadow-orange-200 active:scale-95 transition-transform"
                >
                  Celebrate!
                </button>
                <button className="w-full py-3 px-6 text-[#FF8C00] font-semibold hover:bg-orange-50 rounded-2xl transition-colors flex items-center justify-center gap-2">
                  <Share2 className="w-5 h-5" />
                  Share with Friends
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
