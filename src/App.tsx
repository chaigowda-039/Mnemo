import React, { useState } from 'react';
import { Sidebar, TopBar } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { LibraryView } from './components/Library';
import { TimelineView } from './components/Timeline';
import { InsightsView } from './components/Insights';
import { SettingsView } from './components/Settings';
import { NotificationsView } from './components/Notifications';
import { SupportView } from './components/Support';
import { LoginPage } from './components/LoginPage';
import { LearningSession } from './components/LearningSession';
import BrainBackground from './components/BrainBackground';
import { View } from './types';
import { AnimatePresence, motion } from 'motion/react';
import { AuthProvider, useAuth } from './contexts/AuthContext';

const AppContent: React.FC = () => {
  const { user, loading } = useAuth();
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [libraryAddTrigger, setLibraryAddTrigger] = useState(0);

  if (loading) return null;
  if (!user) return <LoginPage />;

  const handleNavChange = (view: View) => {
    if (view === 'library') {
        setLibraryAddTrigger(prev => prev + 1);
    }
    setCurrentView(view);
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'library':
        return <LibraryView key={`lib-${libraryAddTrigger}`} autoOpenAdd={libraryAddTrigger > 0} />;
      case 'timeline':
        return <TimelineView />;
      case 'insights':
        return <InsightsView />;
      case 'settings':
        return <SettingsView />;
      case 'notifications':
        return <NotificationsView />;
      case 'support':
        return <SupportView />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-surface/90 text-on-surface relative">
      <BrainBackground />
      <div className="relative z-10 flex w-full">
        <Sidebar currentView={currentView} onViewChange={handleNavChange} />
      
      <div className="lg:ml-72 min-h-screen flex flex-col">
        <TopBar onViewChange={handleNavChange} />
        
        <main className="flex-1 pt-32 pb-20 px-6 md:px-12 max-w-[1600px] mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Quick Action FAB */}
        <button 
          onClick={() => setIsSessionActive(true)}
          className="fixed bottom-10 right-10 w-16 h-16 rounded-full primary-gradient shadow-2xl shadow-primary/40 flex items-center justify-center text-on-primary-container hover:scale-110 transition-transform active:scale-95 z-50 group"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.div>
          <span className="absolute right-20 px-4 py-2 bg-surface-highest rounded-xl text-xs font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-outline-variant/20">
            Begin Session
          </span>
        </button>
      </div>
      </div>

      {/* Fullscreen Learning Session Overlay */}
      <AnimatePresence>
        {isSessionActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100]"
          >
            <LearningSession onClose={() => setIsSessionActive(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

