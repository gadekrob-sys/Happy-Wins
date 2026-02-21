import React from 'react';
import { motion } from 'motion/react';
import { Apple, Play, ArrowRight } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md border-b border-gray-100 bg-white/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <img 
                alt="Happy Wins Logo" 
                className="h-10 w-10 object-contain" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuApCqskXvBJphHp4Y4rti3kklyb9-nv0ur_nsnvfmYiQ4u7kLhlWNnYFjt7T6Oq03uQh3xXmtDgQy68rASpj5dnU0VnKo7jMbyxhbrGyIe0mT3W-P0iN0oLJNbtB-dvabtsl5WS_EoxJZ8NiKJQokcWOhAnkuYiEzn6RWRQ8yvCDuNWu8Tobz6zsRTxYUAV6GSKch4Gry7ZVxpGyzDnQhoxa8acMFB-TicTnYES_8-GqsdJNrE588ew0cvmw_ct8GIiFm0Oh8Gkv-I" 
              />
              <span className="font-bold text-xl tracking-tight">Happy Wins</span>
            </div>
            <button 
              onClick={onStart}
              className="bg-brand-dark text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-black transition-all"
            >
              Download Now
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-32 bg-[radial-gradient(circle_at_70%_30%,rgba(255,237,213,0.4)_0%,#FFFFFF_100%)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center mt-8">
          <div className="lg:w-1/2 text-center lg:text-left z-10">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl lg:text-7xl font-extrabold text-brand-dark leading-tight"
            >
              Celebrate Every Victory, <span className="text-brand-orange">Big or Small</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-6 text-lg text-gray-600 max-w-xl mx-auto lg:mx-0"
            >
              Happy Wins helps you track daily joy, visualize your growth through beautiful analytics, and share your milestones with a community that cheers for you.
            </motion.p>
            <div className="mt-10 flex flex-wrap justify-center lg:justify-start gap-4">
              <button className="flex items-center bg-[#1A1A1A] text-white px-6 py-3 rounded-xl hover:scale-105 transition-transform">
                <Apple className="w-8 h-8 mr-3" />
                <div className="text-left">
                  <p className="text-[10px] uppercase font-semibold">Download on the</p>
                  <p className="text-xl font-bold leading-none">App Store</p>
                </div>
              </button>
              <button className="flex items-center bg-[#1A1A1A] text-white px-6 py-3 rounded-xl hover:scale-105 transition-transform">
                <Play className="w-8 h-8 mr-3 fill-current" />
                <div className="text-left">
                  <p className="text-[10px] uppercase font-semibold">Get it on</p>
                  <p className="text-xl font-bold leading-none">Google Play</p>
                </div>
              </button>
            </div>
          </div>
          <div className="lg:w-1/2 mt-16 lg:mt-0 flex justify-center relative">
            <motion.img 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', damping: 15 }}
              alt="Happy Wins Brand Logo" 
              className="w-72 h-72 lg:w-96 lg:h-96 object-contain" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuApCqskXvBJphHp4Y4rti3kklyb9-nv0ur_nsnvfmYiQ4u7kLhlWNnYFjt7T6Oq03uQh3xXmtDgQy68rASpj5dnU0VnKo7jMbyxhbrGyIe0mT3W-P0iN0oLJNbtB-dvabtsl5WS_EoxJZ8NiKJQokcWOhAnkuYiEzn6RWRQ8yvCDuNWu8Tobz6zsRTxYUAV6GSKch4Gry7ZVxpGyzDnQhoxa8acMFB-TicTnYES_8-GqsdJNrE588ew0cvmw_ct8GIiFm0Oh8Gkv-I" 
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-orange font-bold uppercase tracking-widest text-sm">Core Features</span>
            <h2 className="mt-4 text-4xl font-extrabold text-brand-dark">The Tools for Your Daily Joy</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Track Your Joy', desc: 'Quickly log your daily wins with celebratory haptic feedback and delightful animations.', icon: '✨' },
              { title: 'Visualize Progress', desc: 'Watch your growth unfold with beautiful, easy-to-read charts. Categorize your wins.', icon: '📊' },
              { title: 'Spread the Joy', desc: 'Generate magic links to share wins with friends. Gift digital badges or physical rewards.', icon: '🎁' }
            ].map((f, i) => (
              <div key={i} className="bg-brand-light p-8 rounded-3xl hover:shadow-lg transition-shadow border border-orange-50/50">
                <div className="w-12 h-12 bg-orange-400 rounded-lg flex items-center justify-center mb-6 shadow-md text-2xl">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold text-brand-dark mb-4">{f.title}</h3>
                <p className="text-gray-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-brand-orange to-[#FFB049] rounded-[3rem] p-1 shadow-2xl overflow-hidden">
            <div className="bg-brand-light rounded-[2.8rem] py-16 px-8 text-center flex flex-col items-center">
              <h2 className="text-4xl md:text-5xl font-extrabold text-brand-dark mb-6">Unlock Your Success Journey</h2>
              <p className="text-gray-600 max-w-2xl mx-auto mb-10 text-lg">
                Earn exclusive achievements, limited edition badges, and real-world rewards as you maintain your consistency streaks.
              </p>
              <div className="flex justify-center gap-4 mb-12">
                <div className="w-16 h-16 rounded-full bg-orange-200 border-4 border-orange-300 flex items-center justify-center text-2xl">⭐</div>
                <div className="w-16 h-16 rounded-full bg-orange-200 border-4 border-orange-300 flex items-center justify-center text-2xl">🏆</div>
                <div className="w-16 h-16 rounded-full bg-orange-200 border-4 border-orange-300 flex items-center justify-center text-2xl">✨</div>
              </div>
              <button 
                onClick={onStart}
                className="bg-brand-orange text-white px-10 py-4 rounded-full text-lg font-bold shadow-lg shadow-orange-200 hover:scale-105 transition-all"
              >
                Join the Celebration
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#121212] text-white pt-20 pb-10 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-brand-orange rounded-lg flex items-center justify-center font-bold">HW</div>
                <span className="text-2xl font-bold">Happy Wins</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">
                Dedicated to helping people notice the small joys in life. Track, celebrate, and share your wins.
              </p>
            </div>
            {['Company', 'Product', 'Support'].map((col) => (
              <div key={col}>
                <h4 className="font-bold mb-6">{col}</h4>
                <ul className="space-y-4 text-gray-400 text-sm">
                  <li><a className="hover:text-white transition-colors" href="#">Link 1</a></li>
                  <li><a className="hover:text-white transition-colors" href="#">Link 2</a></li>
                  <li><a className="hover:text-white transition-colors" href="#">Link 3</a></li>
                </ul>
              </div>
            ))}
          </div>
          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
            <p>© 2024 Happy Wins App. All rights reserved. Live. Love. Laugh.</p>
            <p>Made with ❤️ for a happier world</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
