import React, { useState } from 'react';
import { View, Win } from './types';
import { MOCK_WINS } from './constants';
import LandingPage from './screens/LandingPage';
import Onboarding from './screens/Onboarding';
import Home from './screens/Home';
import WinGallery from './screens/WinGallery';
import Store from './screens/Store';
import Rewards from './screens/Rewards';
import Profile from './screens/Profile';
import AddWin from './screens/AddWin';
import MagicLink from './screens/MagicLink';
import CelebrationModal from './components/CelebrationModal';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [view, setView] = useState<View>('LANDING');
  const [wins, setWins] = useState<Win[]>(MOCK_WINS);
  const [showCelebration, setShowCelebration] = useState(false);

  const addWin = (newWin: Win) => {
    setWins([newWin, ...wins]);
    setView('HOME');
    if (wins.length === MOCK_WINS.length) {
      setShowCelebration(true);
    }
  };

  const renderView = () => {
    switch (view) {
      case 'LANDING':
        return <LandingPage onStart={() => setView('ONBOARDING')} />;
      case 'ONBOARDING':
        return <Onboarding onComplete={() => setView('HOME')} />;
      case 'HOME':
        return <Home setView={setView} wins={wins} />;
      case 'GALLERY':
        return <WinGallery setView={setView} wins={wins} />;
      case 'STORE':
        return <Store setView={setView} />;
      case 'REWARDS':
        return <Rewards setView={setView} />;
      case 'PROFILE':
        return <Profile setView={setView} />;
      case 'ADD_WIN':
        return <AddWin setView={setView} onSave={addWin} />;
      case 'MAGIC_LINK':
        return <MagicLink setView={setView} />;
      default:
        return <LandingPage onStart={() => setView('ONBOARDING')} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.2 }}
          className="flex-1 flex flex-col"
        >
          {renderView()}
        </motion.div>
      </AnimatePresence>
      
      <CelebrationModal 
        isOpen={showCelebration} 
        onClose={() => setShowCelebration(false)} 
      />
    </div>
  );
}
